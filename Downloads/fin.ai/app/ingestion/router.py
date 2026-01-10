from fastapi import APIRouter, UploadFile, BackgroundTasks
from pathlib import Path
from .tasks import ingest_document

router = APIRouter(prefix="/documents")

RAW_DIR= Path("data/raw_pdfs")

@router.post("/ingest/")

async def ingest_documents(file: UploadFile, background_tasks: BackgroundTasks):
    
    RAW_DIR.mkdir(parents=True, exist_ok= True)
    document_id= file.filename.replace(".pdf", "").lower()
    pdf_path= RAW_DIR/ file.filename
    
    with open(pdf_path, "wb") as f:
        f.write(await file.read())
        
    background_tasks.add_task(ingest_document, str(pdf_path), document_id, 2023)
    
    return {
        "document_id": document_id,
        "status": "ingestion_started"
    }