import time
import json
from fastapi import APIRouter, Depends, HTTPException
from typing import Any, Dict

from app.api.dependencies import get_coordinator, get_memory_manager
from app.agent_engine.coordinator import Coordinator
from app.agent_engine.memory_manager import MemoryManager
from app.api.responses import StandardResponse

router = APIRouter()

@router.post("/{incident_id}/execute", response_model=StandardResponse[Dict[str, Any]])
def execute_workflow(
    incident_id: str,
    coordinator: Coordinator = Depends(get_coordinator),
    memory_manager: MemoryManager = Depends(get_memory_manager)
):
    start_time = time.time()
    
    # Execute the workflow synchronously
    final_state = coordinator.handle_incident(incident_id)
    
    exec_time = time.time() - start_time
    
    # Retrieve execution details from MemoryManager
    try:
        best_plan_raw = memory_manager.retrieve_context(incident_id, "RecoveryAgent").get("best_plan")
        recovery_plan = json.loads(best_plan_raw) if best_plan_raw else None
        
        replanning_raw = memory_manager.retrieve_context(incident_id, "WorkflowEngine").get("replanning_history")
        replanning_history = json.loads(replanning_raw) if replanning_raw else None
        
        if replanning_history:
            previous_plan = replanning_history.get("old_plan", [])
            current_active_plan = replanning_history.get("new_plan", [])
            completed_tasks = [t for t in previous_plan if t not in current_active_plan]
        else:
            previous_plan = []
            tasks = coordinator._create_execution_plan()
            current_active_plan = [t.task_name for t in tasks]
            completed_tasks = current_active_plan
        
    except Exception:
        recovery_plan = None
        completed_tasks = []
        previous_plan = []
        current_active_plan = []

    result = {
        "workflow_status": final_state.value if final_state else "Failed",
        "current_agent": "None (Finished)" if final_state and final_state.value == "Completed" else "Unknown",
        "completed_tasks": completed_tasks,
        "recovery_plans": [recovery_plan] if recovery_plan else [],
        "previous_plan": previous_plan,
        "current_active_plan": current_active_plan,
        "execution_time_seconds": round(exec_time, 4)
    }

    return StandardResponse(data=result)
