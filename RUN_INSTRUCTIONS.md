# ✅ FIXED - PORT CHANGED TO 5000

## 🚀 RUN THESE 2 COMMANDS:

### Terminal 1: Start Backend
```cmd
START_BACKEND.bat
```
Backend: **http://localhost:8000**

### Terminal 2: Start Frontend (NEW WINDOW)
```cmd
RUN_FRONTEND.bat
```
Frontend: **http://localhost:5000**

---

## 🌐 OPEN IN BROWSER:
**http://localhost:5000**

---

## ⚠️ If Port 5000 is Also Busy:

Kill the process:
```cmd
netstat -ano | findstr :5000
taskkill /PID <PID> /F
```

Then run `RUN_FRONTEND.bat` again.

---

**Frontend now runs on port 5000!** ✅
