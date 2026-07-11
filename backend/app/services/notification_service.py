import logging
from typing import List
from app.models.notification import Notification
from app.repositories.notification_repo import NotificationRepository
from app.core.exceptions import ResourceNotFoundException
from datetime import datetime

logger = logging.getLogger(__name__)

class NotificationService:
    def __init__(self, notification_repo: NotificationRepository):
        self.repo = notification_repo

    def create_notification(self, notification_data: dict) -> Notification:
        """Creates a new pending notification."""
        logger.info(f"Creating notification for recipient: {notification_data.get('recipient_id')}")
        return self.repo.create(notification_data)

    def send_notification(self, notification_id: str) -> Notification:
        """Marks a notification as sent (actual delivery logic would go here)."""
        logger.info(f"Sending notification {notification_id}")
        notification = self.repo.get_by_id(notification_id)
        if not notification:
            raise ResourceNotFoundException(f"Notification {notification_id} not found")
        
        # In a real app, integrate with email/SMS gateways here.
        return self.repo.update(notification, {
            "status": "Sent",
            "sent_at": datetime.utcnow()
        })

    def simulate_delivery(self, notification_id: str) -> bool:
        """Simulates the delivery process for testing purposes."""
        logger.info(f"Simulating delivery for notification {notification_id}")
        try:
            self.send_notification(notification_id)
            return True
        except ResourceNotFoundException:
            return False
