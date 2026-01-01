from rest_framework import serializers
from .models import Ticket, TicketMessage

class TicketMessageSerializer(serializers.ModelSerializer):
    sender_name = serializers.CharField(source="sender.full_name", read_only=True)
    sender_email = serializers.CharField(source="sender.email", read_only=True)

    class Meta:
        model = TicketMessage
        fields = ["id", "sender", "sender_name", "sender_email", "message", "created_at", "is_support_reply"]
        read_only_fields = ["id", "created_at", "sender_name", "sender_email", "sender"]


class TicketSerializer(serializers.ModelSerializer):
    user_name = serializers.CharField(source="user.full_name", read_only=True)
    user_email = serializers.CharField(source="user.email", read_only=True)
    messages = TicketMessageSerializer(many=True, read_only=True)

    class Meta:
        model = Ticket
        fields = [
            "unique_id",
            "user",
            "user_name",
            "user_email",
            "department",
            "service",
            "priority",
            "title",
            "message",
            "messages",
            "is_closed",
            "created_at",
            "updated_at",
        ]
        read_only_fields = ["unique_id", "created_at", "updated_at", "user_name", "user_email"]

    def create(self, validated_data):
        request = self.context.get("request")
        validated_data["user"] = request.user
        return super().create(validated_data)