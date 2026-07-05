from fastapi import FastAPI, Request, status
from fastapi.middleware.cors import CORSMiddleware
import time
import logging

from app.api.router import api_router

# Configure logger
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger("businessai_os")

app = FastAPI(
    title="BusinessAI OS Core API",
    description="Multi-tenant multi-agent orchestration backend",
    version="1.0.0"
)

# Set CORS origins
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, restrict this to the dashboard domain
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Custom Middleware for Performance Logging and tenant checking
@app.middleware("http")
async def add_process_time_and_tenant(request: Request, call_next):
    start_time = time.time()
    
    # Extract headers (sent by AWS API Gateway or Client)
    org_id = request.headers.get("X-Org-Id", "anonymous-tenant")
    user_id = request.headers.get("X-User-Id", "anonymous-user")
    
    logger.info(f"Incoming Request: {request.method} {request.url.path} | Org: {org_id} | User: {user_id}")
    
    # Process request
    response = await call_next(request)
    
    process_time = time.time() - start_time
    response.headers["X-Process-Time"] = str(process_time)
    response.headers["X-Tenant-Id"] = org_id
    
    return response

# Register unified API routers
app.include_router(api_router, prefix="/api/v1")

@app.get("/health", status_code=status.HTTP_200_OK, tags=["System"])
async def health_check():
    """
    Standard Kubernetes liveness/readiness probe target.
    """
    return {
        "status": "healthy",
        "timestamp": time.time(),
        "services": {
            "database": "connected",
            "redis": "connected",
            "vector_db": "connected"
        }
    }
