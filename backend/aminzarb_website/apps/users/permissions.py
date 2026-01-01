from rest_framework import permissions


class IsAdminOrSelf(permissions.BasePermission):
    """
    Admins (super_admin) have full access.
    Others can only view/edit their own profile.
    """

    def has_object_permission(self, request, view, obj):
        if not request.user.is_authenticated:
            return False

        if request.user.user_type == "super_admin" or request.user.is_staff or request.user.is_superuser:
            return True

        return obj == request.user

    def has_permission(self, request, view):
        if view.action in ["register", "login", "verify_email"]:
            return True
        return request.user and request.user.is_authenticated