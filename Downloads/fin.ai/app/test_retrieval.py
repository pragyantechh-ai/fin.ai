from retrieval.load import load_chunks
from retrieval.bm25 import BM25Index
from retrieval.vector import VectorIndex
from retrieval.hybrid import hybrid_search
from retrieval.rerank import Reranker
from llm import generate_answer

chunks = load_chunks("apple_finance")

bm25 = BM25Index(chunks)
vector = VectorIndex()
vector.index(chunks)
reranker = Reranker()

query = "What were Apple's net sales in 2023?"

candidates = hybrid_search(query, bm25, vector, chunks, k=10)
final_chunks = reranker.rerank(query, candidates, top_k=2)

answer = generate_answer(query, final_chunks)
print(answer)
