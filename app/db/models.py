from sqlalchemy import Column, Integer, String, Float, Date
from .engine import Base

class Transaction(Base):
    __tablename__ = "transactions"

    id = Column(Integer, primary_key=True, index=True)
    transaction_id = Column(String, unique=True, index=True)
    date = Column(Date)
    amount = Column(Float)
    merchant = Column(String)
    status = Column(String)
    category = Column(String)
