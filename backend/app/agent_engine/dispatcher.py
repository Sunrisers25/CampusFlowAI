import logging
from app.agent_engine.context import Context
from app.agent_engine.task import Task
from app.agent_engine.state import TaskStatus
from app.agent_engine.tool_manager import ToolManager
from app.agent_engine.memory_manager import MemoryManager

from app.agents.coordinator_agent import CoordinatorAgent
from app.agents.schedule_agent import ScheduleAgent
from app.agents.faculty_agent import FacultyAgent
from app.agents.resource_agent import ResourceAgent
from app.agents.recovery_agent import RecoveryAgent
from app.agents.notification_agent import NotificationAgent
from app.agents.analytics_agent import AnalyticsAgent

logger = logging.getLogger(__name__)

class Dispatcher:
    """
    Dispatcher receives a task, identifies the correct specialized agent,
    invokes the agent, and collects the response. It does NOT contain business logic.
    """
    def __init__(self, tool_manager: ToolManager, memory_manager: MemoryManager):
        self.tool_manager = tool_manager
        self.memory_manager = memory_manager
        self.agents = {
            "CoordinatorAgent": CoordinatorAgent("CoordinatorAgent", tool_manager, memory_manager),
            "ScheduleAgent": ScheduleAgent("ScheduleAgent", tool_manager, memory_manager),
            "FacultyAgent": FacultyAgent("FacultyAgent", tool_manager, memory_manager),
            "ResourceAgent": ResourceAgent("ResourceAgent", tool_manager, memory_manager),
            "RecoveryAgent": RecoveryAgent("RecoveryAgent", tool_manager, memory_manager),
            "NotificationAgent": NotificationAgent("NotificationAgent", tool_manager, memory_manager),
            "AnalyticsAgent": AnalyticsAgent("AnalyticsAgent", tool_manager, memory_manager)
        }

    def dispatch(self, task: Task, context: Context) -> TaskStatus:
        """
        Identifies and invokes the correct agent. Returns the execution status.
        """
        logger.info(f"Dispatcher: Dispatching task '{task.task_name}' to agent '{task.assigned_agent}'")
        
        agent = self.agents.get(task.assigned_agent)
        if not agent:
            logger.error(f"Dispatcher: Agent '{task.assigned_agent}' not found.")
            task.status = TaskStatus.FAILED
            task.result = f"Agent '{task.assigned_agent}' not registered."
            return TaskStatus.FAILED

        try:
            result = agent.invoke(context)
            logger.info(f"Dispatcher: Agent '{task.assigned_agent}' completed task successfully.")
            task.status = TaskStatus.COMPLETED
            task.result = result
            return TaskStatus.COMPLETED
        except Exception as e:
            logger.error(f"Dispatcher: Agent execution failed: {str(e)}")
            task.status = TaskStatus.FAILED
            task.result = str(e)
            return TaskStatus.FAILED
