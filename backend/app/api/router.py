from fastapi import APIRouter
from app.api.v1 import agents, workflows, knowledge

api_router = APIRouter()

# Register sub-routes
api_router.include_router(agents.router, prefix="/agents", tags=["AI Agents"])
api_router.include_router(workflows.router, prefix="/workflows", tags=["Visual Workflows"])
api_router.include_router(knowledge.router, prefix="/knowledge", tags=["Knowledge Base & RAG"])
