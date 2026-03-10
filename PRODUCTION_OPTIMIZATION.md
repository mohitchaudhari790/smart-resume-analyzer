# 🚀 PRODUCTION OPTIMIZATION GUIDE

## 📋 TABLE OF CONTENTS
1. [Backend Optimization](#backend-optimization)
2. [Frontend Optimization](#frontend-optimization)
3. [Database Optimization](#database-optimization)
4. [Security Hardening](#security-hardening)
5. [Performance & Scalability](#performance--scalability)
6. [Monitoring & Logging](#monitoring--logging)
7. [Deployment](#deployment)
8. [CI/CD Pipeline](#cicd-pipeline)

---

## 🔧 BACKEND OPTIMIZATION

### 1. **Environment Configuration**

Create production `.env`:
```bash
# Production settings
DATABASE_URL=postgresql://user:pass@prod-db:5432/resume_analyzer
SECRET_KEY=<generate-with-openssl-rand-hex-32>
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=15  # Shorter for production
REFRESH_TOKEN_EXPIRE_DAYS=7
ENVIRONMENT=production
DEBUG=False
ALLOWED_HOSTS=yourdomain.com,www.yourdomain.com
```

### 2. **Add Gunicorn for Production**

Update `requirements.txt`:
```
gunicorn==21.2.0
uvicorn[standard]==0.24.0
```

Create `gunicorn_config.py`:
```python
import multiprocessing

bind = "0.0.0.0:8080"
workers = multiprocessing.cpu_count() * 2 + 1
worker_class = "uvicorn.workers.UvicornWorker"
keepalive = 120
timeout = 120
max_requests = 1000
max_requests_jitter = 50
accesslog = "/var/log/gunicorn/access.log"
errorlog = "/var/log/gunicorn/error.log"
loglevel = "info"
```

### 3. **Add Caching with Redis**

Install:
```bash
pip install redis aioredis
```

Create `backend/app/core/cache.py`:
```python
import redis
from functools import wraps
import json

redis_client = redis.Redis(
    host='localhost',
    port=6379,
    db=0,
    decode_responses=True
)

def cache_result(expire=300):
    def decorator(func):
        @wraps(func)
        async def wrapper(*args, **kwargs):
            cache_key = f"{func.__name__}:{str(args)}:{str(kwargs)}"
            cached = redis_client.get(cache_key)
            if cached:
                return json.loads(cached)
            result = await func(*args, **kwargs)
            redis_client.setex(cache_key, expire, json.dumps(result))
            return result
        return wrapper
    return decorator
```

### 4. **Add Rate Limiting**

Install:
```bash
pip install slowapi
```

Update `backend/app/main.py`:
```python
from slowapi import Limiter, _rate_limit_exceeded_handler
from slowapi.util import get_remote_address
from slowapi.errors import RateLimitExceeded

limiter = Limiter(key_func=get_remote_address)
app.state.limiter = limiter
app.add_exception_handler(RateLimitExceeded, _rate_limit_exceeded_handler)

# Apply to routes
@app.get("/api/data")
@limiter.limit("10/minute")
async def get_data(request: Request):
    pass
```

### 5. **Database Connection Pooling**

Update `backend/app/core/database.py`:
```python
from sqlalchemy import create_engine
from sqlalchemy.pool import QueuePool

engine = create_engine(
    DATABASE_URL,
    poolclass=QueuePool,
    pool_size=20,
    max_overflow=40,
    pool_pre_ping=True,
    pool_recycle=3600,
    echo=False  # Disable SQL logging in production
)
```

### 6. **Async File Processing**

Update `backend/app/api/resume.py`:
```python
from fastapi import BackgroundTasks

@router.post("/upload")
async def upload_resume(
    file: UploadFile,
    background_tasks: BackgroundTasks,
    db: Session = Depends(get_db)
):
    # Save file immediately
    file_path = save_file(file)
    
    # Process in background
    background_tasks.add_task(process_resume, file_path, db)
    
    return {"message": "Upload successful, processing..."}
```

### 7. **Add Health Checks**

```python
@app.get("/health")
async def health_check(db: Session = Depends(get_db)):
    try:
        db.execute("SELECT 1")
        return {
            "status": "healthy",
            "database": "connected",
            "timestamp": datetime.utcnow()
        }
    except Exception as e:
        raise HTTPException(status_code=503, detail="Service unavailable")
```

### 8. **Error Handling & Logging**

Create `backend/app/core/logging_config.py`:
```python
import logging
from logging.handlers import RotatingFileHandler

def setup_logging():
    logger = logging.getLogger("app")
    logger.setLevel(logging.INFO)
    
    handler = RotatingFileHandler(
        "logs/app.log",
        maxBytes=10485760,  # 10MB
        backupCount=10
    )
    
    formatter = logging.Formatter(
        '%(asctime)s - %(name)s - %(levelname)s - %(message)s'
    )
    handler.setFormatter(formatter)
    logger.addHandler(handler)
    
    return logger
```

---

## ⚛️ FRONTEND OPTIMIZATION

### 1. **Code Splitting & Lazy Loading**

Update `frontend/src/App.js`:
```javascript
import React, { lazy, Suspense } from 'react';

const Dashboard = lazy(() => import('./pages/Dashboard'));
const UploadResume = lazy(() => import('./pages/UploadResume'));
const JobListings = lazy(() => import('./pages/JobListings'));

function App() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <Routes>
        <Route path="/dashboard" element={<Dashboard />} />
        {/* ... */}
      </Routes>
    </Suspense>
  );
}
```

### 2. **Build Optimization**

Create `frontend/.env.production`:
```
REACT_APP_API_URL=https://api.yourdomain.com
GENERATE_SOURCEMAP=false
INLINE_RUNTIME_CHUNK=false
```

Update `package.json`:
```json
{
  "scripts": {
    "build": "react-scripts build",
    "build:analyze": "npm run build && npx source-map-explorer 'build/static/js/*.js'"
  }
}
```

### 3. **Add Service Worker (PWA)**

```bash
npm install workbox-webpack-plugin
```

Create `frontend/src/serviceWorker.js`:
```javascript
export function register() {
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('/service-worker.js');
    });
  }
}
```

### 4. **Image Optimization**

```bash
npm install react-lazy-load-image-component
```

```javascript
import { LazyLoadImage } from 'react-lazy-load-image-component';

<LazyLoadImage
  src={imageUrl}
  alt="Resume"
  effect="blur"
  placeholderSrc={placeholderUrl}
/>
```

### 5. **API Request Optimization**

Create `frontend/src/hooks/useCache.js`:
```javascript
import { useState, useEffect } from 'react';

export function useCache(key, fetcher, ttl = 300000) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const cached = localStorage.getItem(key);
    const timestamp = localStorage.getItem(`${key}_timestamp`);
    
    if (cached && timestamp && Date.now() - timestamp < ttl) {
      setData(JSON.parse(cached));
      setLoading(false);
      return;
    }

    fetcher().then(result => {
      localStorage.setItem(key, JSON.stringify(result));
      localStorage.setItem(`${key}_timestamp`, Date.now());
      setData(result);
      setLoading(false);
    });
  }, [key]);

  return { data, loading };
}
```

### 6. **Bundle Size Reduction**

```bash
# Analyze bundle
npm run build:analyze

# Remove unused dependencies
npm install depcheck -g
depcheck

# Use production builds
npm install --production
```

---

## 🗄️ DATABASE OPTIMIZATION

### 1. **Add Indexes**

Create `backend/migrations/add_indexes.sql`:
```sql
-- User table
CREATE INDEX idx_users_email ON users(email);

-- Resume table
CREATE INDEX idx_resumes_user_id ON resumes(user_id);
CREATE INDEX idx_resumes_created_at ON resumes(created_at DESC);

-- Jobs table
CREATE INDEX idx_jobs_created_at ON jobs(created_at DESC);
CREATE INDEX idx_jobs_title ON jobs(title);

-- Job matches
CREATE INDEX idx_job_matches_resume_id ON job_matches(resume_id);
CREATE INDEX idx_job_matches_score ON job_matches(match_score DESC);

-- Full-text search
CREATE INDEX idx_jobs_description_fts ON jobs USING gin(to_tsvector('english', description));
```

### 2. **Query Optimization**

```python
# Use select_related for foreign keys
resumes = db.query(Resume).options(
    selectinload(Resume.user)
).all()

# Pagination
def get_jobs(skip: int = 0, limit: int = 20):
    return db.query(Job).offset(skip).limit(limit).all()

# Avoid N+1 queries
jobs_with_matches = db.query(Job).options(
    selectinload(Job.matches)
).all()
```

### 3. **Database Backup**

Create `backup_db.sh`:
```bash
#!/bin/bash
DATE=$(date +%Y%m%d_%H%M%S)
pg_dump -U postgres resume_analyzer > backups/backup_$DATE.sql
# Keep only last 7 days
find backups/ -name "*.sql" -mtime +7 -delete
```

### 4. **Read Replicas**

```python
# Master for writes
MASTER_DB = "postgresql://user:pass@master:5432/db"

# Replica for reads
REPLICA_DB = "postgresql://user:pass@replica:5432/db"

def get_read_db():
    return create_engine(REPLICA_DB)

def get_write_db():
    return create_engine(MASTER_DB)
```

---

## 🔒 SECURITY HARDENING

### 1. **HTTPS Only**

```python
# Force HTTPS
from fastapi.middleware.httpsredirect import HTTPSRedirectMiddleware
app.add_middleware(HTTPSRedirectMiddleware)
```

### 2. **Security Headers**

```python
from fastapi.middleware.trustedhost import TrustedHostMiddleware

app.add_middleware(
    TrustedHostMiddleware,
    allowed_hosts=["yourdomain.com", "*.yourdomain.com"]
)

@app.middleware("http")
async def add_security_headers(request, call_next):
    response = await call_next(request)
    response.headers["X-Content-Type-Options"] = "nosniff"
    response.headers["X-Frame-Options"] = "DENY"
    response.headers["X-XSS-Protection"] = "1; mode=block"
    response.headers["Strict-Transport-Security"] = "max-age=31536000"
    return response
```

### 3. **Input Validation**

```python
from pydantic import validator, EmailStr

class UserCreate(BaseModel):
    email: EmailStr
    password: str
    
    @validator('password')
    def password_strength(cls, v):
        if len(v) < 8:
            raise ValueError('Password must be at least 8 characters')
        if not any(c.isupper() for c in v):
            raise ValueError('Password must contain uppercase')
        if not any(c.isdigit() for c in v):
            raise ValueError('Password must contain digit')
        return v
```

### 4. **SQL Injection Prevention**

```python
# Always use parameterized queries
db.query(User).filter(User.email == email).first()  # ✅ Safe

# Never use string formatting
db.execute(f"SELECT * FROM users WHERE email = '{email}'")  # ❌ Dangerous
```

### 5. **File Upload Security**

```python
ALLOWED_EXTENSIONS = {'.pdf', '.docx'}
MAX_FILE_SIZE = 10 * 1024 * 1024  # 10MB

def validate_file(file: UploadFile):
    # Check extension
    ext = os.path.splitext(file.filename)[1].lower()
    if ext not in ALLOWED_EXTENSIONS:
        raise HTTPException(400, "Invalid file type")
    
    # Check size
    file.file.seek(0, 2)
    size = file.file.tell()
    file.file.seek(0)
    if size > MAX_FILE_SIZE:
        raise HTTPException(400, "File too large")
    
    # Scan for malware (optional)
    # Use ClamAV or similar
```

### 6. **Environment Variables**

```python
# Never commit secrets
# Use environment variables or secret managers

from pydantic import BaseSettings

class Settings(BaseSettings):
    database_url: str
    secret_key: str
    
    class Config:
        env_file = ".env"
        env_file_encoding = "utf-8"

settings = Settings()
```

---

## ⚡ PERFORMANCE & SCALABILITY

### 1. **Load Balancing**

Create `nginx.conf`:
```nginx
upstream backend {
    least_conn;
    server backend1:8080;
    server backend2:8080;
    server backend3:8080;
}

server {
    listen 80;
    server_name api.yourdomain.com;
    
    location / {
        proxy_pass http://backend;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }
}
```

### 2. **CDN for Static Assets**

```javascript
// Use CDN URLs
const CDN_URL = process.env.REACT_APP_CDN_URL;

<img src={`${CDN_URL}/images/logo.png`} />
```

### 3. **Database Connection Pooling**

```python
# PgBouncer configuration
[databases]
resume_analyzer = host=localhost port=5432 dbname=resume_analyzer

[pgbouncer]
pool_mode = transaction
max_client_conn = 1000
default_pool_size = 25
```

### 4. **Horizontal Scaling**

```yaml
# docker-compose.prod.yml
version: '3.8'
services:
  backend:
    image: resume-analyzer-backend
    deploy:
      replicas: 3
      resources:
        limits:
          cpus: '0.5'
          memory: 512M
```

### 5. **Caching Strategy**

```
Browser Cache (1 day)
  ↓
CDN Cache (1 week)
  ↓
Redis Cache (5 min)
  ↓
Database
```

---

## 📊 MONITORING & LOGGING

### 1. **Application Monitoring**

Install Sentry:
```bash
pip install sentry-sdk
```

```python
import sentry_sdk

sentry_sdk.init(
    dsn="your-sentry-dsn",
    traces_sample_rate=1.0,
    environment="production"
)
```

### 2. **Performance Monitoring**

```python
from prometheus_client import Counter, Histogram
import time

REQUEST_COUNT = Counter('http_requests_total', 'Total HTTP requests')
REQUEST_LATENCY = Histogram('http_request_duration_seconds', 'HTTP request latency')

@app.middleware("http")
async def monitor_requests(request, call_next):
    REQUEST_COUNT.inc()
    start_time = time.time()
    response = await call_next(request)
    REQUEST_LATENCY.observe(time.time() - start_time)
    return response
```

### 3. **Logging**

```python
import structlog

logger = structlog.get_logger()

@app.post("/upload")
async def upload_resume(file: UploadFile):
    logger.info("resume_upload_started", filename=file.filename)
    try:
        result = process_resume(file)
        logger.info("resume_upload_completed", filename=file.filename)
        return result
    except Exception as e:
        logger.error("resume_upload_failed", filename=file.filename, error=str(e))
        raise
```

### 4. **Health Checks**

```python
@app.get("/health/liveness")
async def liveness():
    return {"status": "alive"}

@app.get("/health/readiness")
async def readiness(db: Session = Depends(get_db)):
    try:
        db.execute("SELECT 1")
        return {"status": "ready", "database": "connected"}
    except:
        raise HTTPException(503, "Not ready")
```

---

## 🚢 DEPLOYMENT

### 1. **Docker Production Build**

Create `Dockerfile.prod`:
```dockerfile
# Backend
FROM python:3.11-slim

WORKDIR /app

# Install dependencies
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# Copy app
COPY . .

# Run with gunicorn
CMD ["gunicorn", "-c", "gunicorn_config.py", "app.main:app"]
```

```dockerfile
# Frontend
FROM node:18-alpine AS build

WORKDIR /app
COPY package*.json ./
RUN npm ci --production
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=build /app/build /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

### 2. **Docker Compose Production**

```yaml
version: '3.8'

services:
  db:
    image: postgres:15
    volumes:
      - postgres_data:/var/lib/postgresql/data
    environment:
      POSTGRES_PASSWORD: ${DB_PASSWORD}
    restart: always

  redis:
    image: redis:7-alpine
    restart: always

  backend:
    build:
      context: ./backend
      dockerfile: Dockerfile.prod
    environment:
      DATABASE_URL: ${DATABASE_URL}
      SECRET_KEY: ${SECRET_KEY}
    depends_on:
      - db
      - redis
    restart: always

  frontend:
    build:
      context: ./frontend
      dockerfile: Dockerfile.prod
    ports:
      - "80:80"
      - "443:443"
    depends_on:
      - backend
    restart: always

volumes:
  postgres_data:
```

### 3. **Environment Management**

```bash
# .env.production
DATABASE_URL=postgresql://user:pass@db:5432/resume_analyzer
SECRET_KEY=<generate-secure-key>
REDIS_URL=redis://redis:6379
SENTRY_DSN=<your-sentry-dsn>
```

---

## 🔄 CI/CD PIPELINE

### 1. **GitHub Actions**

Create `.github/workflows/deploy.yml`:
```yaml
name: Deploy to Production

on:
  push:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      
      - name: Run tests
        run: |
          cd backend
          pip install -r requirements.txt
          pytest
      
      - name: Frontend tests
        run: |
          cd frontend
          npm install
          npm test

  deploy:
    needs: test
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      
      - name: Deploy to server
        uses: appleboy/ssh-action@master
        with:
          host: ${{ secrets.HOST }}
          username: ${{ secrets.USERNAME }}
          key: ${{ secrets.SSH_KEY }}
          script: |
            cd /app
            git pull
            docker-compose -f docker-compose.prod.yml up -d --build
```

### 2. **Pre-deployment Checklist**

```bash
# Run before deployment
./scripts/pre-deploy.sh
```

```bash
#!/bin/bash
# pre-deploy.sh

echo "Running pre-deployment checks..."

# Run tests
pytest backend/tests/
npm test --prefix frontend

# Check for secrets
git secrets --scan

# Build Docker images
docker-compose -f docker-compose.prod.yml build

# Database migrations
python backend/manage.py migrate

echo "Pre-deployment checks complete!"
```

---

## 📈 PERFORMANCE BENCHMARKS

### Target Metrics:
- **API Response Time**: < 200ms (p95)
- **Page Load Time**: < 2s
- **Time to Interactive**: < 3s
- **Database Query Time**: < 50ms
- **Uptime**: 99.9%
- **Error Rate**: < 0.1%

### Tools:
- **Backend**: Locust, Apache Bench
- **Frontend**: Lighthouse, WebPageTest
- **Database**: pg_stat_statements
- **Monitoring**: Grafana, Prometheus

---

## ✅ PRODUCTION CHECKLIST

- [ ] Environment variables configured
- [ ] HTTPS enabled
- [ ] Database backups automated
- [ ] Monitoring & logging setup
- [ ] Error tracking (Sentry)
- [ ] Rate limiting enabled
- [ ] CORS configured properly
- [ ] Security headers added
- [ ] File upload validation
- [ ] Database indexes created
- [ ] Caching implemented
- [ ] Load balancing configured
- [ ] Health checks working
- [ ] CI/CD pipeline setup
- [ ] Documentation updated
- [ ] Performance tested
- [ ] Security audit completed

---

## 🎯 QUICK WINS FOR PRODUCTION

1. **Enable Gzip Compression** (5 min)
2. **Add Redis Caching** (30 min)
3. **Setup Sentry** (15 min)
4. **Add Database Indexes** (20 min)
5. **Enable HTTPS** (30 min)
6. **Setup Health Checks** (15 min)
7. **Add Rate Limiting** (20 min)
8. **Optimize Images** (30 min)
9. **Code Splitting** (45 min)
10. **Setup Monitoring** (1 hour)

**Total: ~4 hours for major improvements!**

