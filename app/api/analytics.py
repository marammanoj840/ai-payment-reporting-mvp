from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.db.engine import get_db
from app.db.models import Transaction
from app.services.analytics import calculate_metrics, generate_insights

router = APIRouter()

@router.get("/analytics", tags=["Analytics"])
def get_analytics(db: Session = Depends(get_db)):
    """
    Returns calculated metrics and insights based on all transactions.
    """
    transactions = db.query(Transaction).all()
    
    # Convert to list of dicts
    txn_data = [
        {
            "amount": t.amount,
            "status": t.status,
            "category": t.category
        }
        for t in transactions
    ]
    
    metrics = calculate_metrics(txn_data)
    insights = generate_insights(metrics)
    
    return {
        "metrics": metrics,
        "insights": insights
    }
