# System Architecture Diagram

## High-Level Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                         USER INTERFACE                          │
│                      (React Frontend)                           │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐      │
│  │  Login   │  │Dashboard │  │  Upload  │  │   Jobs   │      │
│  │ Register │  │          │  │  Resume  │  │ Matching │      │
│  └──────────┘  └──────────┘  └──────────┘  └──────────┘      │
└─────────────────────────────────────────────────────────────────┘
                              │
                              │ HTTP/REST API
                              │ (JWT Authentication)
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                      API GATEWAY                                │
│                    (FastAPI Backend)                            │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │                    API Endpoints                         │  │
│  │  /auth/*  │  /resume/*  │  /jobs/*  │  /match/*        │  │
│  └──────────────────────────────────────────────────────────┘  │
│                              │                                  │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │              Middleware & Security                       │  │
│  │  • CORS  • JWT Validation  • Input Validation           │  │
│  └──────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────┘
                              │
                ┌─────────────┼─────────────┐
                │             │             │
                ▼             ▼             ▼
    ┌──────────────┐  ┌──────────────┐  ┌──────────────┐
    │   Business   │  │   AI/ML      │  │   File       │
    │   Logic      │  │   Services   │  │   Storage    │
    │              │  │              │  │              │
    │ • Auth       │  │ • Resume     │  │ • PDF        │
    │ • CRUD       │  │   Parser     │  │ • DOCX       │
    │ • Validation │  │ • Job        │  │ • Text       │
    │              │  │   Matcher    │  │   Extract    │
    └──────────────┘  └──────────────┘  └──────────────┘
                              │
                              ▼
                    ┌──────────────────┐
                    │   PostgreSQL     │
                    │    Database      │
                    │                  │
                    │ • users          │
                    │ • resumes        │
                    │ • jobs           │
                    │ • job_matches    │
                    └──────────────────┘
```

## Data Flow Diagram

### 1. User Registration & Login Flow

```
User → Register Form → POST /auth/register → Validate Input
                                                    ↓
                                            Hash Password (Bcrypt)
                                                    ↓
                                            Save to Database
                                                    ↓
                                            Return User Data
                                                    ↓
User ← Login Form ← POST /auth/login ← Generate JWT Tokens
                                                    ↓
                                        Store Tokens in LocalStorage
```

### 2. Resume Upload & Analysis Flow

```
User → Select File → Validate (PDF/DOCX) → Upload to Server
                                                    ↓
                                            Save File to Disk
                                                    ↓
                                            Extract Text
                                            (PyPDF2/python-docx)
                                                    ↓
                                            AI Analysis
                                            • Extract Skills
                                            • Parse Education
                                            • Identify Experience
                                                    ↓
                                            Save to Database
                                                    ↓
User ← Display Results ← Return Analyzed Data
```

### 3. Job Matching Flow

```
User → Select Resume → GET /match/jobs/{id} → Fetch Resume Text
                                                    ↓
                                            Fetch All Jobs
                                                    ↓
                                            TF-IDF Vectorization
                                            (scikit-learn)
                                                    ↓
                                            Calculate Cosine Similarity
                                            (Resume vs Each Job)
                                                    ↓
                                            Rank by Score (0-100%)
                                                    ↓
                                            Save Matches to DB
                                                    ↓
User ← Display Matches ← Return Top N Matches
```

## Component Architecture

### Backend Components

```
app/
├── api/                    # API Layer
│   ├── auth.py            # Authentication endpoints
│   ├── resume.py          # Resume management
│   ├── jobs.py            # Job management
│   └── match.py           # Matching endpoints
│
├── core/                   # Core Utilities
│   ├── config.py          # Configuration management
│   ├── database.py        # Database connection
│   └── security.py        # JWT & password hashing
│
├── models/                 # Data Models
│   └── models.py          # SQLAlchemy models
│
├── schemas/                # Data Validation
│   └── schemas.py         # Pydantic schemas
│
├── services/               # Business Logic
│   ├── resume_parser.py   # Text extraction & parsing
│   └── job_matcher.py     # AI matching algorithm
│
└── main.py                 # Application entry point
```

### Frontend Components

```
src/
├── pages/                  # Page Components
│   ├── Login.js           # Login page
│   ├── Register.js        # Registration page
│   ├── Dashboard.js       # Main dashboard
│   ├── UploadResume.js    # Resume upload
│   ├── JobListings.js     # Job listings
│   └── MatchResults.js    # Match results
│
├── services/               # API Services
│   └── api.js             # API client & interceptors
│
├── App.js                  # Main app component
└── index.js                # Entry point
```

## Database Schema

```
┌─────────────────────┐
│       users         │
├─────────────────────┤
│ id (PK)             │
│ email (UNIQUE)      │
│ hashed_password     │
│ full_name           │
│ created_at          │
└─────────────────────┘
         │ 1
         │
         │ N
┌─────────────────────┐         ┌─────────────────────┐
│      resumes        │         │        jobs         │
├─────────────────────┤         ├─────────────────────┤
│ id (PK)             │         │ id (PK)             │
│ user_id (FK)        │         │ user_id (FK)        │
│ filename            │         │ title               │
│ file_path           │         │ company             │
│ extracted_text      │         │ description         │
│ skills              │         │ requirements        │
│ education           │         │ location            │
│ experience          │         │ created_at          │
│ created_at          │         └─────────────────────┘
└─────────────────────┘                  │ 1
         │ 1                             │
         │                               │
         │ N                             │ N
         └───────────┬───────────────────┘
                     │
              ┌──────────────────┐
              │   job_matches    │
              ├──────────────────┤
              │ id (PK)          │
              │ resume_id (FK)   │
              │ job_id (FK)      │
              │ match_score      │
              │ created_at       │
              └──────────────────┘
```

## AI/ML Pipeline Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    INPUT: Resume File                       │
│                    (PDF or DOCX)                            │
└─────────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────────┐
│              STEP 1: Text Extraction                        │
│  • PyPDF2 for PDF files                                     │
│  • python-docx for DOCX files                               │
│  • Extract all text content                                 │
└─────────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────────┐
│              STEP 2: Text Preprocessing                     │
│  • Convert to lowercase                                     │
│  • Remove special characters                                │
│  • Normalize whitespace                                     │
└─────────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────────┐
│              STEP 3: Feature Extraction                     │
│  • Skills: Pattern matching with keyword list               │
│  • Education: Keyword-based extraction                      │
│  • Experience: Regex pattern matching                       │
└─────────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────────┐
│              STEP 4: TF-IDF Vectorization                   │
│  • Create document-term matrix                              │
│  • Calculate term frequencies                               │
│  • Apply inverse document frequency                         │
│  • Generate feature vectors (1000 dimensions)               │
│  • Use unigrams and bigrams                                 │
└─────────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────────┐
│              STEP 5: Similarity Calculation                 │
│  • Compute cosine similarity                                │
│  • Compare resume vector with each job vector               │
│  • Formula: cos(θ) = (A·B) / (||A|| × ||B||)               │
│  • Convert to percentage (0-100%)                           │
└─────────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────────┐
│              STEP 6: Ranking & Filtering                    │
│  • Sort jobs by match score (descending)                    │
│  • Return top N matches                                     │
│  • Store results in database                                │
└─────────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────────┐
│                    OUTPUT: Ranked Job Matches               │
│                    with Similarity Scores                   │
└─────────────────────────────────────────────────────────────┘
```

## Security Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    Security Layers                          │
└─────────────────────────────────────────────────────────────┘

Layer 1: Network Security
├── CORS Configuration
├── HTTPS (Production)
└── Rate Limiting (Future)

Layer 2: Authentication
├── OAuth2 Password Flow
├── JWT Access Tokens (30 min)
├── JWT Refresh Tokens (7 days)
└── Bearer Token Authentication

Layer 3: Authorization
├── User-based access control
├── Resource ownership validation
└── Endpoint protection

Layer 4: Data Security
├── Bcrypt password hashing
├── SQL injection prevention (ORM)
├── Input validation (Pydantic)
└── File upload validation

Layer 5: Application Security
├── Environment variables for secrets
├── Secure token storage
├── Error handling without data leaks
└── Logging without sensitive data
```

## Deployment Architecture

### Docker Compose Setup

```
┌─────────────────────────────────────────────────────────────┐
│                    Docker Host                              │
│                                                             │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  Frontend Container (Port 3000)                      │  │
│  │  • React App                                         │  │
│  │  • Nginx Web Server                                  │  │
│  │  • Static file serving                               │  │
│  └──────────────────────────────────────────────────────┘  │
│                          │                                  │
│                          │ HTTP                             │
│                          ▼                                  │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  Backend Container (Port 8000)                       │  │
│  │  • FastAPI Application                               │  │
│  │  • Uvicorn ASGI Server                               │  │
│  │  • Python 3.11                                       │  │
│  │  • AI/ML Libraries                                   │  │
│  └──────────────────────────────────────────────────────┘  │
│                          │                                  │
│                          │ PostgreSQL Protocol              │
│                          ▼                                  │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  Database Container (Port 5432)                      │  │
│  │  • PostgreSQL 15                                     │  │
│  │  • Persistent Volume                                 │  │
│  │  • Data Storage                                      │  │
│  └──────────────────────────────────────────────────────┘  │
│                                                             │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  Volumes                                             │  │
│  │  • postgres_data (Database)                          │  │
│  │  • resume_uploads (File Storage)                     │  │
│  └──────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
```

## Request/Response Flow

### Example: Job Matching Request

```
1. User Action
   └─> Click "Find Matches" button

2. Frontend (React)
   └─> GET /match/jobs/1?top_n=10
       Headers: Authorization: Bearer <token>

3. API Gateway (FastAPI)
   └─> Validate JWT token
       └─> Extract user from token
           └─> Check authorization

4. Business Logic
   └─> Fetch resume (ID=1) from database
       └─> Verify resume belongs to user
           └─> Fetch all jobs from database

5. AI Service (Job Matcher)
   └─> Extract resume text
       └─> Create TF-IDF vectors
           └─> Calculate cosine similarity
               └─> Rank by score
                   └─> Return top 10 matches

6. Database
   └─> Save match results
       └─> Update job_matches table

7. API Response
   └─> Return JSON with matches
       └─> Status: 200 OK
           └─> Body: [{job_id, title, company, score}, ...]

8. Frontend Display
   └─> Render match cards
       └─> Color-code by score
           └─> Show match percentage
```

## Technology Stack Diagram

```
┌─────────────────────────────────────────────────────────────┐
│                    FRONTEND STACK                           │
├─────────────────────────────────────────────────────────────┤
│  React 18          │  Modern UI library                     │
│  React Router 6    │  Client-side routing                   │
│  Axios             │  HTTP client                           │
│  CSS-in-JS         │  Component styling                     │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│                    BACKEND STACK                            │
├─────────────────────────────────────────────────────────────┤
│  FastAPI           │  Modern Python web framework           │
│  Uvicorn           │  ASGI server                           │
│  SQLAlchemy        │  ORM for database                      │
│  Pydantic          │  Data validation                       │
│  python-jose       │  JWT implementation                    │
│  passlib           │  Password hashing                      │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│                    AI/ML STACK                              │
├─────────────────────────────────────────────────────────────┤
│  spaCy             │  NLP library                           │
│  scikit-learn      │  ML algorithms                         │
│  PyPDF2            │  PDF text extraction                   │
│  python-docx       │  DOCX text extraction                  │
│  NumPy             │  Numerical computing                   │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│                    DATABASE STACK                           │
├─────────────────────────────────────────────────────────────┤
│  PostgreSQL 15     │  Relational database                   │
│  psycopg2          │  PostgreSQL adapter                    │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│                    DEVOPS STACK                             │
├─────────────────────────────────────────────────────────────┤
│  Docker            │  Containerization                      │
│  Docker Compose    │  Multi-container orchestration         │
│  Nginx             │  Web server & reverse proxy            │
└─────────────────────────────────────────────────────────────┘
```

This architecture provides:
- ✅ Scalability
- ✅ Security
- ✅ Maintainability
- ✅ Performance
- ✅ Modularity
- ✅ Testability
