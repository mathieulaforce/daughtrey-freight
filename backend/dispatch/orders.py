import strawberry_django
from strawberry import auto

from . import models


@strawberry_django.order_type(models.StageCoach)
class StageCoachOrder:
    name: auto
    max_weight_kg: auto


@strawberry_django.order_type(models.Route)
class RouteOrder:
    code: auto
    status: auto


@strawberry_django.order_type(models.Stop)
class StopOrder:
    sequence: auto
    planned_eta: auto
