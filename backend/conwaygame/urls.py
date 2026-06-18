"""conwaygame 项目的根 URL 路由配置。"""
from django.contrib import admin
from django.urls import path, include

urlpatterns = [
    path('', include("board.urls")),
]
