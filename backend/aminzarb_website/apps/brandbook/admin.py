from django.contrib import admin
from django.utils.html import format_html
from .models import (
    BrandBookSection, BrandBookItem,
    UIUXItem, UIUXImage,
    WebDesignItem, WebDesignImage,
    WritingItem, VisualIdentityItem,
    BrandBookUpdate,
)
from apps.core.admin_mixins import AuditAdminMixin
from django.urls import reverse
from django.contrib.contenttypes.models import ContentType
from django.apps import apps

# ---------------------------
# BrandBook Section
# ---------------------------
@admin.register(BrandBookSection)
class BrandBookSectionAdmin(AuditAdminMixin):
    list_display = ("get_name_display", "order", "created_at")
    ordering = ("order",)
    readonly_fields = ("id", "created_at")


# ---------------------------
# BrandBook Item
# ---------------------------
@admin.register(BrandBookItem)
class BrandBookItemAdmin(AuditAdminMixin):
    list_display = ("title", "section", "language", "version", "is_active", "created_at")
    list_filter = ("section", "language", "is_active")
    search_fields = ("title", "description")
    readonly_fields = ("id", "created_at", "updated_at")


# ---------------------------
# UI/UX
# ---------------------------
class UIUXImageInline(admin.TabularInline):
    model = UIUXImage
    extra = 0


@admin.register(UIUXItem)
class UIUXItemAdmin(AuditAdminMixin):
    list_display = ("title", "company_link", "unique_id", "is_active", "is_showcase", "created_at")
    list_filter = ("is_active", "is_showcase", "company")
    search_fields = ("title", "unique_id", "company__name")
    inlines = [UIUXImageInline]
    readonly_fields = ("unique_id", "created_at", "updated_at")

    def company_link(self, obj):
        if obj.company:
            url = f"/admin/companies/company/{obj.company.id}/change/"
            return format_html('<a href="{}" target="_blank">{}</a>', url, obj.company.name)
        return "-"
    company_link.short_description = "شرکت"


# ---------------------------
# Web Design
# ---------------------------
class WebDesignImageInline(admin.TabularInline):
    model = WebDesignImage
    extra = 0


@admin.register(WebDesignItem)
class WebDesignItemAdmin(AuditAdminMixin):
    list_display = ("project_name", "company_link", "site_url", "seo_rank", "is_active", "created_at")
    list_filter = ("is_active", "is_showcase", "company")
    search_fields = ("project_name", "site_url", "unique_id", "company__name")
    inlines = [WebDesignImageInline]
    readonly_fields = ("unique_id", "created_at", "updated_at")

    def company_link(self, obj):
        if obj.company:
            url = f"/admin/companies/company/{obj.company.id}/change/"
            return format_html('<a href="{}" target="_blank">{}</a>', url, obj.company.name)
        return "-"
    company_link.short_description = "شرکت"


# ---------------------------
# Writing
# ---------------------------
@admin.register(WritingItem)
class WritingItemAdmin(AuditAdminMixin):
    list_display = ("title", "company", "unique_id", "is_active", "is_showcase", "created_at")
    list_filter = ("is_active", "is_showcase", "company")
    search_fields = ("title", "unique_id", "company__name")
    readonly_fields = ("unique_id", "created_at", "updated_at")


# ---------------------------
# Visual Identity
# ---------------------------
@admin.register(VisualIdentityItem)
class VisualIdentityItemAdmin(AuditAdminMixin):
    list_display = ("category", "company", "unique_id", "design_url", "is_active", "created_at")
    list_filter = ("category", "is_active", "is_showcase", "company")
    search_fields = ("category", "unique_id", "company__name")
    readonly_fields = ("unique_id", "created_at", "updated_at")


# ---------------------------
# BrandBook Updates (History)
# ---------------------------
@admin.register(BrandBookUpdate)
class BrandBookUpdateAdmin(admin.ModelAdmin):
    list_display = ("linked_object", "note", "created_at")
    readonly_fields = ("id", "created_at")
    search_fields = ("note",)
    ordering = ("-created_at",)

    def get_queryset(self, request):
        qs = super().get_queryset(request)
        from django.apps import apps
        from django.contrib.contenttypes.models import ContentType

        brandbook_models = apps.get_app_config("brandbook").get_models()
        ct_ids = [ContentType.objects.get_for_model(m).id for m in brandbook_models]
        return qs.filter(content_type_id__in=ct_ids)

    def linked_object(self, obj):
        """
        اگر آبجکت وجود داشته باشد → لینک‌دار
        اگر حذف شده باشد → فقط عنوان با (deleted)
        """
        try:
            content_object = obj.content_object
        except Exception:
            content_object = None

        model_label = obj.content_type.model.replace("_", " ").title()
        title = None

        if content_object:
            for field in ["title", "name", "project_name"]:
                if hasattr(content_object, field):
                    title = getattr(content_object, field)
                    break
            if not title:
                title = str(content_object)
        else:
            title = f"{model_label}"

        if content_object:
            from django.urls import reverse
            from django.utils.html import format_html
            admin_url = reverse(
                f"admin:{obj.content_type.app_label}_{obj.content_type.model}_change",
                args=[content_object.pk],
            )
            return format_html(
                '<a href="{}" style="color:#4e9cea;font-weight:500;">{} | {}</a>',
                admin_url,
                model_label,
                title,
            )

        from django.utils.html import format_html
        return format_html(
            '<span style="color:#999;">{} | {} (deleted)</span>',
            obj.content_type.app_label.capitalize(),
            title,
        )

    linked_object.short_description = "Content Object"