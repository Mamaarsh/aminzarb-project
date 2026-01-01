from django.apps import AppConfig


class BrandbookConfig(AppConfig):
    default_auto_field = "django.db.models.BigAutoField"
    name = "apps.brandbook"

    def ready(self):
        from . import signals