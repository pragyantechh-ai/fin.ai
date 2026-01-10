import json
from pathlib import Path
from .parser import parse_pdf
from .chunker import chunk_pages

DATA_DIR= Path("data/processed_chunks")

def ingest_document(pdf_path:str, document_id:str, year: int):
    pages= parse_pdf(pdf_path)
    chunks= chunk_pages(pages, document_id, year)
    
    DATA_DIR.mkdir(parents=True, exist_ok= True)
    output_path= DATA_DIR/ f"{document_id}.json"
    
    with open(output_path, "w", encoding= "utf-8") as f:
        json.dump(chunks, f, indent=2)
    print(f"Ingested {len(chunks)} chunks for {document_id}")