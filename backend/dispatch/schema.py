import strawberry
import strawberry_django
from strawberry_django.optimizer import DjangoOptimizerExtension
from strawberry_django.pagination import OffsetPaginated

from .types import Route, StageCoach, Stop


@strawberry.type
class Query:
    stage_coach: StageCoach | None = strawberry_django.field()
    stage_coaches: OffsetPaginated[StageCoach] = strawberry_django.offset_paginated()
    route: Route | None = strawberry_django.field()
    routes: OffsetPaginated[Route] = strawberry_django.offset_paginated()
    stop: Stop | None = strawberry_django.field()
    stops: OffsetPaginated[Stop] = strawberry_django.offset_paginated()


schema = strawberry.Schema(
    query=Query,
    extensions=[DjangoOptimizerExtension],
)
