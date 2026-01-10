from pydantic import BaseModel
from typing import List, Optional

class ChunkMetadata(BaseModel):
    document_id: str
    year:int
    statement_type:str
    currency:str
    unit:str
    section:str
    page_range: List[int]
    contains_table:bool

class FinancialChunk(BaseModel):
    id: str
    text: str
    metadata: ChunkMetadata