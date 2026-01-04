from langchain_openai import ChatOpenAI
from langchain_core.messages import SystemMessage, HumanMessage
from app.services.ai import create_vector_store
from typing import List, Dict
import os

def generate_chat_response(query: str, transactions: List[Dict]):
    """
    RAG Implementation:
    1. Create vector store from transactions.
    2. Retrieve relevant context.
    3. Send query + context to LLM.
    """
    api_key = os.getenv("OPENAI_API_KEY")
    if not api_key:
        return "This is a mock response because OPENAI_API_KEY is not set. In a real scenario, I would analyze your transactions: " + str(len(transactions)) + " items found."

    # In a real app, the vector store should be cached/persisted, not rebuilt on every request.
    # For this MVP with small data, rebuilding is acceptable for simplicity.
    vector_store = create_vector_store(transactions)
    
    # Retrieve top 3 relevant transactions
    docs = vector_store.similarity_search(query, k=5)
    context_text = "\n\n".join([d.page_content for d in docs])
    
    chat = ChatOpenAI(temperature=0, openai_api_key=api_key)
    
    messages = [
        SystemMessage(content="You are a helpful AI assistant for payment reporting. "
                              "Answer the user's question based ONLY on the following transaction data. "
                              "If the answer is not in the data, say you don't know."),
        SystemMessage(content=f"Context Data:\n{context_text}"),
        HumanMessage(content=query)
    ]
    
    response = chat.invoke(messages)
    return response.content
