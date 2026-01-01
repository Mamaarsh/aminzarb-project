# apps/core/admin_mixins.py
from django.contrib import admin
from apps.core.models import SystemActivityLog

class AuditAdminMixin(admin.ModelAdmin):
    """
    Mixin for auto logging create/update/delete actions done via admin panel.
    """

    def save_model(self, request, obj, form, change):
        action = "Update" if change else "Create"

        obj._action_user = getattr(request, "user", None)
        super().save_model(request, obj, form, change)

        SystemActivityLog.log_action(
            user=request.user,
            model_name=obj.__class__.__name__,
            object_id=obj.pk,
            action_type=action,
        )

    def delete_model(self, request, obj):
        pk = obj.pk
        model_name = obj.__class__.__name__
        super().delete_model(request, obj)

        SystemActivityLog.log_action(
            user=request.user,
            model_name=model_name,
            object_id=str(pk),
            action_type="Delete",
        )