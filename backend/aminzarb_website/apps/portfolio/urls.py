from rest_framework.routers import DefaultRouter
from .views import PortfolioViewSet, PortfolioImageViewSet

router = DefaultRouter()
router.register(r"portfolios", PortfolioViewSet, basename="portfolio")
router.register(r"portfolio-images", PortfolioImageViewSet, basename="portfolio-image")

urlpatterns = router.urls