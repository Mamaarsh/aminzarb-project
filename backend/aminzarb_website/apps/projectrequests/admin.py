from django.contrib import admin
from django.utils.html import format_html
from apps.projectrequests.models import ProjectRequest, ProjectRequestLog
from apps.core.admin_mixins import AuditAdminMixin


class ProjectRequestLogInline(admin.TabularInline):
    model = ProjectRequestLog
    extra = 0
    readonly_fields = ("by_user", "from_status", "to_status", "note", "created_at")
    can_delete = False


@admin.register(ProjectRequest)
class ProjectRequestAdmin(AuditAdminMixin):
    list_display = (
        "id",
        "unique_id",
        "user_link",
        "service",
        "department",
        "get_status_display_fa",
        "project_manager_link",
        "requested_at",
        "updated_at",
    )
    list_filter = ("status", "department", "service")
    search_fields = ("user__email", "user__full_name", "service__name")
    readonly_fields = ("unique_id", "requested_at", "updated_at", "previous_status")
    inlines = [ProjectRequestLogInline]

    def user_link(self, obj):
        if obj.user:
            url = f"/admin/users/user/{obj.user.id}/change/"
            return format_html(
                '<a href="{}" target="_blank" style="color:#16a085;">{} ({})</a>',
                url, obj.user.full_name, obj.user.email
            )
        return "-"
    user_link.short_description = "کاربر"

    def project_manager_link(self, obj):
        if obj.project_manager:
            url = f"/admin/users/user/{obj.project_manager.id}/change/"
            return format_html(
                '<a href="{}" target="_blank" style="color:#5fa3e0;">{} ({})</a>',
                url, obj.project_manager.full_name, obj.project_manager.email
            )
        return "-"
    project_manager_link.short_description = "مدیر پروژه"