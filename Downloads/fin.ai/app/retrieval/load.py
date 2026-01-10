import json
from pathlib import Path

def load_chunks(document_id:str):
    path= Path("data/processed_chunks")/ f"{document_id}.json"
    
    with open(path, "r", encoding= "utf-8") as f:
        return json.load(f)