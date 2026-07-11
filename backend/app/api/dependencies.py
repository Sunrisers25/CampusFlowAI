from fastapi import Depends
from sqlalchemy.orm import Session
from app.core.session import get_db

from app.repositories.department_repo import DepartmentRepository
from app.repositories.faculty_repo import FacultyRepository
from app.repositories.subject_repo import SubjectRepository
from app.repositories.room_repo import RoomRepository
from app.repositories.timetable_repo import TimetableRepository
from app.repositories.incident_repo import IncidentRepository
from app.repositories.recovery_plan_repo import RecoveryPlanRepository
from app.repositories.agent_memory_repo import AgentMemoryRepository
from app.repositories.notification_repo import NotificationRepository

from app.services.department_service import DepartmentService
from app.services.faculty_service import FacultyService
from app.services.subject_service import SubjectService
from app.services.room_service import RoomService
from app.services.timetable_service import TimetableService
from app.services.incident_service import IncidentService
from app.services.recovery_plan_service import RecoveryPlanService
from app.services.memory_service import MemoryService
from app.services.notification_service import NotificationService

def get_department_service(db: Session = Depends(get_db)) -> DepartmentService:
    repo = DepartmentRepository(db)
    return DepartmentService(repo)

def get_faculty_service(db: Session = Depends(get_db)) -> FacultyService:
    repo = FacultyRepository(db)
    return FacultyService(repo)

def get_subject_service(db: Session = Depends(get_db)) -> SubjectService:
    repo = SubjectRepository(db)
    return SubjectService(repo)

def get_room_service(db: Session = Depends(get_db)) -> RoomService:
    repo = RoomRepository(db)
    return RoomService(repo)

def get_timetable_service(db: Session = Depends(get_db)) -> TimetableService:
    repo = TimetableRepository(db)
    return TimetableService(repo)

def get_incident_service(db: Session = Depends(get_db)) -> IncidentService:
    repo = IncidentRepository(db)
    return IncidentService(repo)

def get_recovery_plan_service(db: Session = Depends(get_db)) -> RecoveryPlanService:
    repo = RecoveryPlanRepository(db)
    return RecoveryPlanService(repo)

def get_memory_service(db: Session = Depends(get_db)) -> MemoryService:
    repo = AgentMemoryRepository(db)
    return MemoryService(repo)

def get_notification_service(db: Session = Depends(get_db)) -> NotificationService:
    repo = NotificationRepository(db)
    return NotificationService(repo)

# --- Agent Engine Dependencies ---
from app.agent_engine.tool_manager import ToolManager
from app.agent_engine.memory_manager import MemoryManager
from app.agent_engine.dispatcher import Dispatcher
from app.agent_engine.workflow_engine import WorkflowEngine
from app.agent_engine.coordinator import Coordinator

def get_tool_manager(
    timetable_service: TimetableService = Depends(get_timetable_service),
    faculty_service: FacultyService = Depends(get_faculty_service),
    room_service: RoomService = Depends(get_room_service),
    notification_service: NotificationService = Depends(get_notification_service),
    recovery_plan_service: RecoveryPlanService = Depends(get_recovery_plan_service)
) -> ToolManager:
    tm = ToolManager()
    tm.register_tool("TimetableTool", timetable_service.get_conflicts, "Find schedule conflicts")
    tm.register_tool("FacultyTool", faculty_service.get_eligible_replacements, "Find eligible replacement faculty")
    tm.register_tool("RoomTool", room_service.get_available_rooms, "Get available rooms")
    tm.register_tool("CreateNotificationTool", notification_service.create_notification, "Create a pending notification record")
    tm.register_tool("NotificationTool", notification_service.simulate_delivery, "Send notifications to stakeholders")
    tm.register_tool("RecoveryPlanTool", recovery_plan_service.create_plan, "Persist a generated recovery plan")
    return tm

def get_memory_manager(memory_service: MemoryService = Depends(get_memory_service)) -> MemoryManager:
    return MemoryManager(memory_service)

def get_dispatcher(
    tool_manager: ToolManager = Depends(get_tool_manager),
    memory_manager: MemoryManager = Depends(get_memory_manager)
) -> Dispatcher:
    return Dispatcher(tool_manager, memory_manager)

def get_workflow_engine(
    dispatcher: Dispatcher = Depends(get_dispatcher),
    memory_manager: MemoryManager = Depends(get_memory_manager)
) -> WorkflowEngine:
    return WorkflowEngine(dispatcher, memory_manager)

def get_coordinator(
    incident_service: IncidentService = Depends(get_incident_service),
    workflow_engine: WorkflowEngine = Depends(get_workflow_engine)
) -> Coordinator:
    return Coordinator(incident_service, workflow_engine)
