def hybrid_search(query, bm25_index, vector_index, chunks, k=5):
    bm25_hits = bm25_index.search(query, k)
    vector_hits = vector_index.search(query, k)

    vector_chunk_ids = {hit.id for hit in vector_hits}
    bm25_chunk_ids = {
        chunks.index(c) for c in bm25_hits
    }

    combined_ids = bm25_chunk_ids.union(vector_chunk_ids)

    return [chunks[i] for i in combined_ids]
