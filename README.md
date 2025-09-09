# YANTRIX - Project Management System

A full-stack project management system with user authentication, project management, task tracking, and real-time chat.

## Features

- **User Authentication**: Signup/Login with JWT tokens
- **Role-based Access**: Admin, Manager, Member roles
- **Project Management**: Create, update, delete projects
- **User Management**: Admin can manage users
- **Task Management**: Create and track tasks
- **Real-time Chat**: Socket.IO powered team chat
- **Responsive Design**: Bootstrap-based UI

## Technology Stack

### Backend
- Node.js with Express
- MongoDB with Mongoose
- JWT Authentication
- Socket.IO for real-time chat
- bcrypt for password hashing

### Frontend
- Vanilla JavaScript
- HTML5/CSS3
- Bootstrap 5
- Fetch API for backend communication
- Socket.IO client

## Setup Instructions

### Quick Start (Recommended)

**Option 1: Using PowerShell Script**
1. Double-click `start-servers.ps1` or run in PowerShell:
   ```powershell
   .\start-servers.ps1
   ```

**Option 2: Using Batch File**
1. Double-click `start-servers.bat`

Both scripts will:
- Install backend dependencies automatically
- Start both backend and frontend servers
- Open the application in your browser
- Show connection status

### Manual Setup

#### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. The `.env` file is already configured with:
   ```env
   SECRET_KEY=supersecretkey123456789
   MONGODB_URI=mongodb+srv://mdzaid822503:mdzaid82404@cluster0.o874ysk.mongodb.net/yantrix?retryWrites=true&w=majority
   PORT=3000
   ```

4. Start the backend server:
   ```bash
   npm start
   ```

   The server will run on `http://localhost:3000`

#### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Start a simple HTTP server:
   ```bash
   # Using Python
   python -m http.server 8080
   
   # Or using Node.js
   npx http-server -p 8080
   ```

   The frontend will be available at `http://localhost:8080`

#### Testing Connection

Visit `http://localhost:8080/test-connection.html` to test your setup.

## Usage

### Getting Started

1. Open `http://localhost:8080` in your browser
2. You'll be redirected to the login page
3. Click on "Sign Up" tab to create a new account
4. Choose your role (member, manager, admin)
5. Login with your credentials

### User Roles

- **Member**: Can view projects and tasks assigned to them
- **Manager**: Can create projects and manage team members
- **Admin**: Full access including user management

### Main Features

#### Dashboard Sections
- **Tasks**: Create and manage tasks
- **Projects**: Create and manage projects
- **Users**: Admin-only user management
- **Chat**: Real-time team communication

#### Project Management
- Create projects with deadlines and descriptions
- Assign team members to projects
- Track project status (Active, Paused, Completed)
- Upload project files

#### User Management (Admin only)
- Create new users
- Assign roles
- Delete users
- View all users in the system

## API Endpoints

### Authentication
- `POST /api/signup` - User registration
- `POST /api/login` - User login

### Users
- `GET /api/users` - Get all users (authenticated)
- `POST /api/users` - Create user (admin only)
- `PUT /api/users/:id` - Update user (admin only)
- `DELETE /api/users/:id` - Delete user (admin only)

### Projects
- `GET /api/projects` - Get user's projects
- `GET /api/projects/my` - Get projects where user is assigned
- `POST /api/projects` - Create project
- `PUT /api/projects/:id` - Update project
- `DELETE /api/projects/:id` - Delete project

### Tasks
- `GET /api/tasks` - Get tasks
- `POST /api/tasks` - Create task
- `PUT /api/tasks/:id` - Update task
- `DELETE /api/tasks/:id` - Delete task

## Default Credentials

When creating users through the admin panel, the default password is: `defaultpassword123`

Users should change this password after first login.

## Troubleshooting

1. **Server won't start**: Check if MongoDB connection string is correct in `.env`
2. **CORS errors**: Ensure backend is running on port 3000 and frontend on port 8080
3. **Authentication issues**: Clear browser localStorage and login again
4. **Socket.IO chat not working**: Ensure both servers are running

## Development Notes

- The frontend uses a centralized API service (`api.js`) for all backend communications
- Authentication tokens are stored in localStorage
- Auto-logout is implemented for token expiry
- Real-time chat uses Socket.IO
- All forms include proper validation and error handling

## Security Features

- Password hashing with bcrypt
- JWT token-based authentication
- Role-based access control
- Input validation on both frontend and backend
- CORS protection
