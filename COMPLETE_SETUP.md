# 🚀 COMPLETE SETUP GUIDE

## Step-by-Step Instructions

### STEP 1: Create Database
Open **pgAdmin** or **SQL Shell (psql)** and run:
```sql
CREATE DATABASE resume_analyzer;
```

### STEP 2: Run Migration (Create Tables)
Double-click: **`RUN_MIGRATION.bat`**

Or in Command Prompt:
```cmd
cd "d:\ai ml mini project"
RUN_MIGRATION.bat
```

This creates all tables:
- ✅ users
- ✅ resumes
- ✅ jobs
- ✅ job_matches

### STEP 3: Load Sample Data (Optional)
```cmd
cd "d:\ai ml mini project\backend"
venv\Scripts\python.exe seed_data.py
```

Sample login:
- Email: `admin@example.com`
- Password: `admin123`

### STEP 4: Start Backend
Double-click: **`START_BACKEND.bat`**

Backend at: http://localhost:8000

### STEP 5: Start Frontend (Optional)
Install Node.js, then double-click: **`START_FRONTEND.bat`**

Frontend at: http://localhost:3000

---

## 🎯 Quick Summary

```cmd
1. Create database in pgAdmin
2. RUN_MIGRATION.bat
3. START_BACKEND.bat
4. Visit http://localhost:8000/docs
```

---

**That's it! Your database will be ready with all tables.** ✅
