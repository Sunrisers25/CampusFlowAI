import logging
from typing import Callable, Dict, Any, List
from app.core.exceptions import ResourceNotFoundException

logger = logging.getLogger(__name__)

class ToolManager:
    """
    Provides controlled access to tools. Tools wrap existing service calls.
    Future tools are pluggable.
    """
    def __init__(self):
        self._tools: Dict[str, Callable] = {}

    def register_tool(self, name: str, func: Callable, description: str) -> None:
        """Registers a new tool into the runtime."""
        logger.info(f"ToolManager: Registering tool '{name}'")
        self._tools[name] = func
        # In a complete implementation, description can be stored for LLM context exposure.

    def list_tools(self) -> List[str]:
        """Returns the names of all registered tools."""
        return list(self._tools.keys())

    def execute_tool(self, name: str, **kwargs) -> Any:
        """Executes a registered tool securely."""
        logger.info(f"ToolManager: Executing tool '{name}' with args {kwargs}")
        if name not in self._tools:
            raise ResourceNotFoundException(f"Tool '{name}' not found.")
        
        func = self._tools[name]
        try:
            return func(**kwargs)
        except Exception as e:
            logger.error(f"ToolManager: Error executing tool '{name}': {str(e)}")
            raise e
