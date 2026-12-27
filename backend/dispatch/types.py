import strawberry_django
from strawberry import auto

from . import models

# https://strawberry.rocks/docs/django


@strawberry_django.type(models.StageCoach)
class StageCoach:
    id: auto
    name: auto
    max_weight_kg: auto
    status: auto
    routes: list["Route"]

    @classmethod
    def get_queryset(cls, queryset, info, **kwargs):
        return queryset.order_by("name", "id")


@strawberry_django.type(models.Route)
class Route:
    id: auto
    code: auto
    status: auto
    stageCoach: StageCoach
    stops: list["Stop"]

    @classmethod
    def get_queryset(cls, queryset, info, **kwargs):
        return queryset.order_by("code", "id")


@strawberry_django.type(models.Stop)
class Stop:
    id: auto
    sequence: auto
    location: auto
    planned_eta: auto
    actual_eta: auto
    route: Route

    @classmethod
    def get_queryset(cls, queryset, info, **kwargs):
        return queryset.order_by("route__code", "sequence", "id")
