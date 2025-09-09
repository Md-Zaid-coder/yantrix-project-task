# YANTRIX Troubleshooting Guide

## 🚀 Quick Start

### Method 1: One-Click Startup (Recommended)
1. **Double-click** `start-servers.ps1` (PowerShell script)
   - OR double-click `start-servers.bat` (Batch file)
2. Wait for servers to start (takes ~10 seconds)
3. Browser will open automatically

### Method 2: Manual Startup
1. **Start Backend**: Open terminal → `cd backend` → `npm start`
2. **Start Frontend**: Open another terminal → `cd frontend` → `python -m http.server 8080`
3. **Open Browser**: Go to `http://localhost:8080`

---

## 🔍 Connection Issues

### ❌ "Cannot connect to server" Error

**Symptoms:**
- Red error message about server connection
- Login page shows connection error
- Network issues in console

**Solutions:**
1. **Check Backend Server Status**
   ```bash
   # Navigate to backend folder
   cd backend
   
   # Start the server
   npm start
   
   # You should see:
   # ✅ Server running at http://localhost:3000
   # ✅ MongoDB connected
   ```

2. **Test Connection Manually**
   - Visit: `http://localhost:8080/test-connection.html`
   - Click "Test Connection" button
   - Should show "Server is online" message

3. **Check Ports**
   - Backend must run on port **3000**
   - Frontend must run on port **8080**
   - Make sure no other applications are using these ports

### ❌ Backend Won't Start

**Common Issues:**

1. **Missing Dependencies**
   ```bash
   cd backend
   npm install
   ```

2. **Port Already in Use**
   ```bash
   # Kill processes on port 3000
   netstat -ano | findstr :3000
   # Note the PID and kill it
   taskkill /PID [PID_NUMBER] /F
   ```

3. **MongoDB Connection Issues**
   - Check internet connection
   - Database URI is pre-configured, should work automatically

### ❌ Frontend Won't Start

**Solutions:**
1. **Python Not Installed**
   - Install Python from python.org
   - Or use Node.js: `npx http-server -p 8080`

2. **Port 8080 in Use**
   - Use different port: `python -m http.server 8081`
   - Update API calls to match new port

---

## 🧪 Testing Your Setup

### Test Page
Visit `http://localhost:8080/test-connection.html` for automated tests:
- **Test Connection**: Basic server connectivity
- **Test API**: API endpoint functionality
- **Test Signup**: User registration

### Manual API Tests

1. **Health Check**
   ```
   GET http://localhost:3000/health
   Should return: {"status":"OK","message":"Server is running"}
   ```

2. **Test Signup**
   ```
   POST http://localhost:3000/api/signup
   Body: {"email":"test@example.com","password":"test123","role":"admin"}
   Should return: {"message":"Signup successful"}
   ```

---

## 🔧 Common Issues & Solutions

### Issue: "User already exists"
**Solution:** Use a different email address for signup

### Issue: "Invalid credentials" on login
**Solutions:**
1. Make sure you're using the correct email/password
2. Try creating a new account
3. Use test account: email: `test@example.com`, password: `testpass`

### Issue: Dashboard shows "Please log in"
**Solution:** 
1. Clear browser storage: F12 → Application → Storage → Clear All
2. Go back to login page and sign in again

### Issue: Projects/Users not loading
**Solutions:**
1. Check browser console for API errors (F12 → Console)
2. Make sure you're logged in as admin for user management
3. Try refreshing the page

### Issue: Real-time chat not working
**Solution:** Make sure both backend and frontend servers are running

---

## 📱 Browser Compatibility

**Supported Browsers:**
- Chrome (recommended)
- Firefox
- Edge
- Safari

**If using Internet Explorer:** Upgrade to a modern browser

---

## 🚨 Emergency Reset

If nothing works:

1. **Stop All Servers**
   - Close all terminal windows
   - Kill Node processes: `taskkill /f /im node.exe`

2. **Clear Browser Data**
   - Press F12 → Application → Storage → Clear All
   - Or use Incognito/Private mode

3. **Restart Everything**
   ```bash
   cd YANTRIX
   .\start-servers.ps1
   ```

---

## 📞 Still Having Issues?

1. **Check the Console**
   - Press F12 in browser
   - Look for red error messages
   - Screenshot and note the exact error

2. **Verify File Structure**
   ```
   YANTRIX/
   ├── backend/
   │   ├── server.js
   │   ├── package.json
   │   └── ...
   ├── frontend/
   │   ├── login.html
   │   ├── api.js
   │   └── ...
   └── start-servers.ps1
   ```

3. **Test Individual Components**
   - Backend only: `cd backend && npm start`
   - Test in browser: `http://localhost:3000/health`
   - Should return JSON with status "OK"

---

## 💡 Pro Tips

- **Always start backend before frontend**
- **Use the startup scripts** for easiest setup
- **Keep terminal windows open** while using the app
- **Check test-connection.html** for quick diagnostics
- **Clear browser cache** if you see old/cached content
