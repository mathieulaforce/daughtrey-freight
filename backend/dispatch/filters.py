import strawberry_django
from strawberry import auto

from . import models


@strawberry_django.filter_type(models.StageCoach, lookups=True)
class StageCoachFilter:
    name: auto
    max_weight_kg: auto
    status: auto


@strawberry_django.filter_type(models.Route, lookups=True)
class RouteFilter:
    code: auto
    status: auto


@strawberry_django.filter_type(models.Stop, lookups=True)
class StopFilter:
    location: auto
    sequence: auto
