from typing import Any
from app.agents.base_agent import BaseAgent
from app.agent_engine.context import Context

class ResourceAgent(BaseAgent):
    """
    Finds and ranks available alternative rooms.
    """
    def initialize(self):
        pass

    def validate(self, context: Context) -> bool:
        return context.incident is not None

    def execute(self, context: Context) -> Any:
        incident = context.incident
        
        real_rooms = self.tool_manager.execute_tool("RoomTool")
        
        if real_rooms:
            available_rooms = [
                {"room_id": r.room_id, "building": r.building, "capacity": r.capacity, "rank": i+1}
                for i, r in enumerate(real_rooms)
            ]
        else:
            available_rooms = [
                {"room_id": "room-201", "building": "Main", "capacity": 60, "rank": 1},
                {"room_id": "room-202", "building": "Annex", "capacity": 50, "rank": 2}
            ]
        
        import json
        self.memory_manager.save_context(
            str(incident.incident_id),
            self.name,
            "available_rooms",
            json.dumps(available_rooms)
        )
        
        return {"available_rooms": available_rooms}

    def cleanup(self):
        pass
