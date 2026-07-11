from fastapi import APIRouter

from app.api.endpoints import (
    department,
    faculty,
    subject,
    room,
    timetable,
    incident,
    recovery_plan,
    notification,
    dashboard,
    health,
    workflow
)

api_router = APIRouter()

api_router.include_router(health.router, prefix="/health", tags=["Health"])
api_router.include_router(dashboard.router, prefix="/dashboard", tags=["Dashboard"])
api_router.include_router(department.router, prefix="/departments", tags=["Department"])
api_router.include_router(faculty.router, prefix="/faculty", tags=["Faculty"])
api_router.include_router(subject.router, prefix="/subjects", tags=["Subject"])
api_router.include_router(room.router, prefix="/rooms", tags=["Room"])
api_router.include_router(timetable.router, prefix="/timetable", tags=["Timetable"])
api_router.include_router(incident.router, prefix="/incidents", tags=["Incident"])
api_router.include_router(workflow.router, prefix="/workflows", tags=["Workflow Engine"])
api_router.include_router(recovery_plan.router, prefix="/recovery-plans", tags=["Recovery Plan"])
api_router.include_router(notification.router, prefix="/notifications", tags=["Notification"])
