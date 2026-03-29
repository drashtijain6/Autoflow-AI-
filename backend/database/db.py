import os
from motor.motor_asyncio import AsyncIOMotorClient
from dotenv import load_dotenv

load_dotenv()

# MongoDB URI (MongoDB Compass usually connects to localhost:27017 by default)
MONGO_URI = os.getenv("MONGO_URI", "mongodb://localhost:27017")
client = AsyncIOMotorClient(MONGO_URI)

# Database instance
db = client.autoflow_db

async def get_db():
    return db
