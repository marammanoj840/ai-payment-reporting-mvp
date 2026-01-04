import httpx
import json

url = "http://localhost:8000/analytics"

try:
    response = httpx.get(url)
    print(f"Status Code: {response.status_code}")
    print(f"Response: {json.dumps(response.json(), indent=2)}")
except Exception as e:
    print(f"Error: {e}")
