from rank_bm25 import BM25Okapi

class BM25Index:
    def __init__(self, chunks):
        self.chunks= chunks
        self.corpus= [c["text"] for c in chunks]
        self.tokenized= [doc.split() for doc in self.corpus]
        self.bm25= BM25Okapi(self.tokenized)
    
    def search(self, query, k: int= 5):
        scores= self.bm25.get_scores(query.split())
        top_indices= sorted(
            range(len(scores)),
            key= lambda i: scores[i],
            reverse= True
        ) [:k]
        return [self.chunks[i] for i in top_indices]