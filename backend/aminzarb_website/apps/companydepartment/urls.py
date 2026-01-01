from rest_framework.routers import DefaultRouter
from .views import CompanyDepartmentViewSet

router = DefaultRouter()
router.register(r"departments", CompanyDepartmentViewSet, basename="department")

urlpatterns = router.urls