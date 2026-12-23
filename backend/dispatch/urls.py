from django.urls import path

from . import views

app_name = "dispatch"

urlpatterns = [
    path("stage-coaches/", views.stageCoaches, name="stage-coaches-list"),
    path(
        "stage-coaches/<uuid:id>/",
        views.stageCoachDetails,
        name="stage-coaches-detail",
    ),
]
