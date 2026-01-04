from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.db.engine import get_db
from app.db.models import Transaction
from app.services.forecasting import predict_next_month

router = APIRouter()

@router.get("/forecast", tags=["Forecast"])
def get_forecast(db: Session = Depends(get_db)):
    """
    Returns historical daily spending and a prediction for the next 30 days.
    """
    transactions = db.query(Transaction).all()
    
    # Convert to list of dicts
    txn_data = [
        {
            "date": str(t.date),
            "amount": t.amount
        }
        for t in transactions
    ]
    
    result = predict_next_month(txn_data)
    return result
