# 🧪 YANTRIX Project Testing Guide

## Step-by-Step Project Feature Testing

### 🚀 PHASE 1: Initial Setup & Login

1. **Start the Application**
   ```powershell
   .\start-simple.ps1
   ```

2. **Create Admin Account**
   - Go to: http://localhost:8080
   - Click "Sign Up" tab
   - Fill in:
     - **Name**: Test Admin
     - **Email**: admin@test.com
     - **Password**: admin123
     - **Role**: Admin
   - Click "Sign Up"

3. **Login**
   - Use email: admin@test.com
   - Password: admin123
   - Click "Login"

---

### 🧪 PHASE 2: Test User Management (Admin Only)

4. **Create Team Members**
   - In dashboard, click "Users" section
   - Fill form:
     - **Name**: John Manager
     - **Email**: john@test.com
     - **Role**: Manager
   - Click "Add User"
   - Create another:
     - **Name**: Alice Member
     - **Email**: alice@test.com
     - **Role**: Member

5. **Verify User Creation**
   - You should see user cards displaying
   - Each card shows name, email, role badge, and join date
   - Admin can see "Edit" and "Delete" buttons

---

### 🎯 PHASE 3: Create and Test Projects

6. **Create First Project**
   - Click "Projects" section
   - Fill project form:
     - **Project Name**: "E-commerce Website"
     - **Deadline**: Choose future date (e.g., 2025-12-31)
     - **Description**: "Build a complete e-commerce platform with React and Node.js"
     - **Status**: Active
     - **Team Members**: Select John Manager and Alice Member (Ctrl+Click for multiple)
   - Click "Add Project"

7. **Create Second Project**
   - **Project Name**: "Mobile App Development"
   - **Deadline**: Choose a date
   - **Description**: "Develop iOS and Android app for the e-commerce platform"
   - **Status**: Paused
   - **Team Members**: Select Alice Member
   - Click "Add Project"

8. **Create Third Project (Past Deadline)**
   - **Project Name**: "Marketing Campaign"
   - **Deadline**: Choose past date (e.g., 2025-01-01)
   - **Description**: "Launch social media marketing campaign"
   - **Status**: Completed
   - **Team Members**: Select John Manager
   - Click "Add Project"

---

### ✅ PHASE 4: Verify Project Features

9. **Check Project Display**
   - Projects should appear as cards
   - Each card should show:
     - ✅ Project name
     - ✅ Description
     - ✅ Deadline with color coding:
       - 🟢 Green = Future deadline
       - 🟡 Yellow = Today's deadline
       - 🔴 Red = Past deadline
     - ✅ Status badge with colors:
       - 🔵 Blue = Active
       - 🟡 Yellow = Paused
       - 🟢 Green = Completed
     - ✅ Team member badges
     - ✅ Edit and Delete buttons

10. **Test Project Deletion**
    - Click "Delete" on one project
    - Confirm deletion
    - Project should disappear from list
    - Check browser console for success message

11. **Test Project Loading from API**
    - Refresh the page (F5)
    - Projects should reload from backend
    - All project data should persist

---

### 🔧 PHASE 5: Backend API Verification

12. **Test API Directly**
    - Open: http://localhost:8080/test-connection.html
    - Click "Test Connection" - Should show "Server is online"
    - Click "Test API" - Should show API endpoints working
    - Click "Test Signup" - Should create a test user

13. **Check Browser Console**
    - Press F12 → Console tab
    - Should see successful API requests:
      - "Making API request to: http://localhost:3000/api/projects"
      - "API request successful: [project data]"
    - No red error messages

---

### 🎮 PHASE 6: Advanced Testing

14. **Test Different User Roles**
    - Logout (click logout button)
    - Login as john@test.com (password: defaultpassword123)
    - Manager should see projects but limited user management
    - Test project creation as manager

15. **Test Authentication**
    - Try accessing http://localhost:8080/dashboard.html without login
    - Should redirect to login page
    - Login should work and redirect to dashboard

16. **Test Real-time Features**
    - Go to "Chat" section
    - Send a message
    - Open another browser tab, login as different user
    - Messages should appear in real-time

---

### 📊 PHASE 7: Data Persistence Test

17. **Data Persistence Verification**
    - Create a project
    - Stop servers: `.\start-simple.ps1 -StopOnly`
    - Restart: `.\start-simple.ps1`
    - Login again
    - Project should still be there (saved in MongoDB)

---

## 🎯 Expected Results

### ✅ Projects Section Should Show:

1. **Project Cards Layout**:
   ```
   ┌─────────────────────────────┐
   │ Project Name        [Status]│
   │ 📝 Description: Text here   │
   │ 📅 Deadline: [Color Badge] │
   │ 👥 Team: [Member Badges]   │
   │ [✏️ Edit] [🗑️ Delete]     │
   └─────────────────────────────┘
   ```

2. **Status Color Coding**:
   - 🔵 Active projects = Blue badge
   - 🟡 Paused projects = Yellow badge  
   - 🟢 Completed projects = Green badge

3. **Deadline Color Coding**:
   - 🟢 Future deadlines = Green badge
   - 🟡 Today's deadline = Yellow badge
   - 🔴 Past deadlines = Red badge

4. **Team Member Display**:
   - Member names in gray badges
   - Multiple members shown side by side

### ✅ Functionality Verification:

- ✅ **Create Project**: Form creates new project card
- ✅ **View Projects**: All projects load from database
- ✅ **Update Project**: Edit functionality works
- ✅ **Delete Project**: Removes project with confirmation
- ✅ **Team Assignment**: Multiple users can be assigned
- ✅ **Status Management**: Different statuses display correctly
- ✅ **Deadline Tracking**: Visual deadline indicators work
- ✅ **Data Persistence**: Projects save to MongoDB
- ✅ **Real-time Updates**: Changes reflect immediately
- ✅ **Authentication**: Only logged-in users can access
- ✅ **Role Permissions**: Different roles see different options

---

## 🚨 Troubleshooting

### If Projects Don't Load:
1. Check browser console (F12) for errors
2. Verify backend is running: http://localhost:3000/health
3. Test API directly: http://localhost:8080/test-connection.html

### If Project Creation Fails:
1. Make sure you're logged in
2. Check all required fields are filled
3. Try creating a simpler project first
4. Check browser console for specific error messages

### If Team Assignment Doesn't Work:
1. Make sure users exist in Users section first
2. Hold Ctrl while clicking to select multiple users
3. Verify users were created successfully

---

## 📝 Test Checklist

**Before Testing:**
- [ ] Backend server running on port 3000
- [ ] Frontend server running on port 8080
- [ ] MongoDB connected successfully
- [ ] Browser opens to login page

**User Management:**
- [ ] Can create admin account
- [ ] Can login successfully
- [ ] Can create team members
- [ ] Users display with correct roles
- [ ] Admin can delete users

**Project Management:**
- [ ] Can create projects with all fields
- [ ] Projects display as cards
- [ ] Status badges show correct colors
- [ ] Deadline badges show correct colors
- [ ] Team members display correctly
- [ ] Can assign multiple team members
- [ ] Can delete projects
- [ ] Projects persist after server restart

**API Integration:**
- [ ] All API calls successful in console
- [ ] No error messages in browser console
- [ ] Test page shows all green checkmarks
- [ ] Data saves to database properly

**Authentication & Security:**
- [ ] Login/logout works
- [ ] Dashboard requires authentication
- [ ] Different roles have different permissions
- [ ] Tokens work correctly

---

## 🎉 Success Criteria

**Your project section is completely working when:**

1. ✅ You can create projects with all information
2. ✅ Projects appear as styled cards immediately
3. ✅ All visual indicators (colors, badges) work correctly
4. ✅ Team member assignment works
5. ✅ Projects persist after server restart
6. ✅ You can delete projects successfully
7. ✅ No errors in browser console
8. ✅ API calls complete successfully
9. ✅ Different user roles see appropriate options
10. ✅ Real-time updates work

**If all these work, your YANTRIX project management system is 100% functional!** 🎊
