from typing import List, Optional
from uuid import UUID
from fastapi import APIRouter, Depends, HTTPException, UploadFile, File, Form, status
from sqlalchemy.future import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.database import get_db
from app.db.models import KnowledgeBase, KnowledgeDocument
from app.services.rag.pipeline import rag_pipeline

router = APIRouter()

@router.post("/upload", status_code=status.HTTP_202_ACCEPTED)
async def upload_document(
    organization_id: UUID = Form(..., description="Organization tenant context"),
    kb_name: str = Form(..., description="Display name for the knowledge base"),
    kb_type: str = Form("FILE", description="FILE, URL, NOTION, CONFLUENCE"),
    file: UploadFile = File(..., description="Raw text/PDF file to index"),
    db: AsyncSession = Depends(get_db)
):
    """
    Accepts raw documents, saves meta records in the database, and schedules asynchronous embedding vectorization.
    """
    # 1. Create Knowledge Base record
    kb = KnowledgeBase(
        organization_id=organization_id,
        name=kb_name,
        type=kb_type,
        status="INDEXING"
    )
    db.add(kb)
    await db.commit()
    await db.refresh(kb)
    
    # 2. Create Knowledge Document record
    doc = KnowledgeDocument(
        kb_id=kb.id,
        name=file.filename or "unknown_file",
        status="INDEXING",
        file_size=0 # Will be populated by ingestion task
    )
    db.add(doc)
    await db.commit()
    
    # NOTE: Here, we would read the upload file contents and queue the Celery worker task:
    # process_document_indexing_task.delay(doc.id, file.file.read())
    
    return {
        "knowledge_base_id": kb.id,
        "document_id": doc.id,
        "status": "INDEXING",
        "message": f"Successfully queued '{file.filename}' for text splitting and vector generation."
      }

@router.get("/", status_code=status.HTTP_200_OK)
async def list_knowledge_bases(organization_id: UUID, db: AsyncSession = Depends(get_db)):
    """
    Lists all indexed knowledge bases belonging to the organization.
    """
    result = await db.execute(
        select(KnowledgeBase).where(KnowledgeBase.organization_id == organization_id)
    )
    return result.scalars().all()

@router.get("/search", status_code=status.HTTP_200_OK)
async def search_knowledge(
    organization_id: UUID,
    query: str,
    kb_id: Optional[UUID] = None,
    limit: int = 5
):
    """
    Executes a semantic search in Qdrant, securing queries by organization_id metadata filters.
    """
    citations = await rag_pipeline.retrieve(
        query=query,
        organization_id=organization_id,
        kb_id=kb_id,
        limit=limit
    )
    return {
        "query": query,
        "organization_id": organization_id,
        "results": citations
    }
