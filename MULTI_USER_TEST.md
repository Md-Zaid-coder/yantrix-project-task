# 🧪 Multi-User Project Visibility Test Guide

## 🎯 Testing Project Visibility for Team Members

This guide will help you test that team members can see projects they are assigned to.

---

### 🚀 SETUP PHASE

1. **Make sure servers are running**:
   ```powershell
   .\start-simple.ps1
   ```

2. **Open the application**: http://localhost:8080

---

### 👤 PHASE 1: Create Admin and Team Members

#### Step 1: Create Admin Account
- **Sign Up** with:
  - Name: Project Admin
  - Email: admin@company.com
  - Password: admin123
  - Role: Admin
- **Login** with these credentials

#### Step 2: Create Team Members
Go to **"Users"** section and create:

**Manager Account:**
- Name: John Manager
- Email: john@company.com
- Role: Manager
- Default password: defaultpassword123

**Member Account:**
- Name: Alice Member
- Email: alice@company.com  
- Role: Member
- Default password: defaultpassword123

**✅ You should see 2 user cards created**

---

### 📁 PHASE 2: Create Projects with Team Assignments

#### Step 3: Create Project 1 (Admin as Creator)
Go to **"Projects"** section and create:
- **Name**: "Website Development"
- **Description**: "Build company website with React"
- **Deadline**: Future date (e.g., 2025-12-31)
- **Status**: Active
- **Team Members**: Select BOTH John Manager and Alice Member (Ctrl+Click)
- Click **"Add Project"**

#### Step 4: Create Project 2 (Admin as Creator)
- **Name**: "Mobile App Project"
- **Description**: "iOS and Android app development"
- **Deadline**: Future date
- **Status**: Active
- **Team Members**: Select ONLY Alice Member
- Click **"Add Project"**

#### Step 5: Create Project 3 (Admin as Creator)
- **Name**: "Database Migration"
- **Description**: "Migrate from MySQL to PostgreSQL"
- **Deadline**: Future date
- **Status**: Active
- **Team Members**: Select ONLY John Manager
- Click **"Add Project"**

**✅ Admin should see 3 projects with ownership info showing "Created by: You"**

---

### 🔄 PHASE 3: Test Team Member Access

#### Step 6: Login as John Manager
1. **Logout** from admin account
2. **Login** as:
   - Email: john@company.com
   - Password: defaultpassword123

#### Step 7: Check John's Project Dashboard
Go to **"Projects"** section

**✅ John should see:**
- **"Website Development"** project (assigned as team member)
  - Shows "Created by: admin@company.com" with "Assigned to you" badge
  - Shows John and Alice as team members
- **"Database Migration"** project (assigned as team member)
  - Shows "Created by: admin@company.com" with "Assigned to you" badge
  - Shows only John as team member
- **Should NOT see "Mobile App Project"** (not assigned to John)

#### Step 8: Login as Alice Member
1. **Logout** from John's account
2. **Login** as:
   - Email: alice@company.com
   - Password: defaultpassword123

#### Step 9: Check Alice's Project Dashboard
Go to **"Projects"** section

**✅ Alice should see:**
- **"Website Development"** project (assigned as team member)
  - Shows "Created by: admin@company.com" with "Assigned to you" badge
  - Shows John and Alice as team members
- **"Mobile App Project"** project (assigned as team member)
  - Shows "Created by: admin@company.com" with "Assigned to you" badge
  - Shows only Alice as team member
- **Should NOT see "Database Migration"** (not assigned to Alice)

---

### 🧪 PHASE 4: Test Manager Creating Projects

#### Step 10: John Creates a Project
While logged in as John Manager, create a new project:
- **Name**: "Marketing Campaign"
- **Description**: "Q4 marketing strategy"
- **Deadline**: Future date
- **Status**: Active
- **Team Members**: Select Alice Member
- Click **"Add Project"**

**✅ Expected Results:**
- John should see this project with "Created by: You"
- When Alice logs in, she should see this project with "Created by: john@company.com" and "Assigned to you" badge

---

### 🎯 EXPECTED BEHAVIOR SUMMARY

| User | Projects Visible | Ownership Display |
|------|------------------|------------------|
| **Admin** | All 3 admin-created projects | "Created by: You" |
| **John Manager** | Website Development, Database Migration, Marketing Campaign | "Created by: admin@company.com + Assigned to you" OR "Created by: You" |
| **Alice Member** | Website Development, Mobile App, Marketing Campaign | "Created by: admin@company.com + Assigned to you" OR "Created by: john@company.com + Assigned to you" |

---

### ✅ SUCCESS CRITERIA

**Project visibility is working correctly when:**

1. ✅ **Team members see projects they're assigned to**
2. ✅ **Team members don't see projects they're NOT assigned to**
3. ✅ **Project cards show "Created by: [creator]" with "Assigned to you" badge**
4. ✅ **Projects created by user show "Created by: You"**
5. ✅ **All team members are displayed in each project card**
6. ✅ **Project counts in console logs show both created and assigned projects**
7. ✅ **Page refresh preserves project visibility**
8. ✅ **Different users see different project sets based on their assignments**

---

### 🐛 TROUBLESHOOTING

#### Problem: Team members don't see assigned projects
**Solutions:**
1. Check browser console (F12) for API errors
2. Verify users were created successfully in Users section
3. Make sure team members are actually selected when creating project
4. Try refreshing the page
5. Check that both `/projects` and `/projects/my` API calls are successful

#### Problem: Projects show wrong ownership info
**Solutions:**
1. Clear browser cache and reload
2. Make sure you're logged in as the correct user
3. Check token expiration - logout and login again

#### Problem: Console shows API errors
**Solutions:**
1. Restart servers: `.\start-simple.ps1`
2. Check backend health: http://localhost:3000/health
3. Verify MongoDB connection in backend logs

---

### 🔍 DEBUG INFORMATION

When testing, check browser console (F12) for these messages:
```
Making API request to: http://localhost:3000/api/projects
Making API request to: http://localhost:3000/api/projects/my  
Loaded X created projects and Y assigned projects
```

**If you see these messages and projects display correctly for each user, then multi-user project visibility is working perfectly!** 🎉

---

## 🎊 TESTING COMPLETE

After following this guide, you should have:
- ✅ **Projects visible to assigned team members**
- ✅ **Proper ownership indicators**  
- ✅ **Role-based project access**
- ✅ **Cross-user project collaboration**
- ✅ **Complete project management workflow**

**Your YANTRIX system now supports full multi-user project collaboration!** 🚀
