# 🚀 MANUAL COMMANDS TO RUN FRONTEND

## ✅ STEP-BY-STEP COMMANDS

### Step 1: Open Command Prompt
Press `Win + R`, type `cmd`, press Enter

### Step 2: Navigate to Frontend Directory
```cmd
cd "d:\ai ml mini project\frontend"
```

### Step 3: Start React Development Server
```cmd
npm start
```

**Wait for:** "Compiled successfully!"

### Step 4: Open Browser
```
http://localhost:3000
```

---

## 🔧 IF PORT 3000 IS BUSY

### Option 1: Kill Process on Port 3000
```cmd
netstat -ano | findstr :3000
```
Note the PID (last column), then:
```cmd
taskkill /F /PID <PID_NUMBER>
```

### Option 2: Use Different Port
```cmd
set PORT=3001 && npm start
```
Then open: http://localhost:3001

---

## 🐛 IF NPM START FAILS

### Check Node.js is Installed
```cmd
node --version
npm --version
```

### Reinstall Dependencies
```cmd
cd "d:\ai ml mini project\frontend"
rmdir /s /q node_modules
del package-lock.json
npm install
npm start
```

### Clear Cache
```cmd
npm cache clean --force
npm install
npm start
```

---

## 📋 COMPLETE STARTUP SEQUENCE

### Terminal 1 - Backend
```cmd
cd "d:\ai ml mini project\backend"
venv\Scripts\activate
python -m uvicorn app.main:app --reload --port 8080
```

### Terminal 2 - Frontend (NEW WINDOW)
```cmd
cd "d:\ai ml mini project\frontend"
npm start
```

---

## ✅ VERIFY IT'S RUNNING

### Check Port 3000
```cmd
netstat -ano | findstr :3000
```
Should show: `LISTENING`

### Check in Browser
```
http://localhost:3000
```

### Check Backend
```
http://localhost:8080/docs
```

---

## 🚨 COMMON ERRORS & FIXES

### Error: "Something is already running on port 3000"
**Fix:**
```cmd
netstat -ano | findstr :3000
taskkill /F /PID <PID>
npm start
```

### Error: "npm not found"
**Fix:** Install Node.js from https://nodejs.org/

### Error: "Module not found"
**Fix:**
```cmd
npm install
npm start
```

### Error: "ENOSPC: System limit"
**Fix:**
```cmd
npm cache clean --force
npm start
```

### Error: Blank page in browser
**Fix:**
1. Check browser console (F12)
2. Look for errors
3. Make sure backend is running on port 8080

---

## 🎯 QUICK COMMANDS

**Start Frontend:**
```cmd
cd "d:\ai ml mini project\frontend" && npm start
```

**Start Backend:**
```cmd
cd "d:\ai ml mini project\backend" && venv\Scripts\activate && uvicorn app.main:app --reload --port 8080
```

**Kill Port 3000:**
```cmd
for /f "tokens=5" %a in ('netstat -ano ^| findstr :3000') do taskkill /F /PID %a
```

**Restart Everything:**
```cmd
cd "d:\ai ml mini project\frontend"
taskkill /F /IM node.exe
npm start
```

---

## 📞 STILL NOT WORKING?

### Check These:

1. **Node.js installed?**
   ```cmd
   node --version
   ```
   Should show: v18.x.x or higher

2. **Dependencies installed?**
   ```cmd
   cd "d:\ai ml mini project\frontend"
   dir node_modules
   ```
   Should show folders

3. **Port 3000 free?**
   ```cmd
   netstat -ano | findstr :3000
   ```
   Should show nothing or LISTENING

4. **Backend running?**
   ```cmd
   netstat -ano | findstr :8080
   ```
   Should show LISTENING

---

## ✅ SUCCESS CHECKLIST

- [ ] Node.js installed (v18+)
- [ ] In frontend directory
- [ ] Dependencies installed (node_modules exists)
- [ ] Port 3000 is free
- [ ] Backend running on port 8080
- [ ] Ran `npm start`
- [ ] Saw "Compiled successfully!"
- [ ] Browser opened to http://localhost:3000

---

## 🎉 WORKING COMMANDS

Copy and paste these in order:

```cmd
REM Terminal 1 - Backend
cd "d:\ai ml mini project\backend"
venv\Scripts\activate
uvicorn app.main:app --reload --port 8080
```

```cmd
REM Terminal 2 - Frontend (NEW WINDOW)
cd "d:\ai ml mini project\frontend"
npm start
```

**Then open:** http://localhost:3000

