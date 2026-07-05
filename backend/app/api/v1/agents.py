from typing import List
from uuid import UUID
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.future import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.database import get_db
from app.db.models import Agent
from app.schemas.agent import AgentCreate, AgentOut, AgentUpdate

router = APIRouter()

@router.post("/", response_model=AgentOut, status_code=status.HTTP_201_CREATED)
async def create_agent(agent_in: AgentCreate, db: AsyncSession = Depends(get_db)):
    """
    Deploys a new AI agent inside the organization tenant.
    """
    new_agent = Agent(
        organization_id=agent_in.organization_id,
        department_id=agent_in.department_id,
        name=agent_in.name,
        type=agent_in.type,
        system_prompt=agent_in.system_prompt,
        temperature=agent_in.temperature,
        max_tokens=agent_in.max_tokens,
        model_provider=agent_in.model_provider,
        model_name=agent_in.model_name,
        config=agent_in.config,
        is_active=agent_in.is_active
    )
    db.add(new_agent)
    await db.commit()
    await db.refresh(new_agent)
    return new_agent

@router.get("/", response_model=List[AgentOut])
async def list_agents(organization_id: UUID, db: AsyncSession = Depends(get_db)):
    """
    Lists all deployed AI agents belonging to the specified tenant.
    """
    result = await db.execute(
        select(Agent).where(Agent.organization_id == organization_id)
    )
    return result.scalars().all()

@router.get("/{agent_id}", response_model=AgentOut)
async def get_agent(agent_id: UUID, db: AsyncSession = Depends(get_db)):
    """
    Retrieves the system prompts and parameters of a specific agent.
    """
    result = await db.execute(select(Agent).where(Agent.id == agent_id))
    agent = result.scalar_one_or_none()
    if not agent:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Agent with ID {agent_id} not found."
        )
    return agent

@router.patch("/{agent_id}", response_model=AgentOut)
async def update_agent(
    agent_id: UUID, 
    agent_in: AgentUpdate, 
    db: AsyncSession = Depends(get_db)
):
    """
    Modifies runtime configurations, prompts, or model destinations for an agent.
    """
    result = await db.execute(select(Agent).where(Agent.id == agent_id))
    agent = result.scalar_one_or_none()
    if not agent:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Agent not found"
        )
        
    update_data = agent_in.model_dump(exclude_unset=True)
    for field, value in update_data.items():
        setattr(agent, field, value)
        
    db.add(agent)
    await db.commit()
    await db.refresh(agent)
    return agent

@router.delete("/{agent_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_agent(agent_id: UUID, db: AsyncSession = Depends(get_db)):
    """
    Removes an agent completely from the organization fleet.
    """
    result = await db.execute(select(Agent).where(Agent.id == agent_id))
    agent = result.scalar_one_or_none()
    if not agent:
        raise HTTPException(
            status_code=status.HTTP_444_NOT_FOUND,
            detail="Agent not found."
        )
    await db.delete(agent)
    await db.commit()
    return None
