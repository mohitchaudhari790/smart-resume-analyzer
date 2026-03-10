import requests

# Test login endpoint
url = "http://localhost:8080/auth/login"
data = {
    "username": "test@example.com",
    "password": "test123"
}

print("Testing login endpoint...")
print(f"URL: {url}")
print(f"Data: {data}")

try:
    response = requests.post(url, data=data)
    print(f"\nStatus Code: {response.status_code}")
    print(f"Response: {response.json()}")
    
    if response.status_code == 200:
        print("\n✅ Login successful!")
        print(f"Access Token: {response.json()['access_token'][:50]}...")
    else:
        print("\n❌ Login failed!")
except Exception as e:
    print(f"\n❌ Error: {e}")
    print("\nMake sure backend is running on port 8080!")
