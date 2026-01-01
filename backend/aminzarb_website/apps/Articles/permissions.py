from rest_framework import permissions

class IsAdminUserTypeOrReadOnly(permissions.BasePermission):
    """
    فقط کاربران ادمین (user_type='admin' یا is_staff=True) اجازه تغییر دارند.
    سایر کاربران فقط GET/HEAD/OPTIONS می‌توانند.
    """

    def has_permission(self, request, view):
        # اگر فقط می‌خواهد داده‌ها را بخواند (GET, HEAD, OPTIONS)
        if request.method in permissions.SAFE_METHODS:
            return True

        # برای سایر متدها باید کاربر احراز هویت‌شده و ادمین باشد
        user = request.user
        return (
            user
            and user.is_authenticated
            and (getattr(user, "user_type", None) == "admin" or user.is_staff or user.is_superuser)
        )