from fastapi import FastAPI
from ingestion.router import router as ingestion_router
from query_router import router as query_router

solution_name= "FIN"
root_url=f"/{solution_name}"
app = FastAPI(
    title="Financial RAG",
    openapi_url = f"{root_url}/openapi.json",
    docs_url=f"{root_url}/docs",
    redoc_url=f"{root_url}/redoc")

app.include_router(ingestion_router)
app.include_router(query_router)

@app.get(f"/{solution_name}/health")
def health():
    return {"status": "ok"}