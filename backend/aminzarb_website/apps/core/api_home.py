from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status

from apps.Ads.models import Ad
from apps.services.models import Service
from apps.portfolio.models import Portfolio
from apps.companies.models import Company
from apps.Articles.models import Article
from apps.brandbook.models import BrandBookItem
from apps.brandbook.models import UIUXItem, WebDesignItem, WritingItem, VisualIdentityItem


class HomeView(APIView):
    permission_classes = []

    def get(self, request):

        # -----------------------
        # Ads
        # -----------------------
        ads = Ad.objects.filter(is_active=True, place="homepage").values(
            "title", "caption", "image", "link"
        )

        # -----------------------
        # Services
        # -----------------------
        services = Service.objects.filter(is_active=True).values(
            "name",
            "short_description",
            "image_main",
            "image_head",
            "department__name_fa",
        )[:6]

        # -----------------------
        # Portfolio
        # -----------------------
        portfolio = Portfolio.objects.filter(is_active=True).values(
            "title",
            "main_image",
            "caption",
            "department__name_fa",
        )[:6]

        # -----------------------
        # Featured Companies
        # -----------------------
        companies = Company.objects.filter(is_featured=True).values(
            "name",
            "logo",
            "website",
        )

        # -----------------------
        # Latest Articles
        # -----------------------
        articles = Article.objects.filter(is_active=True).values(
            "title",
            "slug",
            "image",
            "created_at",
        )[:3]

        # -----------------------
        # Brandbook Showcase
        # -----------------------
        brand_showcase = BrandBookItem.objects.filter(is_showcase=True).values(
            "title",
            "image",
            "description",
            "section__name",
        )[:6]

        # -----------------------
        # UI/UX Showcase
        # -----------------------
        uiux = UIUXItem.objects.filter(is_showcase=True).values(
            "title",
            "cover",
            "figma_url",
            "company__name",
        )[:4]

        # -----------------------
        # Web Design Showcase
        # -----------------------
        web = WebDesignItem.objects.filter(is_showcase=True).values(
            "project_name",
            "site_url",
            "cover",
            "company__name",
        )[:4]

        # -----------------------
        # Writing Showcase
        # -----------------------
        writing = WritingItem.objects.filter(is_showcase=True).values(
            "title",
            "overview_image",
            "company__name",
        )[:3]

        # -----------------------
        # Visual Identity Showcase
        # -----------------------
        visual = VisualIdentityItem.objects.filter(is_showcase=True).values(
            "category",
            "title",
            "preview",
            "company__name",
        )[:6]

        return Response(
            {
                "hero": {
                    "title": "آژانس امین‌زارب",
                    "subtitle": "طراحی برند، استراتژی، UI/UX، توسعه وب و مدیریت پروژه",
                    "background": "/media/hero.jpg",
                },
                "ads": list(ads),
                "services": list(services),
                "portfolio": list(portfolio),
                "companies": list(companies),
                "articles": list(articles),
                "brand_showcase": list(brand_showcase),
                "uiux_showcase": list(uiux),
                "web_showcase": list(web),
                "writing_showcase": list(writing),
                "visual_showcase": list(visual),
            },
            status=status.HTTP_200_OK,
        )