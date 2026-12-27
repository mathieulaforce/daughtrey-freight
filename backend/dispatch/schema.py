import strawberry
import strawberry_django
from strawberry_django.optimizer import DjangoOptimizerExtension

from .types import Route, StageCoach, Stop


@strawberry.type
class Query:
    stage_coaches: list[StageCoach] = strawberry_django.field()
    routes: list[Route] = strawberry_django.field()
    stops: list[Stop] = strawberry_django.field()


schema = strawberry.Schema(
    query=Query,
    extensions=[DjangoOptimizerExtension],
)
