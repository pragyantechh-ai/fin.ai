from fastapi import APIRouter
from models.query import QueryRequest, QueryResponse
from retrieval.load import load_chunks
from retrieval.bm25 import BM25Index
from retrieval.vector import VectorIndex
from retrieval.hybrid import hybrid_search
from retrieval.rerank import Reranker
from llm import generate_answer

router = APIRouter()

# Load everything ONCE (important)
DOCUMENT_ID = "apple_finance"
chunks = load_chunks(DOCUMENT_ID)

bm25 = BM25Index(chunks)
vector = VectorIndex()
vector.index(chunks)

reranker = Reranker()

@router.post("/query", response_model=QueryResponse)
def query_financials(req: QueryRequest):
    question = req.question

    candidates = hybrid_search(
        question,
        bm25,
        vector,
        chunks,
        k=10
    )

    top_chunks = reranker.rerank(
        question,
        candidates,
        top_k=2
    )

    answer = generate_answer(question, top_chunks)

    return QueryResponse(answer=answer)
