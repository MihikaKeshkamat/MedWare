from django.shortcuts import render
from django.http import FileResponse, Http404
from django.conf import settings
import os


def index(request):
    return render(request, 'index.html')


def load_icon(request):
    try:
        # Adjust the filename as needed (e.g., 'logo.png', 'favicon.ico', etc.)
        icon_path = os.path.join(settings.BASE_DIR, 'frontend', 'dist', 'img', 'logo.png')
        
        if not os.path.exists(icon_path):
            raise Http404("Icon not found")

        return FileResponse(open(icon_path, 'rb'), content_type='image/png')
    except Exception as e:
        raise Http404("Error loading icon")
