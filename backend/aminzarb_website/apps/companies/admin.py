from django.contrib import admin
from django.utils.html import format_html
from .models import Company
from apps.core.admin_mixins import AuditAdminMixin


@admin.register(Company)
class CompanyAdmin(AuditAdminMixin):
    list_display = (
        "unique_id_link",   
        "id",
        "name",
        "email_link",
        "is_email_verified",
        "phone_number",
        "founded_year",
        "industry_category",
        "ownership_structure",
        "is_featured",
        "is_active",
        "accept",
        "created_at",
        "updated_at",
        "logo_preview",
    )
    search_fields = ("name", "email", "phone_number", "unique_id")
    list_filter = ("is_email_verified", "industry_category", "is_featured", "is_active", "accept")

    readonly_fields = ("id", "unique_id", "created_at", "updated_at", "is_email_verified", "logo_preview")

    fieldsets = (
        ("Company Info", {
            "fields": (
                "id",
                "unique_id",
                "name",
                "email",
                "is_email_verified",
                "phone_number",
                "logo",
                "logo_preview",
                "founded_year",
                "address",
                "founders",
                "industry_category",
                "ownership_structure",
                "business_areas",
                "website",
                "linkedin",
                "is_active",
                "is_featured",
                "accept",
                "created_at",
                "updated_at",
            )
        }),
    )

    # -----------------------------------------------------------------
    # لینک یکتا
    # -----------------------------------------------------------------
    def unique_id_link(self, obj):
        url = f"/admin/companies/company/{obj.id}/change/"
        return format_html(
            '<a href="{}" style="color:#1E90FF;font-weight:500;">{}</a>',
            url,
            obj.unique_id
        )
    unique_id_link.short_description = "شناسه یکتا"

    # -----------------------------------------------------------------
    # لینک ایمیل
    # -----------------------------------------------------------------
    def email_link(self, obj):
        if obj.email:
            return format_html('<a href="mailto:{}" style="color:#2e86de;">{}</a>', obj.email, obj.email)
        return "-"
    email_link.short_description = "ایمیل"

    # -----------------------------------------------------------------
    # پیش‌نمایش لوگو
    # -----------------------------------------------------------------
    def logo_preview(self, obj):
        if obj.logo:
            return format_html('<img src="{}" width="100" height="100" style="object-fit:contain; border-radius:8px;"/>', obj.logo.url)
        return "-"
    logo_preview.short_description = "لوگو"