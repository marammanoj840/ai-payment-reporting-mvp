from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.api import reports, chat, analytics, forecast

app = FastAPI(title="AI Payment Reporting MVP")

# Enable CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(reports.router)
app.include_router(chat.router)
app.include_router(analytics.router)
app.include_router(forecast.router)

@app.get("/health")
def health_check():
    return {"status": "ok"}
