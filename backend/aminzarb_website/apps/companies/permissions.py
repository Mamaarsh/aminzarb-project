from rest_framework import permissions

class IsAdminUserTypeOrReadOnly(permissions.BasePermission):
    """
    فقط ادمین‌ها می‌توانند تغییرات انجام دهند.
    کاربران معمولی فقط می‌توانند GET کنند یا شرکت خودشان را ایجاد کنند.
    """

    def has_permission(self, request, view):
        # ایجاد شرکت برای همه کاربران مجاز است
        if request.method == "POST":
            return True

        # سایر متدها (PUT/PATCH/DELETE) فقط برای ادمین
        if request.method not in permissions.SAFE_METHODS:
            user = request.user
            return (
                user
                and user.is_authenticated
                and (getattr(user, "user_type", None) == "admin" or user.is_staff or user.is_superuser)
            )

        # GET برای همه مجاز است (ولی در get_queryset فیلتر می‌شود)
        return True