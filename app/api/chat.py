from fastapi import APIRouter, HTTPException, Depends
from pydantic import BaseModel
from sqlalchemy.orm import Session
from app.db.engine import get_db
from app.db.models import Transaction
from app.services.chat import generate_chat_response

router = APIRouter()

class ChatRequest(BaseModel):
    query: str

@router.post("/chat", tags=["Chat"])
def chat(request: ChatRequest, db: Session = Depends(get_db)):
    """
    Accepts a natural language query and returns an AI-generated response
    based on the transaction data.
    """
    # Fetch all transactions to build context
    # In a production app, we might want to optimize this (e.g., fetch only relevant date range or use a persistent vector store)
    transactions = db.query(Transaction).all()
    
    # Convert SQLAlchemy objects to list of dicts for the service
    txn_data = [
        {
            "transaction_id": t.transaction_id,
            "date": str(t.date),
            "amount": t.amount,
            "merchant": t.merchant,
            "status": t.status,
            "category": t.category
        }
        for t in transactions
    ]
    
    if not txn_data:
        return {"response": "No transaction data available to answer your question."}
    
    response = generate_chat_response(request.query, txn_data)
    return {"response": response}
