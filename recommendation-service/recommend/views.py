import json
from django.shortcuts import render
from django.http import JsonResponse
from .models import Book,UserFav,UserRecommendations
from django.views.decorators.csrf import csrf_exempt
from core.decorators import authenticate_token, is_admin

# Create your views here.


def hello_world(request):
    """
    A simple view function that returns a JSON response with a greeting message.
    """
    data = {
        'message': 'Hello, world!'
    }
    # book = Book(title="second book",pages=5,description="lorem",author="lorem",cover="lorem",pdf="lorem")
    # book.save()
    return JsonResponse(data)
@csrf_exempt
@authenticate_token
def insert_favs(request):
    if request.method == "POST":
        user_id=request.JWTUser.get('_id')
        data = json.loads(request.body.decode('utf-8'))
        favs = data.get('favs', [])
        userfav=UserFav(user_id=user_id,favs=favs)
        userfav.save()
        return JsonResponse({'msg':'success'})
@authenticate_token
def get_user_recommendations(request):
    if request.method == "GET":
        user_id=request.JWTUser.get('_id')
        recs=UserRecommendations.get_populated_user_rec_books(user_id)
        serialized_books = []
        for book in recs:
            serialized_book = {
                '_id': str(book['_id']),
                'title': book['title'],
                'pages': book['pages'],
                'description': book['description'],
                'author': book['author'],
                'cover': book['cover'],
                'pdf': book['pdf'],
                'slug': book['slug'],
                'published': book['published']
                # Add more fields as needed
            }
            serialized_books.append(serialized_book)
        print(serialized_books)
        return JsonResponse(serialized_books,safe=False)