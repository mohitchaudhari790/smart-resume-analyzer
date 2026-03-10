# ✅ Database Configuration Updated!

## Your PostgreSQL Credentials
- Username: `postgre`
- Password: `postgre`
- Database: `resume_analyzer`

## Create Database (Choose One Method)

### Method 1: Using pgAdmin (GUI)
1. Open **pgAdmin**
2. Connect with username: `postgre`, password: `postgre`
3. Right-click "Databases" → Create → Database
4. Name: `resume_analyzer`
5. Click Save

### Method 2: Using SQL Shell (psql)
1. Open **SQL Shell (psql)** from Start Menu
2. Press Enter for Server, Database, Port, Username
3. Enter password: `postgre`
4. Run: `CREATE DATABASE resume_analyzer;`

### Method 3: Using Command Prompt
```cmd
"C:\Program Files\PostgreSQL\16\bin\psql.exe" -U postgre -c "CREATE DATABASE resume_analyzer;"
```
(Adjust path if PostgreSQL version is different)

---

## ✅ After Creating Database, Start Backend:

```cmd
cd "d:\ai ml mini project\backend"
venv\Scripts\python.exe -m uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

Backend will be at: **http://localhost:8000**
API Docs at: **http://localhost:8000/docs**

---

## 🎯 Quick Test

Once backend starts, visit: http://localhost:8000/docs
You can test all API endpoints directly!

---

**Configuration is ready! Just create the database and start the backend.** 🚀
