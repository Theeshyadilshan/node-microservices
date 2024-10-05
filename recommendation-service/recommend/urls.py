from django.urls import path
from .views import *


urlpatterns = [
    path('books', hello_world),
    path('insert-fav', insert_favs),
    path('get-user-recs', get_user_recommendations),
]
