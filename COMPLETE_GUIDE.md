# 🚀 COMPLETE SETUP GUIDE - HTML/CSS/JavaScript Frontend

## ✅ What's Ready:
- ✅ Backend (Python + FastAPI)
- ✅ Frontend (HTML + CSS + JavaScript)
- ✅ Database (PostgreSQL with all tables)
- ✅ Separate servers for frontend and backend

---

## 📝 STEPS TO RUN:

### STEP 1: Start Backend Server
Open Command Prompt #1:
```cmd
cd "d:\ai ml mini project"
START_BACKEND.bat
```

Wait for: "Application startup complete"
Backend runs at: **http://localhost:8000**

---

### STEP 2: Start Frontend Server
Open Command Prompt #2 (NEW WINDOW):
```cmd
cd "d:\ai ml mini project"
RUN_FRONTEND.bat
```

Frontend runs at: **http://localhost:3000**

---

### STEP 3: Open Browser
Go to: **http://localhost:3000**

---

## 🎯 QUICK SUMMARY:

```
Terminal 1: START_BACKEND.bat  → http://localhost:8000
Terminal 2: RUN_FRONTEND.bat   → http://localhost:3000
Browser:    http://localhost:3000
```

---

## 📊 Features Available:

✅ **Register/Login** - User authentication
✅ **Dashboard** - Statistics overview
✅ **Upload Resume** - PDF/DOCX with AI analysis
✅ **Job Listings** - Browse and post jobs
✅ **AI Matching** - Match resumes to jobs with scores

---

## 🎨 Technology Stack:

### Backend (Port 8000):
- Python 3.12
- FastAPI
- PostgreSQL
- spaCy (AI/ML)
- scikit-learn (TF-IDF)

### Frontend (Port 3000):
- HTML5
- CSS3
- Vanilla JavaScript
- Python HTTP Server

---

## ⚠️ Troubleshooting:

### "Connection failed" error:
→ Make sure backend is running at http://localhost:8000

### Port already in use:
```cmd
# Kill process on port 3000
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Kill process on port 8000
netstat -ano | findstr :8000
taskkill /PID <PID> /F
```

### Backend not responding:
1. Check if backend is running
2. Visit http://localhost:8000/docs
3. Restart backend: `START_BACKEND.bat`

---

## 🎓 How to Use:

### 1. Register Account
- Click "Register"
- Enter email, password, name
- Click "Register"

### 2. Login
- Enter your credentials
- Click "Login"

### 3. Upload Resume
- Click "Upload Resume"
- Select PDF or DOCX file
- View AI analysis results

### 4. Post Jobs
- Click "Job Listings"
- Click "+ Post Job"
- Fill in job details
- Click "Post Job"

### 5. Find Matches
- Click "AI Matches"
- Select your resume
- View matching jobs with scores

---

## 📈 Match Score Guide:

- **90-100%** 🟢 Excellent match
- **70-89%**  🟡 Good match
- **50-69%**  🟠 Fair match
- **Below 50%** 🔴 Poor match

---

## 🛑 To Stop:

Press `Ctrl+C` in both Command Prompt windows

---

## 📁 Project Structure:

```
ai-ml-mini-project/
├── backend/
│   ├── app/              # Backend code
│   └── venv/             # Python environment
├── frontend/
│   ├── index.html        # Main HTML
│   ├── style.css         # Styles
│   └── app.js            # JavaScript logic
├── START_BACKEND.bat     # Start backend
├── RUN_FRONTEND.bat      # Start frontend
└── run_frontend.py       # Frontend server
```

---

## ✅ READY TO USE!

**Just run these 2 commands in separate terminals:**

1. `START_BACKEND.bat`
2. `RUN_FRONTEND.bat`

Then open: **http://localhost:3000**

🎉 **Enjoy your AI Resume Analyzer!**
