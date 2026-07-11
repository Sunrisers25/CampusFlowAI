import pytest
import logging
from datetime import datetime

from app.core.database import SessionLocal
from app.repositories.incident_repo import IncidentRepository
from app.repositories.agent_memory_repo import AgentMemoryRepository

from app.services.incident_service import IncidentService
from app.services.memory_service import MemoryService

from app.agent_engine.tool_manager import ToolManager
from app.agent_engine.memory_manager import MemoryManager
from app.agent_engine.context import Context
from app.agent_engine.state import WorkflowState

from app.agents import (
    CoordinatorAgent,
    ScheduleAgent,
    FacultyAgent,
    ResourceAgent,
    RecoveryAgent,
    NotificationAgent,
    AnalyticsAgent
)

logging.basicConfig(level=logging.INFO)

from app.repositories.timetable_repo import TimetableRepository
from app.repositories.faculty_repo import FacultyRepository
from app.repositories.room_repo import RoomRepository
from app.repositories.notification_repo import NotificationRepository
from app.repositories.recovery_plan_repo import RecoveryPlanRepository

from app.services.timetable_service import TimetableService
from app.services.faculty_service import FacultyService
from app.services.room_service import RoomService
from app.services.notification_service import NotificationService
from app.services.recovery_plan_service import RecoveryPlanService

def test_full_agent_workflow():
    db = SessionLocal()
    
    # Repositories & Services
    incident_repo = IncidentRepository(db)
    memory_repo = AgentMemoryRepository(db)
    incident_service = IncidentService(incident_repo)
    memory_service = MemoryService(memory_repo)
    
    timetable_service = TimetableService(TimetableRepository(db))
    faculty_service = FacultyService(FacultyRepository(db))
    room_service = RoomService(RoomRepository(db))
    notification_service = NotificationService(NotificationRepository(db))
    recovery_plan_service = RecoveryPlanService(RecoveryPlanRepository(db))
    
    # Engine Managers
    tool_manager = ToolManager()
    tool_manager.register_tool("TimetableTool", timetable_service.get_conflicts, "Find schedule conflicts")
    tool_manager.register_tool("FacultyTool", faculty_service.get_eligible_replacements, "Find eligible replacement faculty")
    tool_manager.register_tool("RoomTool", room_service.get_available_rooms, "Get available rooms")
    tool_manager.register_tool("CreateNotificationTool", notification_service.create_notification, "Create a pending notification record")
    tool_manager.register_tool("NotificationTool", notification_service.simulate_delivery, "Send notifications to stakeholders")
    tool_manager.register_tool("RecoveryPlanTool", recovery_plan_service.create_plan, "Persist a generated recovery plan")

    memory_manager = MemoryManager(memory_service)
    
    # Create Dummy Incident
    incident = incident_service.create_incident({
        "incident_type": "Exam Collision",
        "room_id": "Lab 1",
        "faculty_id": "fac-001"
    })
    
    # Initialize Context
    context = Context(
        incident=incident,
        current_task=None,
        workflow_state=WorkflowState.RUNNING,
        shared_memory={},
        execution_history=[],
        current_plan="N/A",
        timestamp=datetime.utcnow()
    )
    
    # Agents to test sequentially
    agents = [
        CoordinatorAgent(name="CoordinatorAgent", tool_manager=tool_manager, memory_manager=memory_manager),
        ScheduleAgent(name="ScheduleAgent", tool_manager=tool_manager, memory_manager=memory_manager),
        FacultyAgent(name="FacultyAgent", tool_manager=tool_manager, memory_manager=memory_manager),
        ResourceAgent(name="ResourceAgent", tool_manager=tool_manager, memory_manager=memory_manager),
        RecoveryAgent(name="RecoveryAgent", tool_manager=tool_manager, memory_manager=memory_manager),
        NotificationAgent(name="NotificationAgent", tool_manager=tool_manager, memory_manager=memory_manager),
        AnalyticsAgent(name="AnalyticsAgent", tool_manager=tool_manager, memory_manager=memory_manager)
    ]
    
    # Execute Flow
    for agent in agents:
        result = agent.invoke(context)
        assert result is not None, f"{agent.name} returned None!"
        
    # Verify memory passing worked for RecoveryAgent finding the best plan
    all_mem = memory_manager.retrieve_context(str(incident.incident_id), "RecoveryAgent")
    print("ALL RECOVERY AGENT MEMORY:", all_mem)
    
    plan_str = all_mem.get("best_plan")
    assert plan_str is not None, "RecoveryAgent did not save the best plan to memory."
    assert "Plan A" in plan_str, "Best plan was not correctly deterministic."
