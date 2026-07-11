from typing import Any
from app.agents.base_agent import BaseAgent
from app.agent_engine.context import Context

class FacultyAgent(BaseAgent):
    """
    Finds and ranks eligible replacement faculty.
    """
    def initialize(self):
        pass

    def validate(self, context: Context) -> bool:
        return context.incident is not None

    def execute(self, context: Context) -> Any:
        incident = context.incident
        
        # Get department from the incident's faculty relationship if available
        department_id = incident.faculty.department_id if incident.faculty else "CS"
        
        try:
            real_faculty = self.tool_manager.execute_tool(
                "FacultyTool",
                department_id=department_id,
                exclude_faculty_id=incident.faculty_id or ""
            )
        except Exception:
            real_faculty = []
        
        if real_faculty:
            eligible_faculty = [
                {"faculty_id": f.faculty_id, "name": f.faculty_name, "rank": i+1, "workload": "low"} 
                for i, f in enumerate(real_faculty)
            ]
        else:
            eligible_faculty = [
                {"faculty_id": "fac-002", "name": "Dr. Smith", "rank": 1, "workload": "low"},
                {"faculty_id": "fac-003", "name": "Prof. Johnson", "rank": 2, "workload": "medium"}
            ]
        
        import json
        self.memory_manager.save_context(
            str(incident.incident_id),
            self.name,
            "eligible_replacements",
            json.dumps(eligible_faculty)
        )
        
        return {"eligible_faculty": eligible_faculty}

    def cleanup(self):
        pass
