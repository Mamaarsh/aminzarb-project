from rest_framework import permissions

class IsAdminUserTypeOrReadOnly(permissions.BasePermission):
    """
    فقط ادمین‌ها می‌توانند create/update/delete انجام دهند.
    کاربران عادی فقط GET می‌توانند.
    """

    def has_permission(self, request, view):
        # اجازه برای متدهای خواندنی (GET, HEAD, OPTIONS)
        if request.method in permissions.SAFE_METHODS:
            return True

        # سایر متدها فقط برای ادمین‌ها
        user = request.user
        return (
            user
            and user.is_authenticated
            and (getattr(user, "user_type", None) == "admin" or user.is_staff or user.is_superuser)
        )