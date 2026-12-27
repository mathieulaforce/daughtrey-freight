import strawberry
import strawberry_django
from strawberry_django.optimizer import DjangoOptimizerExtension
from strawberry_django.pagination import OffsetPaginated

from .filters import RouteFilter, StageCoachFilter, StopFilter
from .mutations import Mutation
from .orders import RouteOrder, StageCoachOrder, StopOrder
from .types import Route, StageCoach, Stop


@strawberry.type
class Query:
    stage_coach: StageCoach | None = strawberry_django.field()
    stage_coaches: OffsetPaginated[StageCoach] = strawberry_django.offset_paginated(
        filters=StageCoachFilter, order=StageCoachOrder
    )
    route: Route | None = strawberry_django.field()
    routes: OffsetPaginated[Route] = strawberry_django.offset_paginated(
        filters=RouteFilter, order=RouteOrder
    )
    stop: Stop | None = strawberry_django.field()
    stops: OffsetPaginated[Stop] = strawberry_django.offset_paginated(
        filters=StopFilter, order=StopOrder
    )


schema = strawberry.Schema(
    query=Query,
    mutation=Mutation,
    extensions=[DjangoOptimizerExtension],
)
