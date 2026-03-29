from .base_agent import BaseAgent
import os
from dotenv import load_dotenv
load_dotenv(override=True)
from openai import OpenAI

class AnalyzerAgent(BaseAgent):
    def __init__(self):
        super().__init__("Analyzer Agent")
        self.api_key = os.getenv("OPENAI_API_KEY", "").strip()
        self.base_url = os.getenv("OPENAI_BASE_URL", "https://openrouter.ai/api/v1").strip()
        self.model = os.getenv("OPENAI_MODEL", "openai/gpt-4o-mini").strip()
        self.client = None

        if self.api_key:
            self.client = OpenAI(api_key=self.api_key, base_url=self.base_url)
        else:
            print("WARNING: OPENAI_API_KEY not set in .env file")

    async def execute(self, failed_step):
        print(f"[{self.name}] Analyzing failure for step: {failed_step.name}")
        if not self.client:
            return "Error: OPENAI_API_KEY not configured. Please add a valid key to .env"
            
        try:
            prompt = (
                f"Analyze this delayed workflow step: {failed_step.name}. "
                f"Give a 1-sentence probable reason for the delay."
            )
            response = self.client.chat.completions.create(
                model=self.model,
                messages=[
                    {"role": "system", "content": "You are a concise workflow operations analyst."},
                    {"role": "user", "content": prompt},
                ],
                temperature=0.2,
            )
            content = (response.choices[0].message.content or "").strip()
            return content or "Likely delay due to pending approval or assignee bottleneck."
        except Exception as e:
            error_msg = str(e).lower()
            if "quota" in error_msg or "429" in error_msg or "rate limit" in error_msg:
                return "Error: API quota/rate limit exceeded. Please check your provider usage."
            if "401" in error_msg or "unauthorized" in error_msg or "invalid api key" in error_msg:
                return "Error: Invalid API key or unauthorized request for configured provider."
            return f"Error connecting to LLM provider: {str(e)}"
