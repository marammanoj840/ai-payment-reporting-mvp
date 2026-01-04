import pandas as pd
from fastapi import APIRouter, HTTPException, Depends
from sqlalchemy.orm import Session
from app.db.engine import get_db
from app.db.models import Transaction
import os

router = APIRouter()

DATA_PATH = "data/sample_report.csv"

@router.get("/reports", tags=["Reports"])
def get_reports():
    """
    Reads the sample CSV file and returns the data as a list of dictionaries.
    """
    if not os.path.exists(DATA_PATH):
        raise HTTPException(status_code=404, detail="Report file not found")
    
    try:
        df = pd.read_csv(DATA_PATH)
        # Convert NaN to None for valid JSON
        df = df.where(pd.notnull(df), None)
        return df.to_dict(orient="records")
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error reading report: {str(e)}")

@router.get("/transactions", tags=["Reports"])
def get_transactions(db: Session = Depends(get_db)):
    """
    Fetches all transactions from the database.
    """
    transactions = db.query(Transaction).all()
    return transactions
