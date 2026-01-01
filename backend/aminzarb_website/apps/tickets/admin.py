from django.contrib import admin
from django.utils.html import format_html
from apps.core.admin_mixins import AuditAdminMixin
from .models import Ticket, TicketMessage


class TicketMessageInline(admin.TabularInline):
    model = TicketMessage
    extra = 0
    readonly_fields = ("created_at", "sender", "message", "is_support_reply")
    ordering = ("created_at",)
    can_delete = False

    def has_add_permission(self, request, obj=None):
        return False


@admin.register(Ticket)
class TicketAdmin(AuditAdminMixin):
    list_display = (
        "id",
        "title",
        "user_link",
        "priority",
        "department",
        "service",
        "is_closed",
        "created_at",
    )
    search_fields = ("title", "user__email", "department__name_fa", "service__name")
    list_filter = ("priority", "is_closed", "department", "service")
    readonly_fields = ("unique_id", "created_at", "updated_at")
    inlines = [TicketMessageInline]

    fieldsets = (
        ("جزئیات تیکت", {
            "fields": (
                "unique_id",
                "title",
                "user",
                "priority",
                "department",
                "service",
                "message",
                "is_closed",
                "created_at",
                "updated_at",
            )
        }),
    )

    def user_link(self, obj):
        if obj.user:
            url = f"/admin/users/user/{obj.user.id}/change/"
            return format_html('<a href="{}" target="_blank" style="color:#16a085;">{} ({})</a>', url, obj.user.full_name, obj.user.email)
        return "-"
    user_link.short_description = "کاربر"