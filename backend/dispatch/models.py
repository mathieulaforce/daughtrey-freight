import uuid

from django.db import models


class DispatchBaseModel(models.Model):
    id = models.UUIDField(
        primary_key=True,
        default=uuid.uuid4,
        editable=False,
    )
    created_at = models.DateTimeField(auto_now_add=True)
    modified_at = models.DateTimeField(auto_now=True)

    class Meta:
        abstract = True


class StageCoach(DispatchBaseModel):
    class Status(models.TextChoices):
        AVAILABLE = "AVAILABLE", "Available"
        IN_TRANSIT = "IN_TRANSIT", "In transit"
        MAINTENANCE = "MAINTENANCE", "Maintenance"

    name = models.CharField(max_length=100, unique=True)
    max_weight_kg = models.PositiveIntegerField()
    status = models.CharField(
        max_length=20, choices=Status.choices, default=Status.AVAILABLE
    )

    def __str__(self) -> str:
        return f"{self.id} - {self.name} - ({self.max_weight_kg} kg)"

    class Meta:
        verbose_name_plural = "Stage coaches"


class Route(DispatchBaseModel):
    class Status(models.TextChoices):
        PLANNED = "PLANNED", "Planned"
        ACTIVE = "ACTIVE", "Active"
        DELAYED = "DELAYED", "Delayed"
        COMPLETED = "COMPLETED", "Completed"

    code = models.CharField(max_length=30, unique=True)
    stageCoach = models.ForeignKey(
        StageCoach, related_name="routes", on_delete=models.PROTECT
    )
    status = models.CharField(
        max_length=20,
        choices=Status.choices,
        default=Status.PLANNED,
    )

    def __str__(self) -> str:
        return f"{self.id} - {self.code} - {self.get_status_display()}"


class Stop(DispatchBaseModel):
    route = models.ForeignKey(
        Route,
        on_delete=models.CASCADE,
        related_name="stops",
    )
    sequence = models.PositiveIntegerField()
    location = models.CharField(max_length=120)
    planned_eta = models.DateTimeField()
    actual_eta = models.DateTimeField(null=True, blank=True)

    class Meta:
        ordering = ["sequence"]
        constraints = [
            models.UniqueConstraint(
                fields=["route", "sequence"],
                name="unique_stop_sequence_per_route",
            )
        ]

    def save(self, *args, **kwargs):
        # NOTE: should i keep this here or should i move it to a domain model.
        if self.actual_eta is None:
            self.actual_eta = self.planned_eta
        super().save(*args, **kwargs)

    def __str__(self) -> str:
        return f"{self.route.id} - {self.route.code} #{self.sequence} - {self.location}"
