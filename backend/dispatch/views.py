from django.http import Http404
from django.shortcuts import get_object_or_404, render

from .models import StageCoach


def stageCoaches(request):
    stageCoaches = StageCoach.objects.order_by("name")
    model = {"model": stageCoaches}
    return render(request, "stagecoach/index.html", model)


def stageCoachDetails(request, id):
    stageCoach = get_object_or_404(StageCoach, id=id)
    return render(request, "stagecoach/detail.html", {"model": stageCoach})


# def stageCoachDetails(request, id):
#     try:
#         stageCoach = StageCoach.objects.get(pk=id)
#     except StageCoach.DoesNotExist:
#         raise Http404("stage coach not found")
#     return render(request, "stagecoach/detail.html", {"model": stageCoach})
