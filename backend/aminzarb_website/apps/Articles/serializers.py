from rest_framework import serializers
from .models import Article
from apps.users.models import User
from apps.companydepartment.models import CompanyDepartment


class AuthorMiniSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ["unique_id", "full_name", "email"]


class DepartmentMiniSerializer(serializers.ModelSerializer):
    class Meta:
        model = CompanyDepartment
        fields = ["unique_id", "name_fa", "name_en"]


class ArticleSerializer(serializers.ModelSerializer):
    image_url = serializers.SerializerMethodField(read_only=True)
    author = AuthorMiniSerializer(read_only=True)
    department = DepartmentMiniSerializer(read_only=True)

    author_id = serializers.SlugRelatedField(
        slug_field="unique_id",
        queryset=User.objects.all(),
        source="author",
        write_only=True,
        required=False,
        allow_null=True,
    )
    department_id = serializers.SlugRelatedField(
        slug_field="unique_id",
        queryset=CompanyDepartment.objects.all(),
        source="department",
        write_only=True,
        required=False,
        allow_null=True,
    )

    class Meta:
        model = Article
        fields = [
            "unique_id",
            "author", "author_id",
            "title",
            "language",
            "image", "image_url",
            "department", "department_id",
            "content",
            "slug",
            "read_count",
            "is_active",
            "is_featured",
            "vip",
            "created_at",
            "updated_at",
        ]
        read_only_fields = ["unique_id", "slug", "read_count", "created_at", "updated_at"]

    def get_image_url(self, obj):
        request = self.context.get("request")
        return request.build_absolute_uri(obj.image.url) if obj.image and request else None