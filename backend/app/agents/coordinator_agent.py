import uuid
from typing import Any
from app.agents.base_agent import BaseAgent
from app.agent_engine.context import Context
from app.agent_engine.task import Task

from app.services.gemini_service import GeminiService

class CoordinatorAgent(BaseAgent):
    """
    Parses Incident, creates objective, and defines tasks using Gemini.
    """
    def initialize(self):
        self.gemini = GeminiService()

    def validate(self, context: Context) -> bool:
        return context.incident is not None

    def execute(self, context: Context) -> Any:
        incident = context.incident
        
        # Check if we are replanning
        is_replanning = context.current_plan and "Replanning due to" in context.current_plan
        
        if is_replanning:
            tasks = [
                Task(task_id=str(uuid.uuid4()), task_name="Emergency Notification", assigned_agent="NotificationAgent", priority=1),
                Task(task_id=str(uuid.uuid4()), task_name="Fallback Analytics", assigned_agent="AnalyticsAgent", priority=2)
            ]
        else:
            tasks = [
                Task(task_id=str(uuid.uuid4()), task_name="Schedule Analysis", assigned_agent="ScheduleAgent", priority=1),
                Task(task_id=str(uuid.uuid4()), task_name="Faculty Replacement Search", assigned_agent="FacultyAgent", priority=2),
                Task(task_id=str(uuid.uuid4()), task_name="Resource Allocation", assigned_agent="ResourceAgent", priority=3),
                Task(task_id=str(uuid.uuid4()), task_name="Recovery Planning", assigned_agent="RecoveryAgent", priority=4),
                Task(task_id=str(uuid.uuid4()), task_name="Stakeholder Notification", assigned_agent="NotificationAgent", priority=5),
                Task(task_id=str(uuid.uuid4()), task_name="Execution Analytics", assigned_agent="AnalyticsAgent", priority=6)
            ]
        
        # Ask Gemini to EXPLAIN the deterministic workflow
        task_names = [t.task_name for t in tasks]
        ai_explanation = self.gemini.explain_coordinator_workflow(
            {"incident_type": incident.incident_type, "faculty_id": incident.faculty_id, "room_id": incident.room_id},
            task_names
        )
        
        if ai_explanation:
            objective = ai_explanation.get("objective", f"Coordinate recovery for {incident.incident_type}")
            reasoning = ai_explanation.get("reasoning", "AI explanation unavailable.")
            risk_level = ai_explanation.get("risk_level", "Unknown")
            confidence = ai_explanation.get("confidence", 95)
        else:
            objective = f"Coordinate recovery for {incident.incident_type} involving {incident.faculty_id or incident.room_id}"
            reasoning = "AI explanation unavailable. Using deterministic workflow logic."
            risk_level = "Unknown"
            confidence = 95
        
        # Save output to memory
        self.memory_manager.save_context(str(incident.incident_id), self.name, "objective", objective)
        self.memory_manager.save_context(str(incident.incident_id), self.name, "tasks", ",".join(task_names))
        self.memory_manager.save_context(str(incident.incident_id), self.name, "reasoning", reasoning)
        self.memory_manager.save_context(str(incident.incident_id), self.name, "risk_level", str(risk_level))
        self.memory_manager.save_context(str(incident.incident_id), self.name, "confidence", str(confidence))
        
        return {"objective": objective, "tasks": tasks, "reasoning": reasoning}

    def cleanup(self):
        pass
