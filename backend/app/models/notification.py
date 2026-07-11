from sqlalchemy import Column, String, DateTime
import uuid
from datetime import datetime

from app.models.base import Base

class Notification(Base):
    __tablename__ = "notifications"

    notification_id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    recipient_type = Column(String)
    recipient_id = Column(String)
    message = Column(String)
    status = Column(String, default="Pending")
    sent_at = Column(DateTime, nullable=True)
