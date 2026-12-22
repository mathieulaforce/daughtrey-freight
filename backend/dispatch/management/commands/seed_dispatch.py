from datetime import datetime, timezone
from django.core.management.base import BaseCommand
from dispatch.models import Route, StageCoach, Stop


class Command(BaseCommand):
    help = "Seed Daughtrey Freight with sample stagecoaches, routes, and stops."

    def handle(self, *args, **options):
        coach_a, _ = StageCoach.objects.get_or_create(
            name="Dent & Freeman Express",
            defaults={"max_weight_kg": 1200, "status": StageCoach.Status.IN_TRANSIT},
        )
        coach_b, _ = StageCoach.objects.get_or_create(
            name="Broomhilda Heavy Wagon",
            defaults={"max_weight_kg": 2000, "status": StageCoach.Status.AVAILABLE},
        )
        StageCoach.objects.get_or_create(
            name="Schultz Rapid Coach",
            defaults={"max_weight_kg": 850, "status": StageCoach.Status.MAINTENANCE},
        )

        route_a, _ = Route.objects.get_or_create(
            code="DF-1858-A",
            defaults={"stageCoach": coach_a, "status": Route.Status.ACTIVE},
        )
        route_b, _ = Route.objects.get_or_create(
            code="DF-1858-B",
            defaults={"stageCoach": coach_b, "status": Route.Status.PLANNED},
        )

        stops = [
            (
                route_a,
                1,
                "Daughtrey Depot",
                datetime(2026, 12, 23, 8, 0, tzinfo=timezone.utc),
            ),
            (
                route_a,
                2,
                "Big Daddy Ridge",
                datetime(2026, 12, 23, 11, 30, tzinfo=timezone.utc),
            ),
            (
                route_a,
                3,
                "Candyland Estate",
                datetime(2026, 12, 23, 15, 0, tzinfo=timezone.utc),
            ),
            (
                route_a,
                4,
                "Greenville Terminal",
                datetime(2026, 12, 23, 18, 15, tzinfo=timezone.utc),
            ),
            (
                route_b,
                1,
                "Cleopatra Club Hub",
                datetime(2026, 12, 24, 7, 30, tzinfo=timezone.utc),
            ),
            (
                route_b,
                2,
                "Brittle Creek Crossing",
                datetime(2026, 12, 24, 10, 45, tzinfo=timezone.utc),
            ),
            (
                route_b,
                3,
                "Daughtrey Depot",
                datetime(2026, 12, 24, 14, 0, tzinfo=timezone.utc),
            ),
        ]

        for route, seq, location, eta in stops:
            Stop.objects.get_or_create(
                route=route,
                sequence=seq,
                defaults={"location": location, "planned_eta": eta, "actual_eta": eta},
            )

        self.stdout.write(self.style.SUCCESS("Seeded Daughtrey Freight sample data."))
