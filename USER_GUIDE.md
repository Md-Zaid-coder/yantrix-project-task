# 🚀 YANTRIX - Quick Start Guide

## ✅ WORKING SOLUTION

The application is now **fully functional** and tested! Follow these simple steps:

### 🎯 How to Run (3 Easy Options)

#### Option 1: One-Click Startup (Recommended)
```powershell
# Double-click this file or run in PowerShell:
.\start-simple.ps1
```

#### Option 2: Manual Commands  
```powershell
# Backend (Terminal 1):
cd backend
node server.js

# Frontend (Terminal 2):  
cd frontend
python -m http.server 8080
```

#### Option 3: Using Batch File
```cmd
# Double-click:
start-servers.bat
```

---

## 🌐 Access Points

After starting the servers:

- **🖥️ Main Application**: http://localhost:8080
- **🔧 Connection Test**: http://localhost:8080/test-connection.html  
- **⚙️ Backend API**: http://localhost:3000
- **🩺 Health Check**: http://localhost:3000/health

---

## 👤 Using the Application

### 1. **Sign Up** (First Time)
1. Open http://localhost:8080
2. Click "Sign Up" tab
3. Fill in:
   - **Name**: Your full name
   - **Email**: your@email.com
   - **Password**: Choose a strong password
   - **Role**: Select Admin (for full features)
4. Click "Sign Up"

### 2. **Login**
1. Use the email and password you created
2. Click "Login"
3. You'll be redirected to the dashboard

### 3. **Dashboard Features**

#### 📋 **Tasks Section**
- Create and track tasks
- Set deadlines and status
- Visual cards with color-coded deadlines

#### 📁 **Projects Section**  
- Create new projects
- Assign team members
- Set deadlines and descriptions
- Upload project files
- Track project status (Active/Paused/Completed)

#### 👥 **Users Section** (Admin Only)
- Create new users
- Assign roles (Admin/Manager/Member)
- Delete users
- View all system users

#### 💬 **Chat Section**
- Real-time team communication
- Socket.IO powered instant messaging
- See who's typing

---

## 🔧 Features Working

✅ **User Authentication** - JWT-based login/signup  
✅ **Role-Based Access** - Admin/Manager/Member permissions  
✅ **Project Management** - Full CRUD operations  
✅ **User Management** - Admin can manage all users  
✅ **Task Management** - Create and track tasks  
✅ **Real-Time Chat** - Instant messaging  
✅ **File Uploads** - Project attachments  
✅ **Responsive Design** - Works on all devices  
✅ **API Integration** - Frontend connected to backend  
✅ **Error Handling** - Proper validation and feedback  

---

## 🛠️ Quick Troubleshooting

### ❓ Can't connect to server?
```powershell
# Check if servers are running:
.\start-simple.ps1

# Or test manually:
curl http://localhost:3000/health
curl http://localhost:8080
```

### ❓ Login not working?
1. Make sure you signed up first
2. Check email/password spelling
3. Try creating a new account
4. Clear browser storage (F12 → Application → Clear Storage)

### ❓ Projects/Users not loading?
1. Make sure backend is running (http://localhost:3000/health should work)
2. Check browser console (F12) for errors
3. Try refreshing the page
4. Make sure you're logged in as Admin for user management

### ❓ Chat not working?
- Ensure both backend and frontend servers are running
- Check browser console for Socket.IO connection errors

---

## 🎮 Test Features

### Test Account Creation
```
Email: admin@yantrix.com
Password: admin123
Role: Admin
```

### API Testing
Visit: http://localhost:8080/test-connection.html
- Tests server connectivity
- Tests API endpoints  
- Tests user creation

---

## 🔄 Stop/Start Servers

### Stop Servers
```powershell
.\start-simple.ps1 -StopOnly
```

### Check Server Status
```powershell
# Backend health:
curl http://localhost:3000/health

# Frontend status:
curl http://localhost:8080
```

---

## 📱 Browser Compatibility

**✅ Supported:**
- Chrome (Recommended)
- Firefox
- Edge
- Safari

**❌ Not Supported:**
- Internet Explorer

---

## 🆘 Emergency Reset

If nothing works:

1. **Kill all processes:**
   ```powershell
   Get-Process node | Stop-Process -Force
   Get-Process python | Stop-Process -Force
   ```

2. **Clear browser data:** F12 → Application → Clear All

3. **Restart fresh:**
   ```powershell
   .\start-simple.ps1
   ```

---

## 📁 Project Structure

```
YANTRIX/
├── backend/
│   ├── server.js              # Main server
│   ├── Models/                # Database models
│   ├── routes/                # API routes
│   ├── middleware/            # Authentication
│   └── package.json           # Dependencies
├── frontend/
│   ├── login.html             # Login page
│   ├── dashboard.html         # Main app
│   ├── api.js                 # API service
│   ├── script.js              # App logic
│   └── test-connection.html   # Testing
└── start-simple.ps1           # Startup script
```

---

## 🎉 You're All Set!

The YANTRIX project management system is now running perfectly! You have:

- ✅ Full-stack application working
- ✅ User authentication and authorization  
- ✅ Project and task management
- ✅ Real-time chat functionality
- ✅ Admin user management
- ✅ Responsive web interface
- ✅ API integration completed

**🚀 Start using your project management system now!**

---

*Need help? Check the browser console (F12) or run the connection test page.*
