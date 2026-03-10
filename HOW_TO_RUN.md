# 🎯 HOW TO RUN THIS PROJECT

## ✅ What You Need (Install First)

1. **Python 3.11+** → https://www.python.org/downloads/
2. **Node.js 18+** → https://nodejs.org/
3. **PostgreSQL 15+** → https://www.postgresql.org/download/windows/

---

## 🚀 EASIEST WAY (3 Commands)

### 1️⃣ Create Database
```cmd
psql -U postgres
CREATE DATABASE resume_analyzer;
\q
```

### 2️⃣ Start Backend (Command Prompt #1)
```cmd
cd "d:\ai ml mini project"
run-backend.bat
```

### 3️⃣ Start Frontend (Command Prompt #2 - NEW WINDOW)
```cmd
cd "d:\ai ml mini project"
run-frontend.bat
```

### ✨ Done! Open Browser
- **http://localhost:3000** ← Use this!
- http://localhost:8000/docs ← API Documentation

---

## 📋 MANUAL WAY (If Scripts Don't Work)

### Backend Setup:
```cmd
cd "d:\ai ml mini project\backend"
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
python -m spacy download en_core_web_sm
python -m uvicorn app.main:app --reload
```

### Frontend Setup (NEW Command Prompt):
```cmd
cd "d:\ai ml mini project\frontend"
npm install
npm start
```

---

## 🎁 Load Sample Data (Optional)

```cmd
cd "d:\ai ml mini project\backend"
venv\Scripts\activate
python seed_data.py
```

**Login with:**
- Email: `admin@example.com`
- Password: `admin123`

---

## ❌ Common Issues

### "Python not found"
→ Reinstall Python, check "Add to PATH"

### "npm not found"
→ Reinstall Node.js, restart Command Prompt

### "Database connection error"
→ Check PostgreSQL is running in Windows Services

### "Port already in use"
```cmd
netstat -ano | findstr :8000
taskkill /PID <NUMBER> /F
```

---

## 🛑 Stop the Application

Press `Ctrl+C` in both Command Prompt windows

---

## 📚 Full Documentation

- **[QUICKSTART.md](QUICKSTART.md)** ← Detailed guide
- **[RUN_LOCALLY.md](RUN_LOCALLY.md)** ← Step-by-step
- **[GETTING_STARTED.md](GETTING_STARTED.md)** ← Usage guide

---

## ✅ Quick Check

```cmd
python --version    # Should be 3.11+
node --version      # Should be 18+
psql --version      # Should be 15+
```

---

**That's it! Run the 3 commands above and you're done!** 🎉
