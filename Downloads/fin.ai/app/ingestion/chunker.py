import uuid

STATEMENT_HEADERS = {
    "CONSOLIDATED STATEMENTS OF OPERATIONS": "income_statement",
    "CONSOLIDATED BALANCE SHEETS": "balance_sheet",
    "CONSOLIDATED STATEMENTS OF SHAREHOLDERS' EQUITY": "shareholders_equity",
    "CONSOLIDATED STATEMENTS OF CASH FLOWS": "cash_flow",
}

def chunk_pages(pages, document_id: str, year: int):
    chunks = []
    current_text = []
    current_section = None
    start_page = None
    contains_table = False

    for page in pages:
        text = page["text"]

        for header, statement_type in STATEMENT_HEADERS.items():
            if header in text:
                # Flush previous chunk
                if current_text:
                    chunks.append({
                        "id": str(uuid.uuid4()),
                        "text": "\n".join(current_text),
                        "metadata": {
                            "document_id": document_id,
                            "year": year,
                            "statement_type": current_section,
                            "currency": "USD",
                            "unit": "million",
                            "section": current_section,
                            "page_range": [start_page, page["page"] - 1],
                            "contains_table": contains_table
                        }
                    })

                # Start new section
                current_text = [text]
                current_section = statement_type
                start_page = page["page"]
                contains_table = bool(page["tables"])
                break
        else:
            current_text.append(text)
            if page["tables"]:
                contains_table = True

    # Final chunk
    if current_text:
        chunks.append({
            "id": str(uuid.uuid4()),
            "text": "\n".join(current_text),
            "metadata": {
                "document_id": document_id,
                "year": year,
                "statement_type": current_section,
                "currency": "USD",
                "unit": "million",
                "section": current_section,
                "page_range": [start_page, pages[-1]["page"]],
                "contains_table": contains_table
            }
        })

    return chunks
