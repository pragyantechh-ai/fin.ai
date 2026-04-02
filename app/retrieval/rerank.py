from sentence_transformers import CrossEncoder

class Reranker:
    def __init__(self):
        self.model = CrossEncoder("BAAI/bge-reranker-large")

    def rerank(self, query: str, chunks: list, top_k: int = 3):
        """
        chunks: list of dicts with 'text' + 'metadata'
        """
        pairs = [(query, c["text"]) for c in chunks]
        scores = self.model.predict(pairs)

        ranked = sorted(
            zip(scores, chunks),
            key=lambda x: x[0],
            reverse=True
        )

        return [chunk for _, chunk in ranked[:top_k]]
