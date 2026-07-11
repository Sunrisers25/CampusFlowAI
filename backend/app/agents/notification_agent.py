import json
from typing import Any
from app.agents.base_agent import BaseAgent
from app.agent_engine.context import Context
from app.services.gemini_service import GeminiService

class NotificationAgent(BaseAgent):
    """
    Generates payloads and notifies stakeholders using AI-enhanced text.
    """
    def initialize(self):
        self.gemini = GeminiService()

    def validate(self, context: Context) -> bool:
        return context.incident is not None

    def execute(self, context: Context) -> Any:
        inc_id = str(context.incident.incident_id)
        
        # Retrieve the best plan from RecoveryAgent
        plan_str = self.memory_manager.retrieve_context(inc_id, "RecoveryAgent").get("best_plan")
        if plan_str:
            best_plan = json.loads(plan_str)
        else:
            best_plan = {"name": "Default Plan"}

        # Ask Gemini for a human-readable notification text
        incident_dict = {"incident_type": context.incident.incident_type}
        ai_message = self.gemini.generate_notification_text(incident_dict, best_plan)

        # Simulate Notification Tool payload generation
        payloads = [
            {"target": "Faculty", "message": f"Action Required: {ai_message}"},
            {"target": "Students", "message": ai_message},
            {"target": "HOD", "message": f"Incident resolved via {best_plan.get('name')}. {ai_message}"},
            {"target": "Administrator", "message": "System applied auto-recovery."}
        ]
        
        for p in payloads:
            try:
                # 1. Create the actual notification record
                new_notif = self.tool_manager.execute_tool(
                    "CreateNotificationTool", 
                    notification_data={
                        "recipient_type": p["target"],
                        "recipient_id": "all" if p["target"] in ["Students", "Faculty"] else "admin",
                        "message": p["message"]
                    }
                )
                # 2. Simulate delivery using the real notification_id
                self.tool_manager.execute_tool("NotificationTool", notification_id=new_notif.notification_id)
            except Exception as e:
                pass

        self.memory_manager.save_context(inc_id, self.name, "notifications_sent", json.dumps(payloads))
        
        return {"notifications_sent": len(payloads), "payloads": payloads}

    def cleanup(self):
        pass
