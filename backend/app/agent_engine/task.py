from dataclasses import dataclass, field
from typing import List, Optional, Any
from app.agent_engine.state import TaskStatus

@dataclass
class Task:
    task_id: str
    task_name: str
    assigned_agent: str
    status: TaskStatus = TaskStatus.PENDING
    priority: int = 1
    dependencies: List[str] = field(default_factory=list)
    result: Optional[Any] = None
    execution_time: float = 0.0
    retry_count: int = 0
