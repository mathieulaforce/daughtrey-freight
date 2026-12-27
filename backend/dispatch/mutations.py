import strawberry
import strawberry_django
from strawberry import auto
from strawberry_django import mutations

from . import models
from .types import Route, StageCoach


@strawberry_django.input(models.StageCoach)
class StageCoachInput:
    name: auto
    max_weight_kg: auto
    status: auto


@strawberry_django.partial(models.StageCoach)
class StageCoachUpdateInput:
    id: auto
    name: auto
    max_weight_kg: auto
    status: auto


@strawberry_django.input(models.Route)
class RouteInput:
    code: auto
    status: auto
    stageCoach_id: auto


@strawberry_django.partial(models.Route)
class RouteUpdateInput:
    id: auto
    code: auto
    status: auto
    stageCoach_id: auto


@strawberry.type
class Mutation:
    create_stage_coach: StageCoach = mutations.create(StageCoachInput)
    update_stage_coach: StageCoach = mutations.update(StageCoachUpdateInput)
    create_route: Route = mutations.create(RouteInput)
    update_route: Route = mutations.update(RouteUpdateInput)
