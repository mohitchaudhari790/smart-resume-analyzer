# 🔧 LOGIN TROUBLESHOOTING GUIDE

## Issue: Login not working with correct credentials

### ✅ QUICK FIX STEPS:

#### 1. Check Backend is Running
```cmd
# Open Command Prompt and run:
cd "d:\ai ml mini project"
START_BACKEND.bat
```

**Expected output:**
```
INFO:     Uvicorn running on http://127.0.0.1:8080
INFO:     Application startup complete.
```

#### 2. Check Frontend is Running
```cmd
# Open NEW Command Prompt and run:
cd "d:\ai ml mini project"
START_REACT.bat
```

**Expected output:**
```
Compiled successfully!
Local: http://localhost:3000
```

#### 3. Test Backend Directly
Open browser and go to: **http://localhost:8080/docs**

Try the login endpoint:
- Click on `POST /auth/login`
- Click "Try it out"
- Enter:
  - username: `test@example.com`
  - password: `test123`
- Click "Execute"

**Expected:** Status 200 with access_token

#### 4. Check Browser Console
1. Open http://localhost:3000
2. Press F12 (Developer Tools)
3. Go to "Console" tab
4. Try to login
5. Look for error messages

**Common errors:**
- `Network Error` → Backend not running
- `CORS error` → Backend CORS issue
- `401 Unauthorized` → Wrong credentials
- `404 Not Found` → Wrong API URL

#### 5. Verify Environment Variables

**Frontend (.env):**
```
REACT_APP_API_URL=http://localhost:8080
```

**Backend (.env):**
```
DATABASE_URL=postgresql://postgres:postgre@localhost:5432/resume_analyzer
SECRET_KEY=09d25e094faa6ca2556c818166b7a9563b93f7099f6f0f4caa6cf63b88e8d3e7
```

---

## 🔍 DETAILED DEBUGGING

### Test 1: Verify User Exists
```cmd
cd "d:\ai ml mini project\backend"
venv\Scripts\activate
python -c "from app.core.database import SessionLocal; from app.models.models import User; db = SessionLocal(); user = db.query(User).filter(User.email == 'test@example.com').first(); print('User exists:', user is not None); db.close()"
```

### Test 2: Verify Password
```cmd
cd "d:\ai ml mini project\backend"
venv\Scripts\activate
python -c "from app.core.security import verify_password; from app.core.database import SessionLocal; from app.models.models import User; db = SessionLocal(); user = db.query(User).filter(User.email == 'test@example.com').first(); print('Password valid:', verify_password('test123', user.hashed_password)); db.close()"
```

### Test 3: Check Port 8080
```cmd
netstat -ano | findstr :8080
```
**Expected:** Should show LISTENING on port 8080

### Test 4: Clear Browser Cache
1. Press Ctrl+Shift+Delete
2. Clear "Cached images and files"
3. Clear "Cookies and site data"
4. Restart browser

---

## 🐛 COMMON ISSUES & SOLUTIONS

### Issue: "Network Error" in console
**Solution:** Backend not running
```cmd
cd "d:\ai ml mini project"
START_BACKEND.bat
```

### Issue: "CORS policy" error
**Solution:** Add your frontend URL to CORS
Edit `backend/app/main.py`:
```python
allow_origins=["http://localhost:3000", "http://127.0.0.1:3000"],
```

### Issue: "401 Unauthorized"
**Solution:** Recreate test user
```cmd
cd "d:\ai ml mini project\backend"
venv\Scripts\activate
python create_test_user.py
```

### Issue: Frontend shows old port (8000)
**Solution:** Restart React dev server
```cmd
# Stop with Ctrl+C, then:
cd "d:\ai ml mini project\frontend"
npm start
```

### Issue: "Module not found" errors
**Solution:** Reinstall dependencies
```cmd
cd "d:\ai ml mini project\frontend"
npm install
```

---

## ✅ WORKING LOGIN CHECKLIST

- [ ] Backend running on http://localhost:8080
- [ ] Frontend running on http://localhost:3000
- [ ] http://localhost:8080/docs shows API documentation
- [ ] http://localhost:8080/health returns {"status":"healthy"}
- [ ] Browser console shows no CORS errors
- [ ] Test user exists (email: test@example.com)
- [ ] .env files are correct

---

## 🆘 STILL NOT WORKING?

### Nuclear Option: Fresh Start
```cmd
# 1. Stop everything (Ctrl+C in both terminals)

# 2. Restart PostgreSQL
# Go to Windows Services → PostgreSQL → Restart

# 3. Clear frontend cache
cd "d:\ai ml mini project\frontend"
rmdir /s /q node_modules\.cache

# 4. Restart backend
cd "d:\ai ml mini project"
START_BACKEND.bat

# 5. Restart frontend (NEW terminal)
cd "d:\ai ml mini project"
START_REACT.bat

# 6. Clear browser cache (Ctrl+Shift+Delete)

# 7. Try login again
```

---

## 📞 NEED MORE HELP?

Check these files for detailed logs:
- Browser Console (F12)
- Backend terminal output
- Frontend terminal output

**Test Credentials:**
- Email: `test@example.com`
- Password: `test123`

