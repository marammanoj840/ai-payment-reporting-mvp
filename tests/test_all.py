import httpx
import json

BASE_URL = "http://localhost:8000"

def test_endpoint(name, url, method="GET", data=None):
    print(f"Testing {name} ({method} {url})...", end=" ")
    try:
        if method == "GET":
            response = httpx.get(f"{BASE_URL}{url}")
        elif method == "POST":
            response = httpx.post(f"{BASE_URL}{url}", json=data, headers={"Content-Type": "application/json"})
        
        if response.status_code == 200:
            print("OK")
            # print(json.dumps(response.json(), indent=2))
            return True
        else:
            print(f"FAILED (Status: {response.status_code})")
            print(response.text)
            return False
    except Exception as e:
        print(f"ERROR: {e}")
        return False

def run_tests():
    results = []
    
    # 1. Health Check
    results.append(test_endpoint("Health Check", "/health"))
    
    # 2. Reports (CSV)
    results.append(test_endpoint("Reports (CSV)", "/reports"))
    
    # 3. Transactions (DB)
    results.append(test_endpoint("Transactions (DB)", "/transactions"))
    
    # 4. Analytics
    results.append(test_endpoint("Analytics", "/analytics"))
    
    # 5. Forecast
    results.append(test_endpoint("Forecast", "/forecast"))
    
    # 6. Chat
    results.append(test_endpoint("Chat", "/chat", method="POST", data={"query": "Total spending?"}))

    if all(results):
        print("\nAll tests passed successfully!")
    else:
        print("\nSome tests failed.")

if __name__ == "__main__":
    run_tests()
