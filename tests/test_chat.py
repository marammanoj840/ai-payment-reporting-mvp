import httpx
import json

url = "http://localhost:8000/chat"
headers = {"Content-Type": "application/json"}
data = {"query": "How much did I spend at Amazon?"}

try:
    response = httpx.post(url, headers=headers, json=data)
    print(f"Status Code: {response.status_code}")
    print(f"Response: {response.json()}")
except Exception as e:
    print(f"Error: {e}")
