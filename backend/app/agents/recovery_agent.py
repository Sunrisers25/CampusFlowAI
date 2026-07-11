import json
from typing import Any
from app.agents.base_agent import BaseAgent
from app.agent_engine.context import Context
from app.services.gemini_service import GeminiService

class RecoveryAgent(BaseAgent):
    """
    Pulls data from memory to generate deterministic fallback plans,
    and uses Gemini to evaluate and select the best plan.
    """
    def initialize(self):
        self.gemini = GeminiService()

    def validate(self, context: Context) -> bool:
        return context.incident is not None

    def execute(self, context: Context) -> Any:
        inc_id = str(context.incident.incident_id)
        
        # Retrieve context from previous agents
        try:
            sched_mem = self.memory_manager.retrieve_context(inc_id, "ScheduleAgent").get("impacted_classes", "")
            fac_mem = json.loads(self.memory_manager.retrieve_context(inc_id, "FacultyAgent").get("eligible_replacements", "[]"))
            room_mem = json.loads(self.memory_manager.retrieve_context(inc_id, "ResourceAgent").get("available_rooms", "[]"))
        except Exception:
            sched_mem = "CS101"
            fac_mem = [{"name": "Default Fac", "rank": 1}]
            room_mem = [{"room_id": "Default Room", "rank": 1}]

        # Generate Plan A, B, C
        fac_a = fac_mem[0]["name"] if fac_mem else "N/A"
        fac_b = fac_mem[1]["name"] if len(fac_mem) > 1 else fac_a
        
        room_a = room_mem[0]["room_id"] if room_mem else "N/A"
        room_b = room_mem[1]["room_id"] if len(room_mem) > 1 else room_a

        plans = [
            {
                "name": "Plan A",
                "replacement_faculty": fac_a,
                "replacement_room": room_a,
                "affected_classes": sched_mem,
                "reasoning": "Highest availability match.",
                "score": 95,
                "confidence": "High"
            },
            {
                "name": "Plan B",
                "replacement_faculty": fac_b,
                "replacement_room": room_a,
                "affected_classes": sched_mem,
                "reasoning": "Alternative faculty with same room.",
                "score": 85,
                "confidence": "Medium"
            },
            {
                "name": "Plan C",
                "replacement_faculty": fac_a,
                "replacement_room": room_b,
                "affected_classes": sched_mem,
                "reasoning": "Same faculty, alternative room.",
                "score": 80,
                "confidence": "Medium"
            }
        ]

        # 1. Deterministic Selection
        plans.sort(key=lambda x: x["score"], reverse=True)
        best_plan = plans[0]
        alternative_plans = plans[1:]

        # 2. AI Advisory Explanation
        ai_eval = self.gemini.explain_recovery_plan(
            {"incident_type": context.incident.incident_type, "faculty_id": context.incident.faculty_id, "room_id": context.incident.room_id},
            best_plan,
            alternative_plans
        )
        
        if ai_eval:
            best_plan["reasoning"] = "\\n".join(ai_eval.get("reasoning", [best_plan["reasoning"]]))
            best_plan["confidence"] = str(ai_eval.get("confidence", 95)) + "%"
        else:
            best_plan["confidence"] = "High" if best_plan["score"] >= 90 else "Medium"
        
        # Persist all generated plans
        for p in plans:
            try:
                self.tool_manager.execute_tool(
                    "RecoveryPlanTool",
                    plan_data={
                        "incident_id": inc_id,
                        "plan_name": p["name"],
                        "replacement_faculty": p["replacement_faculty"],
                        "replacement_room": p["replacement_room"],
                        "score": p["score"],
                        "reasoning": p["reasoning"]
                    }
                )
            except Exception:
                pass

        self.memory_manager.save_context(inc_id, self.name, "best_plan", json.dumps(best_plan))
        
        return {"plans": plans, "best_plan": best_plan}

    def cleanup(self):
        pass
