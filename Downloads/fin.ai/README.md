# 📊 Financial AI Assistant

AI-powered system for analyzing financial documents using advanced RAG techniques, hybrid search, and large language models.

## ✨ Key Features

- PDF parsing with table extraction
- Smart document chunking by financial statement types
- Hybrid search (BM25 + Vector similarity)
- Cross-encoder re-ranking for precision
- LLM-powered answer generation
- REST API with FastAPI
- Interactive Streamlit interface

## 🚀 Getting Started

```bash
# Clone and setup
git clone https://github.com/YOUR_USERNAME/fin.ai.git
cd fin.ai
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt

# Configure
cp .env.example .env
# Add your API keys to .env

# Run
uvicorn app.main:app --port 2222 --reload
streamlit run streamlit.py
```

## 📁 Project Structure

```
fin.ai/
├── app/
│   ├── ingestion/       # PDF processing
│   ├── retrieval/       # Search systems
│   ├── llm.py          # LLM integration
│   └── main.py         # API server
├── streamlit.py        # Web interface
└── requirements.txt
```

## 💡 Usage Example

```python
import requests

response = requests.post(
    "http://localhost:2222/query",
    json={"question": "What were the revenue figures?"}
)
print(response.json()["answer"])
```

## 🛠️ Tech Stack

- FastAPI, Streamlit
- Qdrant (vector database)
- Sentence Transformers
- Anthropic Claude / OpenAI
- PyMuPDF, pdfplumber