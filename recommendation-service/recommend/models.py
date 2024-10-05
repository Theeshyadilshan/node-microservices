from django.db import models
from db import db

# Create your models here.

import pymongo
from datetime import datetime
from bson.objectid import ObjectId

from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import linear_kernel
from celery import shared_task


from nltk.stem import PorterStemmer  # Import for stemming


def recommend_books_for_user(user_fav_books, all_books, num_recommendations=5):
    user_fav_books=list(user_fav_books)
    # Preprocess titles and descriptions (including stemming)
    preprocessor = PorterStemmer()
    def preprocess(text):
        return " ".join([preprocessor.stem(word) for word in text.lower().split() if word.isalnum()])  # Remove punctuation and lowercase

    user_fav_processed = [preprocess(book['title'] + " " + book['description']) for book in user_fav_books]
    all_books_processed = [preprocess(book['title'] + " " + book['description']) for book in all_books]

    # Concatenate processed data
    titles_descriptions = user_fav_processed + all_books_processed

    # Create TF-IDF vectorizer
    tfidf_vectorizer = TfidfVectorizer(stop_words='english')
    tfidf_matrix = tfidf_vectorizer.fit_transform(titles_descriptions)

    # Calculate cosine similarity between user favorite books and all books
    user_fav_tfidf = tfidf_matrix[:len(user_fav_books)]
    all_books_tfidf = tfidf_matrix[len(user_fav_books):]

    cosine_similarities = linear_kernel(user_fav_tfidf, all_books_tfidf)

    # Get indices of top similar books for each favorite book
    recommended_book_indices = set()
    for row in cosine_similarities:
        similar_indices = sorted(range(len(row)), key=lambda i: row[i], reverse=True)[:num_recommendations]
        recommended_book_indices.update(similar_indices)

    # Exclude indices of user's favorite books
    recommended_book_ids = [str(all_books[i]['_id']) for i in recommended_book_indices]

    return recommended_book_ids



@shared_task
def insert_rec(userId):
    user_fav_books = UserFav.get_populated_user_fav_books(user_id=userId)
    all_books = Book.get_all()

    recommended_book_ids = recommend_books_for_user(user_fav_books, all_books)
    userRecommendations=UserRecommendations(user_id=userId,recs=recommended_book_ids)
    userRecommendations.save()

books=db['books']

class Book:
    def __init__(self,_id, title, pages, description, author, cover, pdf,slug, published=None):
        self._id = _id
        self.title = title
        self.pages = pages
        self.description = description
        self.author = author
        self.cover = cover
        self.pdf = pdf
        self.published = published or datetime.now()
        self.slug=slug

    @staticmethod
    def dict_to_book(book_dict):
        return Book(
        _id=ObjectId(book_dict.get('_id')),
        title=book_dict.get('title'),
        pages=book_dict.get('pages'),
        description=book_dict.get('description'),
        author=book_dict.get('author'),
        cover=book_dict.get('cover'),
        pdf=book_dict.get('pdf'),
        slug=book_dict.get('slug'),
        published=book_dict.get('published')
    )
        
    def save(self):
        books.insert_one(self.__dict__)

    @staticmethod
    def get_all():
        return list(books.find())

    @staticmethod
    def get_by_id(book_id):
        return books.find_one({"_id": book_id})
    @staticmethod
    def update_book(book_id, update_data):
        # Convert book_id to ObjectId
        book_id = ObjectId(book_id)
        
        # Prepare the update document
        update_doc = {}
        
        # Add each field to be updated if it is in update_data
        if 'title' in update_data:
            update_doc['title'] = update_data['title']
        if 'pages' in update_data:
            update_doc['pages'] = update_data['pages']
        if 'description' in update_data:
            update_doc['description'] = update_data['description']
        if 'author' in update_data:
            update_doc['author'] = update_data['author']
        if 'cover' in update_data:
            update_doc['cover'] = update_data['cover']
        if 'pdf' in update_data:
            update_doc['pdf'] = update_data['pdf']
        if 'slug' in update_data:
            update_doc['slug'] = update_data['slug']
        
        # Perform the update
        result = books.update_one({'_id': book_id}, {'$set': update_doc})
        
        # Return the updated book
        return Book.get_by_id(book_id)
    @staticmethod
    def delete_by_id(book_id):
        # Convert book_id to ObjectId
        book_id = ObjectId(book_id)
        
        # Perform the deletion
        result = books.delete_one({'_id': book_id})
        
        # Return True if a document was deleted, False otherwise
        return result.deleted_count > 0
    
    
    
users = db['users']

class User:
    def __init__(self, googleId, name, email, _id=None, image=None, isAdmin=False, createdAt=None):
        self._id = ObjectId(_id) if _id else None
        self.googleId = googleId
        self.name = name
        self.image = image
        self.isAdmin = isAdmin
        self.email = email
        self.createdAt = createdAt or datetime.now()

    @staticmethod
    def dict_to_user(user_dict):
        return User(
            _id=user_dict.get('_id'),
            googleId=user_dict.get('googleId'),
            name=user_dict.get('name'),
            image=user_dict.get('image'),
            isAdmin=user_dict.get('isAdmin', False),
            email=user_dict.get('email'),
            createdAt=user_dict.get('createdAt')
        )

    def save(self):
        if self._id:
            users.update_one({'_id': self._id}, {'$set': self.__dict__}, upsert=True)
        else:
            result = users.insert_one(self.__dict__)
            self._id = result.inserted_id

    @staticmethod
    def get_all():
        return [User.dict_to_user(user) for user in users.find()]

    @staticmethod
    def get_by_id(user_id):
        user_dict = users.find_one({"_id": ObjectId(user_id)})
        return User.dict_to_user(user_dict) if user_dict else None
    
userfavs = db['userfavs']

class UserFav:
    def __init__(self, user_id, clicks=1, favs=None):
        self.user_id = ObjectId(user_id)
        self.clicks = clicks
        self.favs = [ObjectId(fav) for fav in favs] if favs else []
    def save(self):
        existing_fav = userfavs.find_one({'user_id': self.user_id})
        if existing_fav:
            # Update clicks and favorites
            self.clicks = existing_fav['clicks'] + self.clicks
            self.favs = existing_fav['favs'] + self.favs
            userfavs.update_one({'user_id': self.user_id}, {'$set': {'clicks': self.clicks, 'favs': self.favs}})
            if self.clicks%2==0:
                insert_rec(userId=self.user_id)
        else:
            userfavs.insert_one(self.__dict__)
    @staticmethod
    def get_populated_user_fav_books(user_id):
        user_id = ObjectId(user_id)
        user_fav = userfavs.find_one({'user_id': user_id})
        if user_fav:
            fav_book_ids = user_fav['favs']
            # Retrieve the Book objects associated with the favorite book IDs
            populated_user_fav_books = books.find({'_id': {'$in': fav_book_ids}})
            return populated_user_fav_books
        else:
            return []
            
userrecommendations = db['userrecommendations']

class UserRecommendations:
    def __init__(self, user_id, recs=None):
        self.user_id = ObjectId(user_id)
        self.recs = [ObjectId(rec) for rec in recs] if recs else []
    def save(self):
        existing_rec = userrecommendations.find_one({'user_id': self.user_id})
        if existing_rec:
            userrecommendations.update_one({'user_id': self.user_id}, {'$set': {'recs': self.recs}})
        else:
            userrecommendations.insert_one(self.__dict__)
            
    @staticmethod
    def get_populated_user_rec_books(user_id):
        user_id = ObjectId(user_id)
        user_rec = userrecommendations.find_one({'user_id': user_id})
        if user_rec:
            rec_book_ids = user_rec['recs']
            # Retrieve the Book objects associated with the recorite book IDs
            populated_user_rec_books = list(books.find({'_id': {'$in': rec_book_ids}}))
            populated_user_rec_books.reverse()
            return populated_user_rec_books
        else:
            return []


