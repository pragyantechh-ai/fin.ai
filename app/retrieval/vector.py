from qdrant_client import QdrantClient
from qdrant_client.models import PointStruct, VectorParams, Distance
from sentence_transformers import SentenceTransformer

class VectorIndex:
    def __init__(self, collection_name="financial_chunks"):
        self.client = QdrantClient(url="http://localhost:6333")
        self.model = SentenceTransformer("BAAI/bge-large-en")
        self.collection = collection_name

        # (Re)create collection
        self.client.recreate_collection(
            collection_name=self.collection,
            vectors_config=VectorParams(
                size=1024,
                distance=Distance.COSINE
            )
        )

    def index(self, chunks):
        texts = [c["text"] for c in chunks]
        vectors = self.model.encode(
            texts,
            normalize_embeddings=True,
            show_progress_bar=True
        )

        points = []
        for i, chunk in enumerate(chunks):
            points.append(
                PointStruct(
                    id=i,
                    vector=vectors[i],
                    payload={
                        **chunk["metadata"],
                        "text": chunk["text"]  # optional but VERY useful later
                    }
                )
            )

        self.client.upsert(
            collection_name=self.collection,
            points=points
        )

    def search(self, query: str, k: int = 5):
        vector = self.model.encode(query, normalize_embeddings=True)

        result = self.client.query_points(
            collection_name=self.collection,
            query=vector,
            limit=k,
            with_payload=True
        )

        return result.points
