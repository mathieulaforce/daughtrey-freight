from django.contrib import admin

from dispatch.models import Route, StageCoach, Stop


# Register your models here.
class StopInline(admin.TabularInline):
    model = Stop
    extra = 1
    fields = ("sequence", "location", "planned_eta", "actual_eta")
    ordering = ("sequence",)


@admin.register(StageCoach)
class StagecoachAdmin(admin.ModelAdmin):
    list_display = ("name", "max_weight_kg", "status")
    list_filter = ("status",)
    search_fields = ("name",)


@admin.register(Route)
class RouteAdmin(admin.ModelAdmin):
    list_display = ("code", "stageCoach", "status", "created_at")
    list_filter = ("status", "stageCoach")
    search_fields = ("code",)
    inlines = [StopInline]


@admin.register(Stop)
class StopAdmin(admin.ModelAdmin):
    list_display = ("route", "sequence", "location", "planned_eta", "actual_eta")
    list_filter = ("route",)
    search_fields = ("location", "route__code")
    ordering = ("route", "sequence")
