from django.contrib import admin
from django.contrib.auth.admin import UserAdmin as BaseUserAdmin
from django.utils.html import format_html
from django.urls import reverse
from .models import User


@admin.register(User)
class UserAdmin(BaseUserAdmin):
    list_display = (
        "full_name",
        "email_link",
        "phone_number",
        "colored_user_type",
        "email_verified",
        "status",
        "is_staff",
        "is_active",
        "created_at",
        "last_visit",
    )
    list_filter = ("status", "user_type", "is_staff", "is_active", "email_verified")
    search_fields = ("full_name", "email", "phone_number", "national_code")
    ordering = ("-created_at",)

    readonly_fields = (
        "unique_id",
        "created_at",
        "total_time_spent",
        "last_visit",
    )

    fieldsets = (
        ("اطلاعات شخصی", {
            "fields": (
                "full_name",
                "email",
                "phone_number",
                "national_code",
                "unique_id",
                "password",
            )
        }),
        ("دسترسی‌ها و وضعیت", {
            "fields": (
                "user_type",
                "status",
                "email_verified",
                "is_staff",
                "is_active",
                "access_levels",
            )
        }),
        ("زمان‌ها", {
            "fields": ("created_at", "last_visit", "total_time_spent")
        }),
    )

    add_fieldsets = (
        ("ایجاد کاربر جدید", {
            "classes": ("wide",),
            "fields": (
                "full_name",
                "email",
                "phone_number",
                "national_code",
                "password1",
                "password2",
                "user_type",
                "status",
                "is_active",
                "is_staff",
            ),
        }),
    )

    exclude = ("username",)

    # ----------------------------------------
    # رنگ بندی نقش کاربر
    # ----------------------------------------
    def colored_user_type(self, obj):
        colors = {
            "super_admin": "#9900cc",
            "admin": "#0066cc",
            "department_manager": "#009999",
            "project_manager": "#669900",
            "employee": "#cc9900",
            "client": "#777",
        }
        color = colors.get(obj.user_type, "#000")
        return format_html(
            '<strong style="color:{}">{}</strong>',
            color,
            obj.get_user_type_display()
        )
    colored_user_type.short_description = "Role"

    # ----------------------------------------
    # لینک ایمیل در admin
    # ----------------------------------------
    def email_link(self, obj):
        url = reverse("admin:users_user_change", args=[obj.pk])
        color = "#999" if not obj.is_active else "#007bff"
        return format_html('<a href="{}" style="color:{};">{}</a>', url, color, obj.email)

    email_link.short_description = "Email"