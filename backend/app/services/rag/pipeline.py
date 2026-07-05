import logging
from typing import List, Dict, Any, Optional
from uuid import UUID
from qdrant_client import QdrantClient
from qdrant_client.http import models
from langchain_openai import OpenAIEmbeddings
from app.core.config import settings

logger = logging.getLogger("businessai_os.rag")

class RAGPipeline:
    def __init__(self):
        # Initialize Qdrant Client
        if settings.QDRANT_API_KEY:
            self.client = QdrantClient(
                url=settings.QDRANT_URL,
                api_key=settings.QDRANT_API_KEY
            )
        else:
            self.client = QdrantClient(url=settings.QDRANT_URL)
            
        # Initialize Embeddings
        self.embeddings = OpenAIEmbeddings(
            model="text-embedding-3-small",
            openai_api_key=settings.OPENAI_API_KEY or "dummy_key"
        )
        self.collection_name = "knowledge_store"

    async def initialize_collection(self) -> None:
        """
        Creates the unified multi-tenant collection if it does not exist.
        Uses cosine similarity for 1536-dimensional embeddings.
        """
        try:
            collections = self.client.get_collections()
            exist = any(c.name == self.collection_name for c in collections.collections)
            
            if not exist:
                self.client.create_collection(
                    collection_name=self.collection_name,
                    vectors_config=models.VectorParams(
                        size=settings.VECTOR_DIMENSION,
                        distance=models.Distance.COSINE
                    )
                )
                logger.info(f"Qdrant collection '{self.collection_name}' successfully created.")
        except Exception as e:
            logger.error(f"Failed to initialize Qdrant collection: {e}")

    async def retrieve(
        self,
        query: str,
        organization_id: UUID,
        kb_id: Optional[UUID] = None,
        limit: int = 5
    ) -> List[Dict[str, Any]]:
        """
        Retrieves relevant context chunks from Qdrant.
        Applies metadata filters to ensure absolute tenant isolation.
        """
        try:
            # 1. Compute embedding vector
            query_vector = self.embeddings.embed_query(query)
            
            # 2. Build metadata filter matching organization_id (tenant separation)
            filter_conditions = [
                models.FieldCondition(
                    key="payload.organization_id",
                    match=models.MatchValue(value=str(organization_id))
                )
            ]
            
            # Optionally isolate search to a single knowledge base source
            if kb_id:
                filter_conditions.append(
                    models.FieldCondition(
                        key="payload.knowledge_base_id",
                        match=models.MatchValue(value=str(kb_id))
                    )
                )
                
            tenant_filter = models.Filter(must=filter_conditions)
            
            # 3. Query Qdrant
            results = self.client.search(
                collection_name=self.collection_name,
                query_vector=query_vector,
                query_filter=tenant_filter,
                limit=limit
            )
            
            # 4. Map results to structured response format
            citations = []
            for hit in results:
                payload = hit.payload or {}
                citations.append({
                    "score": hit.score,
                    "text": payload.get("text", ""),
                    "metadata": {
                        "document_id": payload.get("document_id"),
                        "title": payload.get("title", ""),
                        "chunk_index": payload.get("chunk_index"),
                        "source_url": payload.get("source_url")
                    }
                })
            return citations
            
        except Exception as e:
            logger.error(f"Error during context retrieval: {str(e)}")
            return []

# Singleton instance
rag_pipeline = RAGPipeline()
