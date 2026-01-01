from django.contrib import admin
from django.utils.html import format_html
from apps.core.admin_mixins import AuditAdminMixin
from .models import ContactMessage


@admin.register(ContactMessage)
class ContactMessageAdmin(AuditAdminMixin):
    list_display = (
        "unique_id_link",
        "id",
        "full_name",
        "email_link",
        "phone",
        "is_active",
        "is_featured",
        "user_link",
        "user_created_here_badge",
        "created_at",
    )
    search_fields = ("full_name", "email", "phone", "message", "unique_id")
    list_filter = ("is_active", "is_featured", "created_at")
    readonly_fields = ("id", "unique_id", "created_at", "updated_at")

    fieldsets = (
        ("اطلاعات پیام", {
            "fields": (
                "id",
                "unique_id",
                "full_name",
                "email",
                "phone",
                "message",
                "user",
                "is_active",
                "is_featured",
                "created_at",
                "updated_at",
            )
        }),
    )

    # --------------------------------------------
    # لینک شناسه یکتا
    # --------------------------------------------
    def unique_id_link(self, obj):
        url = f"/admin/contacts/contactmessage/{obj.id}/change/"
        return format_html('<a href="{}" style="color:#1E90FF;font-weight:500;">{}</a>',
                           url, obj.unique_id)

    unique_id_link.short_description = "شناسه یکتا"

    # --------------------------------------------
    # لینک ایمیل
    # --------------------------------------------
    def email_link(self, obj):
        if obj.email:
            return format_html('<a href="mailto:{}" style="color:#2980b9;">{}</a>',
                               obj.email, obj.email)
        return "-"
    email_link.short_description = "ایمیل"

    # --------------------------------------------
    # لینک کاربر
    # --------------------------------------------
    def user_link(self, obj):
        if obj.user:
            url = f"/admin/users/user/{obj.user.id}/change/"
            return format_html(
                '<a href="{}" target="_blank" style="color:#16a085;">{} ({})</a>',
                url,
                obj.user.full_name,
                obj.user.email
            )
        return "-"
    user_link.short_description = "کاربر"

    # --------------------------------------------
    # Badge وضعیت ایجاد کاربر
    # --------------------------------------------
    def user_created_here_badge(self, obj):
        """
        از property مدل استفاده می‌کنیم: obj.user_created_here
        """
        if getattr(obj, "user_created_here", False):
            return format_html("<span style='color:#27ae60;font-weight:600;'>Yes</span>")
        return "-"
    user_created_here_badge.short_description = "User Created?"