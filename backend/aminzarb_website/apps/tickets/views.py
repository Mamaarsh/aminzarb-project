from rest_framework import viewsets, permissions, status
from rest_framework.response import Response
from rest_framework.decorators import action
from django.contrib.contenttypes.models import ContentType

from .models import Ticket, TicketMessage
from .serializers import TicketSerializer, TicketMessageSerializer
from apps.core.models import SystemActivityLog, ModerationRequest
from apps.core.mixins import AuditMixin, ModerationGuardMixin


class TicketViewSet(AuditMixin, ModerationGuardMixin, viewsets.ModelViewSet):
    """
    مدیریت تیکت‌ها (با سیستم Moderation و Logging):
    - POST /api/dashboard/tickets/ → ساخت تیکت (کاربر)
    - GET /api/dashboard/tickets/ → لیست تیکت‌ها (ادمین)
    - GET /api/dashboard/tickets/my-tickets/ → تیکت‌های من
    - POST /api/dashboard/tickets/{id}/add-message/ → افزودن پیام (چت)
    - POST /api/dashboard/tickets/{id}/close/ → بستن تیکت (ادمین)
    - POST /api/dashboard/tickets/{id}/reopen/ → بازکردن تیکت (ادمین)
    - DELETE /api/dashboard/tickets/{id}/ → حذف (با Moderation)
    """

    queryset = Ticket.objects.filter(is_deleted=False).order_by("-created_at")
    serializer_class = TicketSerializer
    lookup_field = "unique_id"
    lookup_url_kwarg = "unique_id"

    # -----------------------------
    # Permissions
    # -----------------------------
    def get_permissions(self):
        if self.action in ["create", "my_tickets", "add_message", "retrieve"]:
            return [permissions.IsAuthenticated()]
        elif self.action in ["list", "update", "partial_update", "destroy", "close", "reopen"]:
            return [permissions.IsAdminUser()]
        return [permissions.AllowAny()]

    # -----------------------------
    # Create Ticket
    # -----------------------------
    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data, context={"request": request})
        serializer.is_valid(raise_exception=True)
        ticket = serializer.save(user=request.user)
        ticket._action_user = request.user
        ticket.save(update_fields=[])
        SystemActivityLog.log_action(request.user, "Ticket", str(ticket.unique_id), "Create")
        return Response({"message": "تیکت با موفقیت ایجاد شد.", "data": serializer.data},
                        status=status.HTTP_201_CREATED)

    # -----------------------------
    # User's Tickets
    # -----------------------------
    @action(detail=False, methods=["get"], url_path="my-tickets")
    def my_tickets(self, request):
        tickets = Ticket.objects.filter(user=request.user, is_deleted=False).order_by("-created_at")
        serializer = self.get_serializer(tickets, many=True)
        return Response(serializer.data, status=status.HTTP_200_OK)

    # -----------------------------
    # Add Message
    # -----------------------------
    @action(detail=True, methods=["post"], url_path="add-message")
    def add_message(self, request, unique_id=None):
        ticket = self.get_object()

        if ticket.user != request.user and not request.user.is_staff:
            return Response({"detail": "شما اجازه ارسال پیام در این تیکت را ندارید."}, status=status.HTTP_403_FORBIDDEN)

        if ticket.is_closed:
            return Response({"detail": "این تیکت بسته است و امکان ارسال پیام ندارد."}, status=status.HTTP_400_BAD_REQUEST)

        serializer = TicketMessageSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        message = serializer.save(
            sender=request.user,
            ticket=ticket,
            is_support_reply=request.user.is_staff,
        )

        SystemActivityLog.log_action(request.user, "TicketMessage", str(ticket.unique_id), "Add Message")
        return Response({"message": "پیام با موفقیت ارسال شد.", "data": TicketMessageSerializer(message).data},
                        status=status.HTTP_201_CREATED)

    # -----------------------------
    # Close Ticket
    # -----------------------------
    @action(detail=True, methods=["post"], permission_classes=[permissions.IsAdminUser])
    def close(self, request, unique_id=None):
        ticket = self.get_object()
        ticket.is_closed = True
        ticket._action_user = request.user
        ticket.save(update_fields=["is_closed", "updated_at"])
        SystemActivityLog.log_action(request.user, "Ticket", str(ticket.unique_id), "Close Ticket")
        return Response({"message": "تیکت بسته شد."}, status=status.HTTP_200_OK)

    # -----------------------------
    # Reopen Ticket
    # -----------------------------
    @action(detail=True, methods=["post"], permission_classes=[permissions.IsAdminUser])
    def reopen(self, request, unique_id=None):
        ticket = self.get_object()
        ticket.is_closed = False
        ticket._action_user = request.user
        ticket.save(update_fields=["is_closed", "updated_at"])
        SystemActivityLog.log_action(request.user, "Ticket", str(ticket.unique_id), "Reopen Ticket")
        return Response({"message": "تیکت باز شد."}, status=status.HTTP_200_OK)

    # -----------------------------
    # Destroy (Soft Delete + Moderation)
    # -----------------------------
    def destroy(self, request, *args, **kwargs):
        ticket = self.get_object()

        title = getattr(ticket, "title", None) or f"Ticket-{ticket.unique_id}"
        user_name = getattr(ticket.user, "full_name", None) or getattr(ticket.user, "email", None) or "Unknown User"
        display_title = f"{title} by {user_name}"

        if self._user_is_super(request.user):
            ticket._action_user = request.user
            ticket.delete()
            SystemActivityLog.log_action(
                request.user,
                "Ticket",
                str(ticket.unique_id),
                f"Delete Approved ({display_title})",
            )
            return Response(
                {"message": f"تیکت «{display_title}» به‌صورت دائم حذف شد."},
                status=status.HTTP_204_NO_CONTENT,
            )

        ticket._action_user = request.user
        ticket.soft_delete(user=request.user)

        ModerationRequest.objects.create(
            requested_by=request.user,
            content_type=ContentType.objects.get_for_model(Ticket),
            object_id=str(ticket.unique_id),
            action_type="delete",
            payload={"title": display_title},  
        )

        SystemActivityLog.log_action(
            request.user,
            "Ticket",
            str(ticket.unique_id),
            f"Delete Pending Approval ({display_title})",
        )

        return Response(
            {"message": f"درخواست حذف تیکت «{display_title}» برای تأیید سوپرادمین ارسال شد."},
            status=status.HTTP_202_ACCEPTED,
        )