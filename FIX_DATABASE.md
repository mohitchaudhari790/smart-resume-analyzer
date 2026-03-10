# ❌ Migration Failed - Password Issue

## Problem
Password authentication failed for user "postgre"

## Solution

### Option 1: Use Configuration Script (Easiest)
Double-click: **`CONFIGURE_DATABASE.bat`**

It will ask for:
1. PostgreSQL Username (try: `postgres` or `postgre`)
2. PostgreSQL Password (your actual password)
3. Database Name (default: `resume_analyzer`)

Then it will:
- ✅ Test connection
- ✅ Create tables automatically

### Option 2: Manual Fix

1. **Find your correct PostgreSQL username and password**
   - Open pgAdmin
   - Check what username you use to login
   - Common usernames: `postgres`, `postgre`, or your Windows username

2. **Update .env file**
   Edit `backend\.env`:
   ```
   DATABASE_URL=postgresql://YOUR_USERNAME:YOUR_PASSWORD@localhost:5432/resume_analyzer
   ```

3. **Run migration**
   ```cmd
   RUN_MIGRATION.bat
   ```

### Option 3: Reset PostgreSQL Password

1. Open **SQL Shell (psql)**
2. Login with your username
3. Run:
   ```sql
   ALTER USER postgres WITH PASSWORD 'newpassword';
   ```
4. Update `backend\.env` with new password
5. Run `RUN_MIGRATION.bat`

---

## 🎯 Quick Fix

**Just run:** `CONFIGURE_DATABASE.bat`

It will guide you through the setup! 🚀
