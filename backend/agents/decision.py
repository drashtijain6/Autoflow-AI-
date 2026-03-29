from .base_agent import BaseAgent
import os
from dotenv import load_dotenv
load_dotenv(override=True)
from openai import OpenAI

class DecisionAgent(BaseAgent):
    def __init__(self):
        super().__init__("Decision Agent")
        self.api_key = os.getenv("OPENAI_API_KEY", "").strip()
        self.base_url = os.getenv("OPENAI_BASE_URL", "https://openrouter.ai/api/v1").strip()
        self.model = os.getenv("OPENAI_MODEL", "openai/gpt-4o-mini").strip()
        self.client = None

        if self.api_key:
            self.client = OpenAI(api_key=self.api_key, base_url=self.base_url)
        else:
            print("WARNING: OPENAI_API_KEY not set in .env file")

    async def execute(self, reason: str):
        print(f"[{self.name}] Deciding action for reason: {reason}")
        if not self.client:
            return {
                "action": "alert",
                "confidence": 0.0,
                "details": "Error: OPENAI_API_KEY not configured. Please add a valid key to .env",
            }

        try:
            prompt = (
                f"A workflow step failed because: '{reason}'. "
                "Decide the next action (remind, escalate, or reassign). "
                "Reply with just one word: remind, escalate, or reassign."
            )
            response = self.client.chat.completions.create(
                model=self.model,
                messages=[
                    {"role": "system", "content": "Respond with one word only: remind, escalate, or reassign."},
                    {"role": "user", "content": prompt},
                ],
                temperature=0.0,
            )
            action = (response.choices[0].message.content or "").strip().lower()
            if action not in ["remind", "escalate", "reassign"]:
                action = "escalate"
            return {
                "action": action,
                "confidence": 0.90,
                "details": f"LLM decided to {action} based on: {reason}",
            }
        except Exception as e:
            error_msg = str(e).lower()
            if "quota" in error_msg or "429" in error_msg or "rate limit" in error_msg:
                return {"action": "escalate", "confidence": 0.5, "details": "Error: API quota/rate limit exceeded."}
            if "401" in error_msg or "unauthorized" in error_msg or "invalid api key" in error_msg:
                return {"action": "alert", "confidence": 0.0, "details": "Error: Invalid API key or unauthorized request."}
            return {"action": "alert", "confidence": 0.0, "details": f"Error connecting to LLM provider: {str(e)}"}
