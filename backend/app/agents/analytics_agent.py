import json
from typing import Any
from app.agents.base_agent import BaseAgent
from app.agent_engine.context import Context
from app.services.gemini_service import GeminiService

class AnalyticsAgent(BaseAgent):
    """
    Calculates basic metrics after recovery completion and generates an AI summary.
    """
    def initialize(self):
        self.gemini = GeminiService()

    def validate(self, context: Context) -> bool:
        return context.incident is not None

    def execute(self, context: Context) -> Any:
        inc_id = str(context.incident.incident_id)
        
        # Stub calculations
        metrics = {
            "recovery_time_seconds": 1.2,
            "faculty_utilization_percent": 85,
            "room_utilization_percent": 90,
            "recovery_success_rate": 99.5
        }
        
        self.memory_manager.save_context(inc_id, self.name, "dashboard_metrics", json.dumps(metrics))
        
        # Get selected plan
        try:
            best_plan = json.loads(self.memory_manager.retrieve_context(inc_id, "RecoveryAgent").get("best_plan", "{}"))
        except Exception:
            best_plan = {}
            
        incident_dict = {
            "incident_type": context.incident.incident_type
        }
        
        summary = self.gemini.generate_incident_summary(incident_dict, best_plan)
        self.memory_manager.save_context(inc_id, self.name, "ai_summary", summary)
        
        metrics["ai_summary"] = summary
        
        return metrics

    def cleanup(self):
        pass
