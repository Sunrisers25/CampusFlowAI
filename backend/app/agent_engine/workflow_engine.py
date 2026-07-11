import logging
import time
from typing import List, Dict
from app.agent_engine.state import WorkflowState, TaskStatus
from app.agent_engine.task import Task
from app.agent_engine.context import Context
from app.agent_engine.dispatcher import Dispatcher
from app.agent_engine.memory_manager import MemoryManager

logger = logging.getLogger(__name__)

class WorkflowEngine:
    """
    Maintains workflow state, tracks task execution, determines next task.
    Supports retries, replanning, cancellation, pause/resume.
    """
    def __init__(self, dispatcher: Dispatcher, memory_manager: MemoryManager):
        self.dispatcher = dispatcher
        self.memory_manager = memory_manager
        self.state: WorkflowState = WorkflowState.PENDING
        self.tasks: List[Task] = []
        self.context: Context = None
        self.max_retries = 3

    def load_workflow(self, tasks: List[Task], context: Context, replan_handler=None):
        self.tasks = tasks
        self.context = context
        self.replan_handler = replan_handler
        self.state = WorkflowState.PENDING
        logger.info(f"WorkflowEngine: Loaded workflow with {len(tasks)} tasks.")

    def run(self) -> WorkflowState:
        """Executes tasks in deterministic order."""
        if self.state in [WorkflowState.COMPLETED, WorkflowState.CANCELLED]:
            logger.warning("WorkflowEngine: Cannot run completed or cancelled workflow.")
            return self.state

        self.state = WorkflowState.RUNNING
        logger.info("WorkflowEngine: Workflow started.")

        while True:
            if self.state == WorkflowState.CANCELLED:
                logger.info("WorkflowEngine: Workflow was cancelled.")
                break

            # Find next uncompleted task
            current_task = next((t for t in self.tasks if t.status != TaskStatus.COMPLETED), None)
            
            if not current_task:
                break

            success = self._execute_task_with_retries(current_task)
            if not success:
                self.state = WorkflowState.FAILED
                logger.error(f"WorkflowEngine: Workflow failed at task '{current_task.task_id}'. Triggering Replanning.")
                self.replan(current_task)
                if self.state != WorkflowState.RUNNING:
                    return self.state

        if self.state == WorkflowState.RUNNING:
            self.state = WorkflowState.COMPLETED
            logger.info("WorkflowEngine: Workflow completed successfully.")

        return self.state

    def _execute_task_with_retries(self, task: Task) -> bool:
        task.status = TaskStatus.RUNNING
        self.context.current_task = task
        start_time = time.time()

        while task.retry_count <= self.max_retries:
            logger.info(f"WorkflowEngine: Executing task '{task.task_name}' (Attempt {task.retry_count + 1})")
            
            # Delegate to dispatcher
            status = self.dispatcher.dispatch(task, self.context)
            
            task.execution_time += (time.time() - start_time)

            if status == TaskStatus.COMPLETED:
                self.context.execution_history.append(task)
                return True
            
            logger.warning(f"WorkflowEngine: Task '{task.task_name}' failed.")
            task.retry_count += 1
            
        return False

    def replan(self, failed_task: Task):
        """Triggers the replanning phase dynamically."""
        logger.info("WorkflowEngine: Entering Replanning phase.")
        # DO NOT overwrite FAILED state with REPLANNING
        
        reason = f"Task '{failed_task.task_name}' failed after {self.max_retries} retries."
        logger.info(f"WorkflowEngine: Replanning Reason: {reason}")
        
        # Preserve completed tasks
        old_plan = [t.task_name for t in self.tasks]
        completed_tasks = [t for t in self.tasks if t.status == TaskStatus.COMPLETED]
        
        # Request new plan from Coordinator via callback
        new_tasks = self.replan_handler() if hasattr(self, 'replan_handler') and self.replan_handler else []
        new_plan = [t.task_name for t in new_tasks]
        
        import datetime
        import json
        
        replanning_data = {
            "old_plan": old_plan,
            "new_plan": new_plan,
            "reason": reason,
            "timestamp": datetime.datetime.utcnow().isoformat()
        }
        
        self.memory_manager.save_context(
            str(self.context.incident.incident_id),
            "WorkflowEngine",
            "replanning_history",
            json.dumps(replanning_data)
        )
        
        self.tasks = completed_tasks + new_tasks
        
        if not new_tasks:
            logger.error("WorkflowEngine: Replanning produced no new tasks. Failing workflow.")
            self.state = WorkflowState.FAILED
        else:
            self.state = WorkflowState.RUNNING
            logger.info("WorkflowEngine: Resuming execution with replanned tasks.")

    def cancel(self):
        """Cancels the workflow execution."""
        self.state = WorkflowState.CANCELLED
        logger.info("WorkflowEngine: Workflow cancelled.")

    def pause(self):
        """Pauses the workflow."""
        if self.state == WorkflowState.RUNNING:
            self.state = WorkflowState.WAITING
            logger.info("WorkflowEngine: Workflow paused (Waiting).")

    def resume(self):
        """Resumes a paused workflow."""
        if self.state == WorkflowState.WAITING:
            logger.info("WorkflowEngine: Resuming workflow.")
            self.run()
