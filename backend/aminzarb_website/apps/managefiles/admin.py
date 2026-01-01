from django.contrib import admin
from django.utils.html import format_html
from django import forms
from apps.core.models import SystemActivityLog
from .models import File



class FileAdminForm(forms.ModelForm):
    class Meta:
        model = File
        fields = ["path", "category", "resize_image"]

    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)
        self.fields["path"].label = "فایل"
        self.fields["category"].label = "دسته‌بندی"



@admin.register(File)
class FileAdmin(admin.ModelAdmin):
    form = FileAdminForm
    list_display = (
        "unique_id",
        "preview",
        "originalname",
        "category",
        "user",
        "size_kb",
        "created_at",
    )
    readonly_fields = (
        "unique_id",
        "preview",
        "url_display",
        "created_at",
        "user",
        "fieldname",
        "originalname",
        "mimetype",
        "size_kb",
    )
    list_filter = ("category", "created_at")
    search_fields = ("originalname", "user__email", "user__username")
    ordering = ("-created_at",)


    def save_model(self, request, obj, form, change):
        uploaded_file = request.FILES.get("path")

        if uploaded_file:
            obj.user = request.user
            obj.fieldname = uploaded_file.field_name if hasattr(uploaded_file, "field_name") else "file"
            obj.originalname = uploaded_file.name
            obj.mimetype = uploaded_file.content_type
            obj.size = uploaded_file.size

        super().save_model(request, obj, form, change)

        SystemActivityLog.log_action(
            user=request.user,
            model_name="File",
            object_id=obj.unique_id,
            action_type="File Uploaded",
            diff={
                "filename": obj.originalname,
                "category": obj.category or "-",
                "mimetype": obj.mimetype or "-",
                "size": obj.size or 0,
            },
        )


    def url_display(self, obj):
        if obj.url:
            return format_html('<a href="{}" target="_blank">{}</a>', obj.url, obj.url)
        return "-"
    url_display.short_description = "آدرس فایل"

    def preview(self, obj):
        if obj.url and obj.mimetype and obj.mimetype.startswith("image"):
            return format_html('<img src="{}" width="100" style="border-radius:6px;" />', obj.url)
        return "—"
    preview.short_description = "پیش‌نمایش"

    def size_kb(self, obj):
        if not obj.size:
            return "-"
        size = obj.size
        if size < 1024:
            return f"{size} B"
        elif size < 1024 ** 2:
            return f"{round(size / 1024, 1)} KB"
        elif size < 1024 ** 3:
            return f"{round(size / (1024 ** 2), 2)} MB"
        else:
            return f"{round(size / (1024 ** 3), 2)} GB"
    size_kb.short_description = "Size"

    def has_add_permission(self, request):
        return request.user.is_superuser or request.user.user_type in ["Super Admin", "Project Manager"]

    def has_delete_permission(self, request, obj=None):
        return request.user.is_superuser or request.user.user_type in ["Super Admin", "Project Manager"]