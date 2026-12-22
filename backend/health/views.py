from datetime import datetime

from django.http import HttpResponse
from django.shortcuts import render


def index(request):
    now = datetime.now().strftime("%Y-%m-%d %H:%M:%S")
    return HttpResponse(f"Hello world {now} (v1.0.0)")
