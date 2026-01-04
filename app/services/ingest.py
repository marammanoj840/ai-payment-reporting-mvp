import pandas as pd
from sqlalchemy.orm import Session
from app.db.models import Transaction
from datetime import datetime

def ingest_csv(db: Session, file_path: str):
    df = pd.read_csv(file_path)
    
    # Process date format if needed, assuming ISO YYYY-MM-DD from sample
    # If sample is different, might need pd.to_datetime
    
    transactions = []
    for _, row in df.iterrows():
        # Check if transaction already exists
        existing = db.query(Transaction).filter(Transaction.transaction_id == row["transaction_id"]).first()
        if existing:
            continue
            
        txn = Transaction(
            transaction_id=row["transaction_id"],
            date=datetime.strptime(row["date"], "%Y-%m-%d").date(),
            amount=row["amount"],
            merchant=row["merchant"],
            status=row["status"],
            category=row["category"]
        )
        transactions.append(txn)
    
    if transactions:
        db.add_all(transactions)
        db.commit()
        return len(transactions)
    return 0
