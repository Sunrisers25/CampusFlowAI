from dataclasses import dataclass
from typing import List, Any
from datetime import datetime
from app.agent_engine.state import WorkflowState
from app.agent_engine.task import Task
from app.models.incident import Incident

@dataclass
class Context:
    incident: Incident
    current_task: Task
    workflow_state: WorkflowState
    shared_memory: dict
    execution_history: List[Task]
    current_plan: str
    timestamp: datetime
