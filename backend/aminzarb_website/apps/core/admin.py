# apps/core/admin.py
from django.contrib import admin, messages
from django.utils.html import format_html
from django.urls import reverse, path
from django.shortcuts import redirect
from django.contrib.contenttypes.models import ContentType
from .models import ModerationRequest, SystemActivityLog


# ============================================================
# ModerationRequest Admin
# ============================================================
@admin.register(ModerationRequest)
class ModerationRequestAdmin(admin.ModelAdmin):
    list_display = (
        "id",
        "requested_by_link",
        "content_object_link",
        "action_type",
        "status_colored",
        "created_at",
        "action_buttons",
    )
    list_filter = ("action_type", "status", "created_at")
    search_fields = ("requested_by__email", "object_id", "content_type__model")
    readonly_fields = (
        "requested_by",
        "content_type",
        "object_id",
        "action_type",
        "payload",
        "diff",
        "status",
        "reviewed_by",
        "reviewed_at",
        "review_note",
        "created_at",
    )

    # -----------------------------
    # لینک کاربر درخواست‌دهنده
    # -----------------------------
    def requested_by_link(self, obj):
        if not obj.requested_by:
            return "-"
        user = obj.requested_by
        url = reverse(
            f"admin:{user._meta.app_label}_{user._meta.model_name}_change",
            args=[user.pk],
        )
        return format_html('<a href="{}" style="color:#3498db;">{}</a>', url, user.email)
    requested_by_link.short_description = "Requested by"

    # -----------------------------
    # رنگ وضعیت
    # -----------------------------
    def status_colored(self, obj):
        colors = {
            "pending": "#f39c12",
            "approved": "#27ae60",
            "rejected": "#c0392b",
        }
        return format_html(
            '<b style="color:{};">{}</b>',
            colors.get(obj.status, "#555"),
            obj.status.title(),
        )
    status_colored.short_description = "Status"

    # -----------------------------
    # لینک به مدل هدف (UUID-safe)
    # -----------------------------
    def content_object_link(self, obj):
        """
        نمایش لینک یا عنوان شیء هدف (حتی اگر حذف شده باشد)
        """
        try:
            model_class = obj.content_type.model_class()
            if not model_class:
                return format_html('<span style="color:#888;">Unknown Model</span>')

            instance = (
                model_class.objects.filter(unique_id=obj.object_id).first()
                if hasattr(model_class, "unique_id")
                else model_class.objects.filter(pk=obj.object_id).first()
            )

            if instance:
                title = (
                    getattr(instance, "title", None)
                    or getattr(instance, "name", None)
                    or getattr(instance, "full_name", None)
                    or str(instance)
                )
                url = f"/admin/{obj.content_type.app_label}/{obj.content_type.model}/{instance.pk}/change/"
                deleted_badge = (
                    "<span style='color:#f39c12;'> (archived)</span>"
                    if getattr(instance, "is_deleted", False)
                    else ""
                )
                return format_html(
                    '<a href="{}" style="color:#3498db;">{} → <b>{}</b></a>{}',
                    url,
                    obj.content_type.model.title(),
                    title,
                    format_html(deleted_badge),
                )

            possible_data = {}
            if isinstance(obj.payload, dict):
                possible_data.update(obj.payload)
            if isinstance(obj.diff, dict):
                title_block = obj.diff.get("title") or obj.diff.get("name") or {}
                if isinstance(title_block, dict):
                    possible_data["title"] = title_block.get("old") or title_block.get("new")

            title = (
                possible_data.get("title")
                or possible_data.get("name")
                or possible_data.get("full_name")
                or "(unknown title)"
            )

            return format_html(
                "<span style='color:#888;'>{} → <b>{}</b> (deleted)</span>",
                obj.content_type.model.title(),
                title,
            )

        except Exception as e:
            print(f"[Admin Warning] content_object_link error: {e}")
            return format_html(
                "<span style='color:#888;'>{} (error)</span>",
                obj.content_type.model.title(),
            )

    # -----------------------------
    # دکمه‌های Approve / Reject
    # -----------------------------
    def action_buttons(self, obj):
        if obj.status != "pending":
            color = "#27ae60" if obj.status == "approved" else "#e67e22" if obj.status == "rejected" else "#888"
            return format_html('<b style="color:{};">{}</b>', color, obj.status.title())

        approve = reverse("admin:moderation-approve", args=[obj.id])
        reject = reverse("admin:moderation-reject", args=[obj.id])
        return format_html(
            """
            <div style="display:flex;gap:8px;justify-content:center;">
                <a href="{}" style="background:#27ae60;color:white;padding:4px 10px;
                    border-radius:6px;text-decoration:none;font-weight:600;">Approve</a>
                <a href="{}" style="background:#c0392b;color:white;padding:4px 10px;
                    border-radius:6px;text-decoration:none;font-weight:600;">Reject</a>
            </div>
            """,
            approve, reject
        )
    action_buttons.short_description = "Actions"

    # -----------------------------
    # مسیرهای سفارشی Approve / Reject
    # -----------------------------
    def get_urls(self):
        urls = super().get_urls()
        custom_urls = [
            path("<int:request_id>/approve/", self.admin_site.admin_view(self.approve_request), name="moderation-approve"),
            path("<int:request_id>/reject/", self.admin_site.admin_view(self.reject_request), name="moderation-reject"),
        ]
        return custom_urls + urls

    def approve_request(self, request, request_id):
        moderation = ModerationRequest.objects.filter(id=request_id).first()
        if not moderation:
            messages.error(request, "درخواست موردنظر یافت نشد.")
            return redirect(reverse("admin:core_moderationrequest_changelist"))
        moderation.approve(request.user)
        messages.success(request, "درخواست تأیید و اعمال شد.")
        return redirect(reverse("admin:core_moderationrequest_changelist"))

    def reject_request(self, request, request_id):
        moderation = ModerationRequest.objects.filter(id=request_id).first()
        if not moderation:
            messages.error(request, "درخواست موردنظر یافت نشد.")
            return redirect(reverse("admin:core_moderationrequest_changelist"))
        moderation.reject(request.user)
        messages.warning(request, "درخواست رد شد و تغییرات بازگردانی شد.")
        return redirect(reverse("admin:core_moderationrequest_changelist"))


# ============================================================
# SystemActivityLog Admin
# ============================================================
@admin.register(SystemActivityLog)
class SystemActivityLogAdmin(admin.ModelAdmin):
    list_display = ("timestamp", "user_display", "model_name", "action_type", "object_link")
    list_filter = ("model_name", "action_type", "timestamp")
    search_fields = ("user__email", "model_name", "action_type", "object_id")
    readonly_fields = ("user", "model_name", "object_id", "action_type", "change_details", "timestamp")

    def user_display(self, obj):
        if not obj.user:
            return "-"
        return f"{obj.user.full_name or ''} ({obj.user.email})"
    user_display.short_description = "User"

    def object_link(self, obj):
        if not obj.object_id or "delete" in str(obj.action_type).lower():
            return obj.object_id
        try:
            if obj.content_type:
                model_class = obj.content_type.model_class()
                instance = (
                    model_class.objects.filter(unique_id=obj.object_id).first()
                    or model_class.objects.filter(pk=obj.object_id).first()
                )
                if instance:
                    url = f"/admin/{obj.content_type.app_label}/{obj.content_type.model}/{instance.pk}/change/"
                    label = getattr(instance, "title", None) or getattr(instance, "name", None) or instance.pk
                    return format_html('<a href="{}">{}</a>', url, label)
        except Exception:
            pass
        return format_html('<span style="color:#aaa;">{}</span>', obj.object_id)
    object_link.short_description = "Object"

    def has_add_permission(self, request):
        return False

    def has_change_permission(self, request, obj=None):
        return False