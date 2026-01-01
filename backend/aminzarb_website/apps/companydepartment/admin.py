from django.contrib import admin
from django.utils.html import format_html
from .models import CompanyDepartment
from apps.core.admin_mixins import AuditAdminMixin


@admin.register(CompanyDepartment)
class CompanyDepartmentAdmin(AuditAdminMixin):
    list_display = (
        "unique_id_link",  
        "id",
        "name_fa",
        "name_en",
        "department_type",
        "is_active",
        "is_featured",
        "created_at",
        "updated_at",
        "logo_preview",
        "banner_preview",
    )
    search_fields = ("name_fa", "name_en", "department_type", "unique_id")
    list_filter = ("department_type", "is_active", "is_featured", "created_at")

    readonly_fields = ("id", "unique_id", "created_at", "updated_at", "logo_preview", "banner_preview")

    fieldsets = (
        ("Department Info", {
            "fields": (
                "id",
                "unique_id",
                "name_fa",
                "name_en",
                "department_type",
                "description",
                "logo",
                "logo_preview",
                "banner",
                "banner_preview",
                "is_active",
                "is_featured",
                "created_at",
                "updated_at",
            )
        }),
    )

    # -----------------------------------------------------------------
    # لینک یکتا
    # -----------------------------------------------------------------
    def unique_id_link(self, obj):
        url = f"/admin/companydepartment/companydepartment/{obj.id}/change/"
        return format_html('<a href="{}" style="color:#1E90FF;font-weight:500;">{}</a>', url, obj.unique_id)
    unique_id_link.short_description = "شناسه یکتا"

    # -----------------------------------------------------------------
    # پیش‌نمایش لوگو
    # -----------------------------------------------------------------
    def logo_preview(self, obj):
        if obj.logo:
            return format_html('<img src="{}" width="100" style="object-fit:contain; border-radius:6px;"/>', obj.logo.url)
        return "-"
    logo_preview.short_description = "لوگو"

    # -----------------------------------------------------------------
    # پیش‌نمایش بنر
    # -----------------------------------------------------------------
    def banner_preview(self, obj):
        if obj.banner:
            return format_html('<img src="{}" width="150" style="object-fit:contain; border-radius:6px;"/>', obj.banner.url)
        return "-"
    banner_preview.short_description = "بنر"