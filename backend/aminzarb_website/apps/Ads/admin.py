from django.contrib import admin
from django.utils.html import format_html
from .models import Ad
from apps.core.models import SystemActivityLog


@admin.register(Ad)
class AdAdmin(admin.ModelAdmin):
    list_display = (
        "unique_id_link",  
        "id",
        "title",
        "caption",
        "place",
        "is_active",
        "created_at",
        "updated_at",
        "image_preview",
    )
    search_fields = ("title", "caption", "place", "unique_id")
    list_filter = ("place", "is_active")

    readonly_fields = ("id", "unique_id", "created_at", "updated_at", "image_preview")

    fieldsets = (
        ("اطلاعات تبلیغ", {
            "fields": (
                "id",
                "unique_id",
                "title",
                "caption",
                "image",
                "image_preview",
                "link",
                "place",
                "is_active",
                "created_at",
                "updated_at",
            )
        }),
    )

    # -----------------------------------------------------------------
    # لینک‌دار کردن شناسه یکتا
    # -----------------------------------------------------------------
    def unique_id_link(self, obj):
        """ستون لینک‌دار برای شناسه یکتا"""
        url = f"/admin/Ads/ad/{obj.id}/change/"
        return format_html(
            '<a href="{}" style="color:#3498db;font-weight:500;">{}</a>',
            url,
            obj.unique_id
        )
    unique_id_link.short_description = "شناسه یکتا"

    # -----------------------------------------------------------------
    # پیش‌نمایش تصویر
    # -----------------------------------------------------------------
    def image_preview(self, obj):
        if obj.image:
            return format_html('<img src="{}" width="100" style="border-radius:8px;"/>', obj.image.url)
        return "-"
    image_preview.short_description = "تصویر تبلیغ"

    # -----------------------------------------------------------------
    # ثبت لاگ‌ها
    # -----------------------------------------------------------------
    def save_model(self, request, obj, form, change):
        obj._action_user = getattr(request, "user", None)
        super().save_model(request, obj, form, change)
        SystemActivityLog.log_action(
            user=request.user if request.user.is_authenticated else None,
            model_name=obj.__class__.__name__,
            object_id=obj.unique_id,
            action_type=("Update" if change else "Create"),
        )

    def delete_model(self, request, obj):
        model_name, object_id = obj.__class__.__name__, obj.unique_id
        super().delete_model(request, obj)
        SystemActivityLog.log_action(
            user=request.user if request.user.is_authenticated else None,
            model_name=model_name,
            object_id=object_id,
            action_type="Delete",
        )

    def delete_queryset(self, request, queryset):
        items = [(obj.__class__.__name__, obj.unique_id) for obj in queryset]
        super().delete_queryset(request, queryset)
        for model_name, object_id in items:
            SystemActivityLog.log_action(
                user=request.user if request.user.is_authenticated else None,
                model_name=model_name,
                object_id=object_id,
                action_type="Delete",
            )