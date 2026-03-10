# ❌ Frontend Issue - Node.js Not Installed

## Problem
"Can't reach this page" means Node.js is not installed or frontend didn't start.

## Solution

### Step 1: Install Node.js
1. Download: https://nodejs.org/en/download/
2. Choose "Windows Installer (.msi)"
3. Install with default settings
4. **Restart Command Prompt** (important!)

### Step 2: Verify Installation
Open NEW Command Prompt:
```cmd
node --version
npm --version
```

Should show version numbers.

### Step 3: Install Frontend Dependencies
```cmd
cd "d:\ai ml mini project\frontend"
npm install
```

Wait for installation to complete (may take 2-3 minutes).

### Step 4: Start Frontend
```cmd
npm start
```

Browser will open automatically at: http://localhost:3000

---

## 🎯 Quick Fix

1. Install Node.js from: https://nodejs.org/
2. Restart Command Prompt
3. Run:
```cmd
cd "d:\ai ml mini project\frontend"
npm install
npm start
```

---

## ⚠️ If Still Not Working

### Check Backend is Running
Backend must be running first!
```cmd
cd "d:\ai ml mini project"
START_BACKEND.bat
```

### Check Port 3000
If port 3000 is busy:
```cmd
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

---

## 📝 Alternative: Use Backend API Only

Don't want to install Node.js? Use backend directly:

1. Start backend: `START_BACKEND.bat`
2. Visit: **http://localhost:8000/docs**
3. Test all features from Swagger UI!

---

**Install Node.js and restart Command Prompt!** 🚀
