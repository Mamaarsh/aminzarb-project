from django.contrib import admin
from django.urls import path, include, re_path
from rest_framework.routers import DefaultRouter

# === Import ViewSets ===
from apps.users.views import UserViewSet
from apps.companies.views import CompanyViewSet
from apps.companydepartment.views import CompanyDepartmentViewSet
from apps.Articles.views import ArticleViewSet
from apps.Ads.views import AdViewSet
from apps.portfolio.views import PortfolioViewSet
from apps.services.views import ServiceViewSet
from apps.contacts.views import ContactMessageViewSet
from apps.brandbook.views import (
    BrandBookSectionViewSet,
    BrandBookItemViewSet,
    UIUXItemViewSet,
    WebDesignItemViewSet,
    WritingItemViewSet,
    VisualIdentityItemViewSet
)
from apps.tickets.views import TicketViewSet
from apps.core.views import ModerationRequestViewSet, SystemActivityLogViewSet
from apps.managefiles.views import FileViewSet
from apps.projectrequests.views import ProjectRequestViewSet
from apps.core.api_home import HomeView 

# === Swagger ===
from rest_framework import permissions
from drf_yasg.views import get_schema_view
from drf_yasg import openapi

schema_view = get_schema_view(
    openapi.Info(
        title="AminZarb Project API",
        default_version="v1",
        description="مستندات API پروژه امین‌زارب",
    ),
    public=True,
    permission_classes=[permissions.AllowAny],
)

# === Router ===
router = DefaultRouter()
router.register(r"users", UserViewSet, basename="user")
router.register(r"companies", CompanyViewSet, basename="company")
router.register(r"departments", CompanyDepartmentViewSet, basename="department")
router.register(r"articles", ArticleViewSet, basename="article")
router.register(r"ads", AdViewSet, basename="ads")
router.register(r"portfolios", PortfolioViewSet, basename="portfolio")
router.register(r"services", ServiceViewSet, basename="services")
router.register(r"contact", ContactMessageViewSet, basename="contact")
router.register(r"brandbook/sections", BrandBookSectionViewSet, basename="brandbook-section")
router.register(r"brandbook/items", BrandBookItemViewSet, basename="brandbook-item")
router.register(r"brandbook/uiux", UIUXItemViewSet, basename="brandbook-uiux")
router.register(r"brandbook/web", WebDesignItemViewSet, basename="brandbook-web")
router.register(r"brandbook/writing", WritingItemViewSet, basename="brandbook-writing")
router.register(r"brandbook/visual", VisualIdentityItemViewSet, basename="brandbook-visual")
router.register(r"moderation", ModerationRequestViewSet, basename="moderation")
router.register('logs', SystemActivityLogViewSet, basename='system-logs')
router.register(r"managefiles", FileViewSet, basename="managefiles")

# === Dashboard Routers ===
dashboard_router = DefaultRouter()
dashboard_router.register(r"tickets", TicketViewSet, basename="ticket")
dashboard_router.register(r"projects", ProjectRequestViewSet, basename="projectrequest")

for prefix, viewset, basename in dashboard_router.registry:
    router.register(f"dashboard/{prefix}", viewset, basename=f"dashboard-{basename}")

# === URL Patterns ===
urlpatterns = [
    path("admin/", admin.site.urls),

    # Home API → فقط داده‌های صفحه اصلی
    path("api/home/", HomeView.as_view(), name="home"),

    # Main API Router
    path("api/", include(router.urls)),

    # Dashboard API
    path("api/dashboard/", include(dashboard_router.urls)),

    # Swagger / Redoc
    re_path(r"^swagger(?P<format>\.json|\.yaml)$", schema_view.without_ui(cache_timeout=0), name="schema-json"),
    path("swagger/", schema_view.with_ui("swagger", cache_timeout=0), name="schema-swagger-ui"),
    path("redoc/", schema_view.with_ui("redoc", cache_timeout=0), name="schema-redoc"),
]

# === Media Static ===
from django.conf import settings
from django.conf.urls.static import static

if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)