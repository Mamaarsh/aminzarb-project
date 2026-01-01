from django.contrib import admin
from django.utils.html import format_html
from apps.core.admin_mixins import AuditAdminMixin
from .models import Portfolio, PortfolioImage


class PortfolioImageInline(admin.TabularInline):
    model = PortfolioImage
    extra = 1


@admin.register(Portfolio)
class PortfolioAdmin(AuditAdminMixin):
    list_display = (
        "unique_id_link",   
        "id",
        "title",
        "department",
        "is_featured",
        "is_active",
        "created_at",
        "updated_at",
        "main_image_preview",
    )
    search_fields = ("title", "caption", "full_caption", "unique_id")
    list_filter = ("is_featured", "is_active", "department")
    readonly_fields = ("id", "unique_id", "created_at", "updated_at", "main_image_preview")
    inlines = [PortfolioImageInline]

    # -----------------------------
    # لینک شناسه یکتا
    # -----------------------------
    def unique_id_link(self, obj):
        url = f"/admin/portfolio/portfolio/{obj.id}/change/"
        return format_html('<a href="{}" style="color:#1E90FF;font-weight:500;">{}</a>', url, obj.unique_id)
    unique_id_link.short_description = "شناسه یکتا"

    # -----------------------------
    # پیش‌نمایش تصویر اصلی
    # -----------------------------
    def main_image_preview(self, obj):
        if obj.main_image:
            return format_html('<img src="{}" width="120" style="border-radius:8px;"/>', obj.main_image.url)
        return "-"
    main_image_preview.short_description = "تصویر اصلی"


@admin.register(PortfolioImage)
class PortfolioImageAdmin(AuditAdminMixin):
    list_display = ("id", "portfolio", "image_preview")

    def image_preview(self, obj):
        if obj.image:
            return format_html('<img src="{}" width="100" style="border-radius:8px;"/>', obj.image.url)
        return "-"
    image_preview.short_description = "تصویر"