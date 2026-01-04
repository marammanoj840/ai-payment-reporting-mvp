from app.db.engine import engine, Base, SessionLocal
from app.services.ingest import ingest_csv
from pathlib import Path

# Create tables
print("Creating tables...")
Base.metadata.create_all(bind=engine)

# Ingest data
print("Ingesting sample data...")
db = SessionLocal()
csv_path = "data/sample_report.csv"

if Path(csv_path).exists():
    count = ingest_csv(db, csv_path)
    print(f"Successfully ingested {count} transactions.")
else:
    print(f"File {csv_path} not found.")

db.close()
