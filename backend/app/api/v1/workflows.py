from typing import List
from uuid import UUID
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.future import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.database import get_db
from app.db.models import Workflow, WorkflowRun
from app.schemas.workflow import (
    WorkflowCreate, WorkflowOut, WorkflowUpdate,
    WorkflowRunCreate, WorkflowRunOut
)

router = APIRouter()

@router.post("/", response_model=WorkflowOut, status_code=status.HTTP_201_CREATED)
async def create_workflow(wf_in: WorkflowCreate, db: AsyncSession = Depends(get_db)):
    """
    Saves a new visual workflow blueprint consisting of layout definitions and compiled execution plans.
    """
    new_wf = Workflow(
        organization_id=wf_in.organization_id,
        name=wf_in.name,
        description=wf_in.description,
        definition=wf_in.definition,
        dag=wf_in.dag,
        is_active=wf_in.is_active
    )
    db.add(new_wf)
    await db.commit()
    await db.refresh(new_wf)
    return new_wf

@router.get("/", response_model=List[WorkflowOut])
async def list_workflows(organization_id: UUID, db: AsyncSession = Depends(get_db)):
    """
    Lists all visual workflows created for the organization.
    """
    result = await db.execute(
        select(Workflow).where(Workflow.organization_id == organization_id)
    )
    return result.scalars().all()

@router.get("/{workflow_id}", response_model=WorkflowOut)
async def get_workflow(workflow_id: UUID, db: AsyncSession = Depends(get_db)):
    """
    Retrieves the layout nodes, edges, and compiled steps of a workflow.
    """
    result = await db.execute(select(Workflow).where(Workflow.id == workflow_id))
    wf = result.scalar_one_or_none()
    if not wf:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Workflow blueprint {workflow_id} not found."
        )
    return wf

@router.post("/runs", response_model=WorkflowRunOut, status_code=status.HTTP_202_ACCEPTED)
async def trigger_workflow_run(run_in: WorkflowRunCreate, db: AsyncSession = Depends(get_db)):
    """
    Triggers the execution of a visual workflow, initializing its state log in the database.
    """
    # 1. Verify workflow blueprint exists
    result = await db.execute(select(Workflow).where(Workflow.id == run_in.workflow_id))
    wf = result.scalar_one_or_none()
    if not wf:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Workflow blueprint not found"
        )
        
    # 2. Initialize execution log entry
    new_run = WorkflowRun(
        workflow_id=run_in.workflow_id,
        status="RUNNING",
        inputs=run_in.inputs,
        outputs={}
    )
    db.add(new_run)
    await db.commit()
    await db.refresh(new_run)
    
    # NOTE: Here, we would dispatch the Celery background task:
    # run_workflow_dag_task.delay(new_run.id)
    
    return new_run

@router.get("/runs/{run_id}", response_model=WorkflowRunOut)
async def get_workflow_run_status(run_id: UUID, db: AsyncSession = Depends(get_db)):
    """
    Retrieves the active execution status, logs, and compiled outputs of a workflow run.
    """
    result = await db.execute(select(WorkflowRun).where(WorkflowRun.id == run_id))
    run = result.scalar_one_or_none()
    if not run:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Workflow run execution not found."
        )
    return run
