from django.contrib import admin
from django.utils.html import format_html
from apps.core.admin_mixins import AuditAdminMixin
from .models import (
    Service,
    ServiceFeature,
    ServiceWorkStep,
    ServiceMiniCaption,
    ServiceDescription,
)

class ServiceFeatureInline(admin.TabularInline):
    model = ServiceFeature
    extra = 1

class ServiceWorkStepInline(admin.TabularInline):
    model = ServiceWorkStep
    extra = 1

class ServiceMiniCaptionInline(admin.StackedInline):
    model = ServiceMiniCaption
    extra = 0
    max_num = 1

class ServiceDescriptionInline(admin.StackedInline):
    model = ServiceDescription
    extra = 0
    max_num = 1

@admin.register(Service)
class ServiceAdmin(AuditAdminMixin):
    list_display = (
        "unique_id",
        "name",
        "language",
        "department",
        "is_featured",
        "is_active",
        "created_at",
        "updated_at",
        "image_main_preview",
    )
    search_fields = ("name", "short_description", "full_description")
    list_filter = ("language", "is_featured", "is_active", "department")
    readonly_fields = (
        "id", "unique_id", "created_at", "updated_at",
        "image_main_preview", "image_head_preview", "image_dec_preview"
    )

    fieldsets = (
        ("اطلاعات خدمت", {
            "fields": (
                "id", "unique_id", "name", "department",
                "image_main", "image_main_preview",
                "image_head", "image_head_preview",
                "image_dec", "image_dec_preview",
                "short_description", "full_description",
                "language", "is_featured", "is_active",
                "created_at", "updated_at",
            )
        }),
    )

    inlines = [
        ServiceFeatureInline,
        ServiceWorkStepInline,
        ServiceMiniCaptionInline,
        ServiceDescriptionInline,
    ]

    def _render(self, img): 
        return format_html('<img src="{}" width="120" style="border-radius:8px"/>', img) if img else "-"

    def image_main_preview(self, obj): return self._render(obj.image_main)
    def image_head_preview(self, obj): return self._render(obj.image_head)
    def image_dec_preview(self, obj): return self._render(obj.image_dec)