# API Documentation

Base URL: `http://localhost:8000`

## Authentication

All endpoints except `/auth/register` and `/auth/login` require JWT authentication.

Include the token in the Authorization header:
```
Authorization: Bearer <access_token>
```

---

## Endpoints

### 1. Authentication

#### Register User
```http
POST /auth/register
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "securepass123",
  "full_name": "John Doe"
}
```

**Response (201 Created):**
```json
{
  "id": 1,
  "email": "user@example.com",
  "full_name": "John Doe",
  "created_at": "2024-01-01T12:00:00"
}
```

#### Login
```http
POST /auth/login
Content-Type: application/x-www-form-urlencoded

username=user@example.com&password=securepass123
```

**Response (200 OK):**
```json
{
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "refresh_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "token_type": "bearer"
}
```

#### Get Current User
```http
GET /auth/me
Authorization: Bearer <token>
```

**Response (200 OK):**
```json
{
  "id": 1,
  "email": "user@example.com",
  "full_name": "John Doe",
  "created_at": "2024-01-01T12:00:00"
}
```

---

### 2. Resume Management

#### Upload Resume
```http
POST /resume/upload
Authorization: Bearer <token>
Content-Type: multipart/form-data

file: <resume.pdf or resume.docx>
```

**Response (201 Created):**
```json
{
  "id": 1,
  "filename": "resume.pdf",
  "skills": "python, javascript, react, fastapi, postgresql",
  "education": "Bachelor of Science in Computer Science | University Name",
  "experience": "5+ years experience | worked as software engineer",
  "created_at": "2024-01-01T12:00:00"
}
```

#### List Resumes
```http
GET /resume/list
Authorization: Bearer <token>
```

**Response (200 OK):**
```json
[
  {
    "id": 1,
    "filename": "resume.pdf",
    "skills": "python, javascript, react",
    "education": "Bachelor of Science",
    "experience": "5+ years",
    "created_at": "2024-01-01T12:00:00"
  }
]
```

#### Get Resume Details
```http
GET /resume/{resume_id}
Authorization: Bearer <token>
```

**Response (200 OK):**
```json
{
  "id": 1,
  "filename": "resume.pdf",
  "skills": "python, javascript, react, fastapi",
  "education": "Bachelor of Science in Computer Science",
  "experience": "5+ years experience in software development",
  "created_at": "2024-01-01T12:00:00"
}
```

---

### 3. Job Management

#### Create Job
```http
POST /jobs/create
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "Senior Python Developer",
  "company": "Tech Corp",
  "description": "We are looking for an experienced Python developer...",
  "requirements": "5+ years Python, FastAPI, PostgreSQL, Docker",
  "location": "Remote"
}
```

**Response (201 Created):**
```json
{
  "id": 1,
  "title": "Senior Python Developer",
  "company": "Tech Corp",
  "description": "We are looking for an experienced Python developer...",
  "requirements": "5+ years Python, FastAPI, PostgreSQL, Docker",
  "location": "Remote",
  "created_at": "2024-01-01T12:00:00"
}
```

#### List Jobs
```http
GET /jobs/list?skip=0&limit=100
Authorization: Bearer <token>
```

**Query Parameters:**
- `skip` (optional): Number of records to skip (default: 0)
- `limit` (optional): Maximum number of records (default: 100)

**Response (200 OK):**
```json
[
  {
    "id": 1,
    "title": "Senior Python Developer",
    "company": "Tech Corp",
    "description": "We are looking for...",
    "requirements": "5+ years Python, FastAPI",
    "location": "Remote",
    "created_at": "2024-01-01T12:00:00"
  }
]
```

#### Get Job Details
```http
GET /jobs/{job_id}
Authorization: Bearer <token>
```

**Response (200 OK):**
```json
{
  "id": 1,
  "title": "Senior Python Developer",
  "company": "Tech Corp",
  "description": "We are looking for an experienced Python developer...",
  "requirements": "5+ years Python, FastAPI, PostgreSQL, Docker",
  "location": "Remote",
  "created_at": "2024-01-01T12:00:00"
}
```

#### Delete Job
```http
DELETE /jobs/{job_id}
Authorization: Bearer <token>
```

**Response (204 No Content)**

---

### 4. Job Matching (AI)

#### Match Resume to Jobs
```http
GET /match/jobs/{resume_id}?top_n=10
Authorization: Bearer <token>
```

**Query Parameters:**
- `top_n` (optional): Number of top matches to return (default: 10)

**Response (200 OK):**
```json
[
  {
    "job_id": 1,
    "job_title": "Senior Python Developer",
    "company": "Tech Corp",
    "description": "We are looking for...",
    "match_score": 87.5
  },
  {
    "job_id": 2,
    "job_title": "Full Stack Developer",
    "company": "StartupXYZ",
    "description": "Join our team...",
    "match_score": 75.2
  }
]
```

**Match Score Interpretation:**
- 90-100%: Excellent match
- 70-89%: Good match
- 50-69%: Fair match
- Below 50%: Poor match

#### Get Match History
```http
GET /match/history/{resume_id}
Authorization: Bearer <token>
```

**Response (200 OK):**
```json
[
  {
    "job_id": 1,
    "job_title": "Senior Python Developer",
    "company": "Tech Corp",
    "description": "We are looking for...",
    "match_score": 87.5
  }
]
```

---

## Error Responses

### 400 Bad Request
```json
{
  "detail": "Email already registered"
}
```

### 401 Unauthorized
```json
{
  "detail": "Could not validate credentials"
}
```

### 404 Not Found
```json
{
  "detail": "Resume not found"
}
```

### 422 Validation Error
```json
{
  "detail": [
    {
      "loc": ["body", "email"],
      "msg": "value is not a valid email address",
      "type": "value_error.email"
    }
  ]
}
```

### 500 Internal Server Error
```json
{
  "detail": "Error parsing resume: Invalid file format"
}
```

---

## Rate Limiting

Currently no rate limiting is implemented. For production:
- Implement rate limiting middleware
- Suggested: 100 requests per minute per user
- Use Redis for distributed rate limiting

---

## Pagination

Jobs listing supports pagination:
```http
GET /jobs/list?skip=0&limit=20
```

For large datasets, use skip and limit parameters.

---

## File Upload Specifications

### Supported Formats
- PDF (.pdf)
- Microsoft Word (.docx)

### File Size Limits
- Maximum: 10 MB (configurable)

### Validation
- File extension check
- MIME type validation
- Virus scanning (recommended for production)

---

## Authentication Flow

1. **Register**: Create account with email/password
2. **Login**: Receive access_token (30 min) and refresh_token (7 days)
3. **Use Access Token**: Include in Authorization header
4. **Token Expires**: Use refresh_token to get new access_token
5. **Logout**: Delete tokens from client storage

---

## AI Matching Algorithm

### Process
1. **Text Extraction**: Extract text from resume (PDF/DOCX)
2. **Preprocessing**: Clean and normalize text
3. **Vectorization**: Convert to TF-IDF vectors (1000 features, bigrams)
4. **Similarity**: Calculate cosine similarity with job descriptions
5. **Ranking**: Sort by similarity score (0-100%)

### Features
- **TF-IDF**: Term Frequency-Inverse Document Frequency
- **Cosine Similarity**: Measures angle between vectors
- **N-grams**: Unigrams and bigrams for better matching
- **Stop Words**: English stop words removed

---

## WebSocket Support

Currently not implemented. Future enhancement for:
- Real-time job notifications
- Live match updates
- Chat functionality

---

## API Versioning

Current version: v1 (implicit)

Future versions will use URL versioning:
- `/api/v1/...`
- `/api/v2/...`

---

## CORS Configuration

Allowed origins:
- `http://localhost:3000` (development)
- `http://localhost:5173` (Vite)

For production, update in `backend/app/main.py`:
```python
allow_origins=["https://yourdomain.com"]
```

---

## Interactive API Documentation

FastAPI provides automatic interactive documentation:

- **Swagger UI**: http://localhost:8000/docs
- **ReDoc**: http://localhost:8000/redoc

Use these for testing endpoints directly in the browser.

---

## SDK / Client Libraries

### Python Client Example
```python
import requests

BASE_URL = "http://localhost:8000"

# Login
response = requests.post(
    f"{BASE_URL}/auth/login",
    data={"username": "user@example.com", "password": "pass123"}
)
token = response.json()["access_token"]

# Upload resume
headers = {"Authorization": f"Bearer {token}"}
files = {"file": open("resume.pdf", "rb")}
response = requests.post(
    f"{BASE_URL}/resume/upload",
    headers=headers,
    files=files
)
resume = response.json()

# Match jobs
response = requests.get(
    f"{BASE_URL}/match/jobs/{resume['id']}",
    headers=headers
)
matches = response.json()
```

### JavaScript Client Example
```javascript
const BASE_URL = 'http://localhost:8000';

// Login
const loginResponse = await fetch(`${BASE_URL}/auth/login`, {
  method: 'POST',
  headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
  body: 'username=user@example.com&password=pass123'
});
const { access_token } = await loginResponse.json();

// Upload resume
const formData = new FormData();
formData.append('file', fileInput.files[0]);

const uploadResponse = await fetch(`${BASE_URL}/resume/upload`, {
  method: 'POST',
  headers: { 'Authorization': `Bearer ${access_token}` },
  body: formData
});
const resume = await uploadResponse.json();

// Match jobs
const matchResponse = await fetch(
  `${BASE_URL}/match/jobs/${resume.id}`,
  { headers: { 'Authorization': `Bearer ${access_token}` } }
);
const matches = await matchResponse.json();
```

---

## Best Practices

1. **Always use HTTPS in production**
2. **Store tokens securely** (httpOnly cookies or secure storage)
3. **Implement token refresh** before expiration
4. **Handle errors gracefully** with proper error messages
5. **Validate input** on both client and server
6. **Use pagination** for large datasets
7. **Implement caching** for frequently accessed data
8. **Monitor API usage** and set rate limits
9. **Log errors** for debugging
10. **Keep dependencies updated** for security

---

## Support

For API issues:
1. Check interactive docs: http://localhost:8000/docs
2. Review error messages in response
3. Check server logs: `docker-compose logs -f backend`
4. Verify authentication token is valid
5. Ensure request format matches documentation
