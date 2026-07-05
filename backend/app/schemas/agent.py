from datetime import datetime
from typing import Optional, Dict, Any
from uuid import UUID
from pydantic import BaseModel, Field, field_validator

class AgentBase(BaseModel):
    name: str = Field(..., max_length=100, description="The display name of the agent")
    type: str = Field(..., description="CEO, SALES, MARKETING, SUPPORT, HR, FINANCE, OPERATIONS, etc.")
    system_prompt: str = Field(..., description="System prompt guiding the behavior of the agent")
    temperature: float = Field(0.70, ge=0.0, le=2.0, description="LLM sampling temperature")
    max_tokens: int = Field(2048, ge=1, le=8192, description="Maximum token length allowed in response")
    model_provider: str = Field("openai", description="openai, anthropic, google, deepseek, groq, etc.")
    model_name: str = Field("gpt-4o", description="The exact model identifier (e.g. gpt-4o, claude-3-5-sonnet)")
    config: Dict[str, Any] = Field(default_factory=dict, description="Dynamic key-value settings for the agent")
    is_active: bool = Field(True, description="Whether the agent is active and ready for work")

class AgentCreate(AgentBase):
    organization_id: UUID = Field(..., description="The tenant organization owning the agent")
    department_id: Optional[UUID] = Field(None, description="Optional department assignment")

    @field_validator("type")
    @classmethod
    def validate_type(cls, v: str) -> str:
        valid_types = {
            "CEO", "SALES", "MARKETING", "SUPPORT", "HR", 
            "FINANCE", "OPERATIONS", "RESEARCH", "DATA_ANALYST", "DEVELOPER"
        }
        upper_v = v.upper()
        if upper_v not in valid_types:
            raise ValueError(f"Agent type must be one of {valid_types}")
        return upper_v

class AgentUpdate(BaseModel):
    name: Optional[str] = None
    system_prompt: Optional[str] = None
    temperature: Optional[float] = Field(None, ge=0.0, le=2.0)
    max_tokens: Optional[int] = Field(None, ge=1, le=8192)
    model_provider: Optional[str] = None
    model_name: Optional[str] = None
    config: Optional[Dict[str, Any]] = None
    is_active: Optional[bool] = None
    department_id: Optional[UUID] = None

class AgentOut(AgentBase):
    id: UUID
    organization_id: UUID
    department_id: Optional[UUID] = None
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True
        json_encoders = {
            datetime: lambda v: v.isoformat()
        }
Class = AgentOut
