from openai import AzureOpenAI
from config import (
    AZURE_OPENAI_API_KEY,
    AZURE_OPENAI_ENDPOINT,
    AZURE_OPENAI_DEPLOYMENT,
    AZURE_OPENAI_API_VERSION
)
from prompt import SYSTEM_PROMPT

client = AzureOpenAI(
    api_key=AZURE_OPENAI_API_KEY,
    api_version=AZURE_OPENAI_API_VERSION,
    azure_endpoint=AZURE_OPENAI_ENDPOINT
)

def generate_answer(query: str, chunks: list):
    """
    chunks: list of FinancialChunk dicts
    """

    context_blocks = []
    for c in chunks:
        block = f"""
[Page {c['metadata']['page_range']}]
{c['text']}
"""
        context_blocks.append(block)

    user_prompt = f"""
Question:
{query}

Context:
{''.join(context_blocks)}
"""

    response = client.chat.completions.create(
        model=AZURE_OPENAI_DEPLOYMENT,
        messages=[
            {"role": "system", "content": SYSTEM_PROMPT},
            {"role": "user", "content": user_prompt}
        ],
        temperature=0.2
    )

    return response.choices[0].message.content
