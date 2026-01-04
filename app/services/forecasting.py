from typing import List, Dict
import pandas as pd
from datetime import timedelta

def predict_next_month(transactions: List[Dict]) -> Dict:
    """
    Analyzes daily transaction volume and predicts the next month's total.
    Uses a simple daily average extrapolation for demonstration.
    """
    if not transactions:
        return {"historical": [], "forecast": 0.0}

    df = pd.DataFrame(transactions)
    df["date"] = pd.to_datetime(df["date"])
    
    # Calculate daily spending
    daily_spend = df.groupby(df["date"].dt.date)["amount"].sum().reset_index()
    daily_spend.columns = ["date", "amount"]
    
    # Simple Forecast: Average daily spend * 30 days
    avg_daily_spend = daily_spend["amount"].mean()
    forecast_total = avg_daily_spend * 30
    
    # Prepare historical data for chart (last 30 days or all)
    historical_data = daily_spend.sort_values("date").tail(30).to_dict(orient="records")
    # Convert dates to string for JSON serialization
    for item in historical_data:
        item["date"] = str(item["date"])

    return {
        "historical": historical_data,
        "forecast": round(forecast_total, 2)
    }
