from langchain_openai import OpenAIEmbeddings
from langchain_community.vectorstores import FAISS
from langchain_core.documents import Document
from typing import List, Dict
import os

# Placeholder for when no key is present
class MockEmbeddings:
    def embed_documents(self, texts: List[str]) -> List[List[float]]:
        # Return random vector of size 1536 (OpenAI size)
        return [[0.1] * 1536 for _ in texts]
    
    def embed_query(self, text: str) -> List[float]:
        return [0.1] * 1536

def get_embeddings():
    api_key = os.getenv("OPENAI_API_KEY")
    if api_key:
        return OpenAIEmbeddings(openai_api_key=api_key)
    print("WARNING: No OPENAI_API_KEY found. Using Mock Embeddings.")
    return MockEmbeddings()

def create_vector_store(transactions: List[Dict]):
    """
    Converts transactions to text documents and creates a FAISS vector store.
    """
    documents = []
    for txn in transactions:
        # Create a natural language representation of the transaction
        text = (
            f"Transaction ID: {txn.transaction_id}. "
            f"Date: {txn.date}. "
            f"Amount: ${txn.amount}. "
            f"Merchant: {txn.merchant}. "
            f"Status: {txn.status}. "
            f"Category: {txn.category}."
        )
        metadata = {"id": txn.transaction_id, "merchant": txn.merchant}
        documents.append(Document(page_content=text, metadata=metadata))
    
    embeddings = get_embeddings()
    vector_store = FAISS.from_documents(documents, embeddings)
    return vector_store
