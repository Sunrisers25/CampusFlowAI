import logging
from typing import List
from datetime import datetime
import uuid

from app.agent_engine.state import WorkflowState
from app.agent_engine.task import Task
from app.agent_engine.context import Context
from app.agent_engine.workflow_engine import WorkflowEngine
from app.models.incident import Incident
from app.services.incident_service import IncidentService

logger = logging.getLogger(__name__)

class Coordinator:
    """
    Receives an incident ID, formulates the objective, breaks it into ordered tasks,
    creates the workflow, and sends it to the Workflow Engine.
    Never directly executes agents or accesses repositories.
    """
    def __init__(self, incident_service: IncidentService, workflow_engine: WorkflowEngine):
        self.incident_service = incident_service
        self.workflow_engine = workflow_engine

    def handle_incident(self, incident_id: str) -> WorkflowState:
        """Entry point for the agent orchestration framework."""
        logger.info(f"Coordinator: Received incident {incident_id}")
        
        # 1. Fetch incident via service without breaching repository layer
        active_incidents = self.incident_service.get_active_incidents()
        incident = next((inc for inc in active_incidents if str(inc.incident_id) == str(incident_id)), None)
        
        if not incident:
            logger.error(f"Coordinator: Active incident {incident_id} not found.")
            return WorkflowState.FAILED

        # 2. Formulate Objective (Stub logic for Phase 5)
        objective = f"Resolve {incident.incident_type} for room {incident.room_id}"
        logger.info(f"Coordinator: Formulated objective: '{objective}'")

        # 3. Create Ordered Tasks (Stub logic for Phase 5)
        tasks = self._create_execution_plan()
        logger.info(f"Coordinator: Broken objective into {len(tasks)} ordered tasks.")

        # 4. Initialize Context
        context = Context(
            incident=incident,
            current_task=tasks[0] if tasks else None,
            workflow_state=WorkflowState.PENDING,
            shared_memory={},
            execution_history=[],
            current_plan=objective,
            timestamp=datetime.utcnow()
        )

        # 5. Load and Execute Workflow
        self.workflow_engine.load_workflow(
            tasks, 
            context, 
            replan_handler=self._create_fallback_execution_plan
        )
        final_state = self.workflow_engine.run()
        
        logger.info(f"Coordinator: Workflow finished with state: {final_state.value}")
        return final_state

    def _create_execution_plan(self) -> List[Task]:
        """Creates an ordered list of tasks mapping to specialized agents."""
        return [
            Task(
                task_id=str(uuid.uuid4()),
                task_name="Schedule Analysis",
                assigned_agent="ScheduleAgent",
                priority=1
            ),
            Task(
                task_id=str(uuid.uuid4()),
                task_name="Faculty Replacement Search",
                assigned_agent="FacultyAgent",
                priority=2
            ),
            Task(
                task_id=str(uuid.uuid4()),
                task_name="Resource Allocation",
                assigned_agent="ResourceAgent",
                priority=3
            ),
            Task(
                task_id=str(uuid.uuid4()),
                task_name="Recovery Planning",
                assigned_agent="RecoveryAgent",
                priority=4
            ),
            Task(
                task_id=str(uuid.uuid4()),
                task_name="Stakeholder Notification",
                assigned_agent="NotificationAgent",
                priority=5
            ),
            Task(
                task_id=str(uuid.uuid4()),
                task_name="Execution Analytics",
                assigned_agent="AnalyticsAgent",
                priority=6
            )
        ]

    def _create_fallback_execution_plan(self) -> List[Task]:
        """Creates an ordered list of tasks for the replanned execution."""
        return [
            Task(
                task_id=str(uuid.uuid4()),
                task_name="Emergency Notification",
                assigned_agent="NotificationAgent",
                priority=1
            ),
            Task(
                task_id=str(uuid.uuid4()),
                task_name="Fallback Analytics",
                assigned_agent="AnalyticsAgent",
                priority=2
            )
        ]
