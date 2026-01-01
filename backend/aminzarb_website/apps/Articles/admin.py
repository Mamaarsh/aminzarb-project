from django.contrib import admin
from django.utils.html import format_html
from .models import Article
from apps.core.admin_mixins import AuditAdminMixin


@admin.register(Article)
class ArticleAdmin(AuditAdminMixin):
    list_display = (
        "unique_id_link",  
        "id",
        "title",
        "author_link",
        "language",
        "department",
        "is_active",
        "is_featured",
        "vip",
        "read_count",
        "created_at",
        "updated_at",
        "image_preview",
    )
    search_fields = ("title", "author__email", "department__name_fa", "unique_id")
    list_filter = ("language", "is_active", "is_featured", "vip", "department")

    readonly_fields = ("id", "unique_id", "slug", "created_at", "updated_at", "read_count", "image_preview")

    # -----------------------------------------------------------------
    # لینک یکتا
    # -----------------------------------------------------------------
    def unique_id_link(self, obj):
        url = f"/admin/Articles/article/{obj.id}/change/"
        return format_html(
            '<a href="{}" style="color:#1E90FF;font-weight:500;">{}</a>',
            url,
            obj.unique_id
        )
    unique_id_link.short_description = "شناسه یکتا"

    # -----------------------------------------------------------------
    # لینک نویسنده
    # -----------------------------------------------------------------
    def author_link(self, obj):
        if not obj.author:
            return "-"
        url = f"/admin/users/user/{obj.author.id}/change/"
        return format_html(
            '<a href="{}" style="color:#3498db;font-weight:500;">{} ({})</a>',
            url,
            obj.author.full_name,
            obj.author.email,
        )
    author_link.short_description = "نویسنده"

    # -----------------------------------------------------------------
    # پیش‌نمایش تصویر
    # -----------------------------------------------------------------
    def image_preview(self, obj):
        if obj.image:
            return format_html('<img src="{}" width="100" style="border-radius:8px;"/>', obj.image.url)
        return "-"
    image_preview.short_description = "تصویر مقاله"