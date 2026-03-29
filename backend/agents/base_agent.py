# Base Agent class to standardize agent behavior
class BaseAgent:
    def __init__(self, name: str):
        self.name = name

    async def execute(self, *args, **kwargs):
        raise NotImplementedError("Each agent must implement its own execute method")
