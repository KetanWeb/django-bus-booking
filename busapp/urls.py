from django.urls import path
from . import views
from django.contrib.auth import views as auth_views

urlpatterns = [
    
    # Home Page
    path('', views.index, name='index'),

    # Login Page
    path(
    'login/',
    views.login_view,
    name='login'
    ),

    # Logout
    path(
        'logout/',
        views.logout_view,
        name='logout'
    ),

    #my account details
    path('profile/', 
         views.profile, 
         name='profile'),


]