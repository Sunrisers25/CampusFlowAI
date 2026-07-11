import logging
logging.basicConfig(level=logging.INFO)

from app.core.database import SessionLocal
from app.repositories.incident_repo import IncidentRepository
from app.services.incident_service import IncidentService
from app.agent_engine.tool_manager import ToolManager
from app.agent_engine.dispatcher import Dispatcher
from app.agent_engine.workflow_engine import WorkflowEngine
from app.agent_engine.coordinator import Coordinator

def main():
    db = SessionLocal()
    incident_repo = IncidentRepository(db)
    incident_service = IncidentService(incident_repo)
    
    # We don't have seeded incidents, so let's create a dummy one for testing
    dummy_inc = incident_service.create_incident({"incident_type": "Faculty Absence", "room_id": "Room 101"})
    
    tool_manager = ToolManager()
    dispatcher = Dispatcher(tool_manager)
    engine = WorkflowEngine(dispatcher)
    coordinator = Coordinator(incident_service, engine)
    
    print(f"Executing workflow for Incident: {dummy_inc.incident_id}")
    coordinator.handle_incident(dummy_inc.incident_id)

if __name__ == "__main__":
    main()
