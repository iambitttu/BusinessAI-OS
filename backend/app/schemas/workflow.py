from datetime import datetime
from typing import Optional, Dict, Any, List
from uuid import UUID
from pydantic import BaseModel, Field

class WorkflowBase(BaseModel):
    name: str = Field(..., max_length=255, description="Unique display name of the workflow")
    description: Optional[str] = Field(None, description="Detailed description of what the workflow automates")
    definition: Dict[str, Any] = Field(..., description="Visual schema containing nodes, edges, and positions")
    dag: Dict[str, Any] = Field(..., description="Compiled execution plan, nodes order, and transition pathways")
    is_active: bool = Field(True, description="Whether the workflow is active and listening for triggers")

class WorkflowCreate(WorkflowBase):
    organization_id: UUID = Field(..., description="The tenant organization context")

class WorkflowUpdate(BaseModel):
    name: Optional[str] = None
    description: Optional[str] = None
    definition: Optional[Dict[str, Any]] = None
    dag: Optional[Dict[str, Any]] = None
    is_active: Optional[bool] = None

class WorkflowOut(WorkflowBase):
    id: UUID
    organization_id: UUID
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True


class WorkflowRunCreate(BaseModel):
    workflow_id: UUID = Field(..., description="The workflow blueprint to run")
    inputs: Dict[str, Any] = Field(default_factory=dict, description="Initial parameters fed to the execution entry node")

class WorkflowRunOut(BaseModel):
    id: UUID
    workflow_id: UUID
    triggered_by: Optional[UUID] = None
    status: str = Field(..., description="PENDING, RUNNING, COMPLETED, FAILED, PAUSED")
    inputs: Dict[str, Any]
    outputs: Dict[str, Any]
    error_message: Optional[str] = None
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True


class WorkflowTaskOut(BaseModel):
    id: UUID
    run_id: UUID
    node_id: str
    node_type: str
    status: str
    inputs: Dict[str, Any]
    outputs: Dict[str, Any]
    error_message: Optional[str] = None
    duration_ms: Optional[int] = None
    created_at: datetime

    class Config:
        from_attributes = True
