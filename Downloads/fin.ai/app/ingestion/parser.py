import pdfplumber

def parse_pdf(path:str):
    pages=[]
    
    with pdfplumber.open(path) as pdf:
        for page_number, page in enumerate(pdf.pages, start=1):
            text= page.extract_text() or ""
            tables= page.extract_tables()
            
            pages.append({
                "page": page_number,
                "text": text,
                "tables": tables
            })
    return pages