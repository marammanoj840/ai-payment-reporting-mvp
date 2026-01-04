from typing import List, Dict
import pandas as pd

def calculate_metrics(transactions: List[Dict]) -> Dict:
    """
    Calculates key metrics from transaction data.
    """
    if not transactions:
        return {
            "total_amount": 0.0,
            "transaction_count": 0,
            "approval_rate": 0.0,
            "top_category": None
        }

    df = pd.DataFrame(transactions)
    
    total_amount = float(df["amount"].sum())
    count = len(df)
    
    # Approval Rate
    approved_count = len(df[df["status"] == "Approved"])
    approval_rate = (approved_count / count) * 100 if count > 0 else 0.0
    
    # Top Category
    if "category" in df.columns:
        top_category = df.groupby("category")["amount"].sum().idxmax()
    else:
        top_category = "Unknown"

    return {
        "total_amount": round(total_amount, 2),
        "transaction_count": count,
        "approval_rate": round(approval_rate, 2),
        "top_category": top_category
    }

def generate_insights(metrics: Dict) -> List[str]:
    """
    Generates simple text insights based on metrics.
    """
    insights = []
    
    insights.append(f"Total spending is ${metrics['total_amount']}.")
    
    if metrics['approval_rate'] < 90:
        insights.append(f"Approval rate is low ({metrics['approval_rate']}%). Check for potential fraud or issues.")
    else:
        insights.append("Approval rate is healthy.")
        
    if metrics['top_category']:
        insights.append(f"Highest spending category is {metrics['top_category']}.")
        
    return insights
