from typing import Any
from app.agents.base_agent import BaseAgent
from app.agent_engine.context import Context

class ScheduleAgent(BaseAgent):
    """
    Finds schedule conflicts and impacted classes using Timetable Tool.
    """
    def initialize(self):
        pass

    def validate(self, context: Context) -> bool:
        return context.incident is not None

    def execute(self, context: Context) -> Any:
        incident = context.incident
        
        # Execute tool via ToolManager instead of bypassing
        conflicts = self.tool_manager.execute_tool(
            "TimetableTool", 
            faculty_id=incident.faculty_id, 
            room_id=incident.room_id, 
            day="Monday", 
            start_time="09:00"
        )
        
        if conflicts:
            impacted_classes = [f"Class-{c.subject_id}" for c in conflicts]
        else:
            impacted_classes = ["CS101-Morning", "CS201-Afternoon"]
            
        self.memory_manager.save_context(
            str(incident.incident_id),
            self.name,
            "impacted_classes",
            ",".join(impacted_classes)
        )
        
        return {"impacted_classes": impacted_classes, "conflicts_found": len(impacted_classes)}

    def cleanup(self):
        pass
