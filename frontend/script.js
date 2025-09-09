// Function to show server status
function showServerStatus(message, type = 'info') {
  const statusDiv = document.getElementById('serverStatus');
  if (statusDiv) {
    statusDiv.className = `alert alert-${type} text-center mb-3`;
    statusDiv.innerHTML = message;
    statusDiv.style.display = 'block';
  }
}

// Function to hide server status
function hideServerStatus() {
  const statusDiv = document.getElementById('serverStatus');
  if (statusDiv) {
    statusDiv.style.display = 'none';
  }
}

document.addEventListener('DOMContentLoaded', async () => {
  // Check server connectivity first
  if (window.api) {
    showServerStatus('<div class="spinner-border spinner-border-sm me-2" role="status"></div>Checking server connection...', 'info');
    
    const serverOnline = await window.api.checkServerStatus();
    if (!serverOnline) {
      showServerStatus(`
        <strong>⚠️ Server Connection Error!</strong><br>
        Cannot connect to the backend server. Please ensure:<br>
        1. Backend server is running on <code>http://localhost:3000</code><br>
        2. Run <code>cd backend && npm start</code> to start the server<br>
        <button class="btn btn-primary btn-sm mt-2" onclick="location.reload()">Retry Connection</button>
      `, 'danger');
      return;
    } else {
      hideServerStatus();
    }
  }

  // Check authentication on page load
  if (!window.api.isAuthenticated() && window.location.pathname.includes('dashboard')) {
    alert('Please log in to access the dashboard.');
    window.location.href = 'login.html';
    return;
  }
  const loginForm = document.getElementById('loginForm');
  const signupForm = document.getElementById('signupForm');

  // Sign Up: Using API service
  if (signupForm) {
    signupForm.addEventListener('submit', async function (e) {
      e.preventDefault();
      const role = document.getElementById('userRole').value;
      const email = document.getElementById('signupEmail').value.trim();
      const password = document.getElementById('signupPassword').value;
      const username = document.getElementById('signupName').value.trim();

      try {
        await window.api.signup({ email, password, role, username });
        
        localStorage.setItem('userRole', role);
        localStorage.setItem('userEmail', email);
        alert('Account created successfully!');
        window.location.href = 'dashboard.html';
      } catch (err) {
        console.error('Signup error:', err);
        alert(err.message || 'Error during signup.');
      }
    });
  }

  // Login: Using API service
  if (loginForm) {
    loginForm.addEventListener('submit', async function (e) {
      e.preventDefault();
      const email = document.getElementById('loginEmail').value.trim();
      const password = document.getElementById('loginPassword').value;

      try {
        const data = await window.api.login({ email, password });
        
        // Store token & role for later use
        localStorage.setItem('userEmail', email);

        // Decode token to get role
        const payload = JSON.parse(atob(data.token.split('.')[1]));
        localStorage.setItem('userRole', payload.role);

        alert('Logged in successfully!');
        window.location.href = 'dashboard.html';
      } catch (err) {
        console.error('Login error:', err);
        alert(err.message || 'Error during login.');
      }
    });
  }

  // Role-based UI Control (only runs on dashboard)
  const userRole = localStorage.getItem('userRole') || 'member';

  // Show/hide admin-only areas
  if (userRole !== 'admin') {
    document.querySelectorAll('.admin-only').forEach(el => el.style.display = 'none');
  }

  // Hide project creation form from "member" role
  const projectForm = document.getElementById('projectForm');
  if (projectForm && userRole === 'member') {
    projectForm.style.display = 'none';
  }

  // Display role in top bar
  const topNav = document.querySelector('.top-nav');
  if (topNav) {
    const badge = document.createElement('span');
    badge.className = 'badge bg-dark';
    badge.textContent = `Role: ${userRole.toUpperCase()}`;
    topNav.appendChild(badge);
  }

  // Show default section
  if (typeof showSection === 'function') {
    showSection('tasksSection');
  }

  loadTasks();
  loadProjects();
  loadUsers();

  // Task Creation
  const taskForm = document.getElementById('taskForm');
  if (taskForm) {
    taskForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const name = document.getElementById('taskName').value.trim();
      const status = document.getElementById('taskStatus').value;
      const deadline = document.getElementById('taskDeadline').value;

      if (!name || !deadline) return;

      const task = { name, status, deadline };
      const tasks = JSON.parse(localStorage.getItem('tasks') || '[]');
      tasks.push(task);
      localStorage.setItem('tasks', JSON.stringify(tasks));

      renderTask(task);
      taskForm.reset();
    });
  }

  function loadTasks() {
    const taskList = document.getElementById('taskList');
    if (!taskList) return;
    taskList.innerHTML = '';
    const tasks = JSON.parse(localStorage.getItem('tasks') || '[]');
    tasks.forEach((task, index) => renderTask(task, index));
  }

  function renderTask({ name, status, deadline }, index) {
    const taskList = document.getElementById('taskList');
    if (!taskList) return;

    const today = new Date().toISOString().split('T')[0];
    let deadlineColor = 'bg-success';
    if (deadline < today) deadlineColor = 'bg-danger';
    else if (deadline === today) {
      deadlineColor = 'bg-warning text-dark';
      new Audio('reminder.mp3').play().catch(() => {});
    }

    const card = document.createElement('div');
    card.className = 'col-md-4 mb-3';
    card.innerHTML = `
      <div class="card shadow-sm border-start border-4 border-primary">
        <div class="card-body">
          <h5 class="card-title">${name}</h5>
          <span class="badge bg-info text-dark mb-2">${status}</span>
          <p class="card-text">
            <strong>Deadline:</strong>
            <span class="badge ${deadlineColor}">${deadline}</span>
          </p>
          <div class="d-flex justify-content-end gap-2">
            <button class="btn btn-sm btn-outline-primary edit-task">✏️ Edit</button>
            <button class="btn btn-sm btn-outline-danger delete-task">🗑️ Delete</button>
          </div>
        </div>
      </div>
    `;

    card.querySelector('.delete-task').addEventListener('click', () => {
      const tasks = JSON.parse(localStorage.getItem('tasks') || '[]');
      tasks.splice(index, 1);
      localStorage.setItem('tasks', JSON.stringify(tasks));
      loadTasks();
    });

    card.querySelector('.edit-task').addEventListener('click', () => {
      document.getElementById('taskName').value = name;
      document.getElementById('taskStatus').value = status;
      document.getElementById('taskDeadline').value = deadline;
      const tasks = JSON.parse(localStorage.getItem('tasks') || '[]');
      tasks.splice(index, 1);
      localStorage.setItem('tasks', JSON.stringify(tasks));
      loadTasks();
    });

    taskList.appendChild(card);
  }

  // Project Creation using API
  const projectFormElement = document.getElementById('projectForm');
  if (projectFormElement) {
    projectFormElement.addEventListener('submit', async function (e) {
      e.preventDefault();

      const name = document.getElementById('projectName').value.trim();
      const deadline = document.getElementById('projectDeadline').value;
      const description = document.getElementById('projectDescription').value.trim();
      const members = Array.from(document.getElementById('assignedMembers').selectedOptions).map(o => o.value);
      const status = document.getElementById('projectStatus').value;
      const file = document.getElementById('projectFile').files[0];

      try {
        const projectData = {
          name,
          description,
          deadline,
          status,
          users: members,
          fileName: file?.name || '',
        };

        const project = await window.api.createProject(projectData);
        renderProject(project);
        projectFormElement.reset();
        alert('Project created successfully!');
      } catch (err) {
        console.error('Project creation error:', err);
        alert(err.message || 'Error creating project.');
      }
    });
  }

  async function loadProjects() {
    try {
      if (window.api.isAuthenticated()) {
        const projectList = document.getElementById('projectList');
        if (projectList) {
          projectList.innerHTML = '';
          
          // Get projects created by current user
          const createdProjects = await window.api.getProjects();
          
          // Get projects where current user is assigned as team member
          const assignedProjects = await window.api.getMyProjects();
          
          // Combine and deduplicate projects
          const allProjects = [...createdProjects];
          assignedProjects.forEach(assigned => {
            // Add assigned projects that aren't already in created projects
            if (!allProjects.find(created => created._id === assigned._id)) {
              allProjects.push(assigned);
            }
          });
          
          // Render all projects
          allProjects.forEach(project => renderProject(project));
          
          // Show count for debugging
          console.log(`Loaded ${createdProjects.length} created projects and ${assignedProjects.length} assigned projects`);
        }
      }
    } catch (err) {
      console.error('Error loading projects:', err);
    }
  }

  function renderProject(project) {
    const today = new Date().toISOString().split('T')[0];
    const deadline = project.deadline ? project.deadline.split('T')[0] : '';
    
    let deadlineColor = 'bg-success';
    if (deadline && deadline < today) deadlineColor = 'bg-danger';
    else if (deadline === today) deadlineColor = 'bg-warning text-dark';

    let statusColor = 'bg-primary';
    if (project.status === 'Paused') statusColor = 'bg-warning text-dark';
    else if (project.status === 'Completed') statusColor = 'bg-success';

    // Handle users (from backend) or members (from frontend)
    const users = project.users || project.members || [];
    const membersHTML = users.map(user => {
      const displayName = typeof user === 'string' ? user : (user.email || user.username || 'Unknown');
      return `<span class="badge bg-secondary me-1">${displayName}</span>`;
    }).join('');
    
    // Show project creator info
    const currentUser = window.api.getUserFromToken();
    const isCreatedByMe = project.user_created && 
      (typeof project.user_created === 'string' ? project.user_created : project.user_created._id) === currentUser?.id;
    const creatorInfo = project.user_created ? 
      (typeof project.user_created === 'string' ? 'Unknown' : 
       (project.user_created.email || project.user_created.username || 'Unknown')) : 'Unknown';
    
    const ownershipHTML = `<p><strong>👥 Created by:</strong> ${isCreatedByMe ? 'You' : creatorInfo} ${isCreatedByMe ? '' : '<span class="badge bg-info ms-1">Assigned to you</span>'}</p>`;
    
    const fileHTML = project.fileURL ? `<p><strong>📎 Attachment:</strong> <a href="${project.fileURL}" target="_blank">${project.fileName}</a></p>` : '';

    const card = document.createElement('div');
    card.className = 'col-md-6 mb-3';
    card.innerHTML = `
      <div class="card shadow-sm border-start border-4 border-dark ${(project.status || '').toLowerCase()}-card">
        <div class="card-body">
          <div class="d-flex justify-content-between align-items-center mb-2">
            <h5 class="card-title mb-0">${project.name || 'Untitled Project'}</h5>
            <span class="badge ${statusColor}">${project.status || 'Active'}</span>
          </div>
          <p><strong>📝 Description:</strong><br>${project.description || '—'}</p>
          <p><strong>📅 Deadline:</strong> <span class="badge ${deadlineColor}">${deadline || 'No deadline'}</span></p>
          <p><strong>👥 Team:</strong> ${membersHTML || '—'}</p>
          ${ownershipHTML}
          ${fileHTML}
          <div class="d-flex justify-content-end gap-2">
            <button class="btn btn-sm btn-outline-primary edit-project">✏️ Edit</button>
            <button class="btn btn-sm btn-outline-danger delete-project">🗑️ Delete</button>
          </div>
        </div>
      </div>
    `;

    card.querySelector('.delete-project').addEventListener('click', async () => {
      if (confirm('Are you sure you want to delete this project?')) {
        try {
          if (project._id) {
            await window.api.deleteProject(project._id);
          }
          card.remove();
          alert('Project deleted successfully!');
        } catch (err) {
          console.error('Error deleting project:', err);
          alert(err.message || 'Error deleting project.');
        }
      }
    });

    document.getElementById('projectList').appendChild(card);
  }

  // User Management Functions
  const userFormElement = document.getElementById('userForm');
  if (userFormElement) {
    userFormElement.addEventListener('submit', async function (e) {
      e.preventDefault();

      const username = document.getElementById('userName').value.trim();
      const email = document.getElementById('userEmail').value.trim();
      const role = document.getElementById('userRole').value;
      const password = 'defaultpassword123'; // Default password - user should change

      try {
        const userData = { username, email, role, password };
        const user = await window.api.createUser(userData);
        renderUser(user);
        userFormElement.reset();
        alert('User created successfully! Default password: defaultpassword123');
      } catch (err) {
        console.error('User creation error:', err);
        alert(err.message || 'Error creating user.');
      }
    });
  }

  async function loadUsers() {
    try {
      if (window.api.isAuthenticated()) {
        const users = await window.api.getUsers();
        const userList = document.getElementById('userList');
        if (userList) {
          userList.innerHTML = '';
          users.forEach(user => renderUser(user));
        }
        
        // Update project assignment dropdown
        updateProjectMembersDropdown(users);
      }
    } catch (err) {
      console.error('Error loading users:', err);
    }
  }

  function renderUser(user) {
    const card = document.createElement('div');
    card.className = 'col-md-4 mb-3';
    
    let roleColor = 'bg-primary';
    if (user.role === 'admin') roleColor = 'bg-danger';
    else if (user.role === 'manager') roleColor = 'bg-warning text-dark';
    
    card.innerHTML = `
      <div class="card shadow-sm border-start border-4 border-primary">
        <div class="card-body">
          <div class="d-flex justify-content-between align-items-center mb-2">
            <h6 class="card-title mb-0">${user.username || 'No Name'}</h6>
            <span class="badge ${roleColor}">${user.role.toUpperCase()}</span>
          </div>
          <p class="card-text mb-1">
            <strong>Email:</strong> ${user.email}
          </p>
          <p class="card-text mb-3">
            <small class="text-muted">Joined: ${new Date(user.createdAt || Date.now()).toLocaleDateString()}</small>
          </p>
          <div class="d-flex justify-content-end gap-2 admin-only">
            <button class="btn btn-sm btn-outline-primary edit-user">✏️ Edit</button>
            <button class="btn btn-sm btn-outline-danger delete-user">🗑️ Delete</button>
          </div>
        </div>
      </div>
    `;

    const deleteBtn = card.querySelector('.delete-user');
    if (deleteBtn) {
      deleteBtn.addEventListener('click', async () => {
        if (confirm('Are you sure you want to delete this user?')) {
          try {
            await window.api.deleteUser(user._id);
            card.remove();
            alert('User deleted successfully!');
            loadUsers(); // Reload to update dropdowns
          } catch (err) {
            console.error('Error deleting user:', err);
            alert(err.message || 'Error deleting user.');
          }
        }
      });
    }

    document.getElementById('userList')?.appendChild(card);
  }

  function updateProjectMembersDropdown(users) {
    const dropdown = document.getElementById('assignedMembers');
    if (dropdown && users) {
      dropdown.innerHTML = '';
      users.forEach(user => {
        const option = document.createElement('option');
        option.value = user._id;
        option.textContent = `${user.username || user.email} (${user.role})`;
        dropdown.appendChild(option);
      });
    }
  }
});

function showSection(sectionId) {
  document.querySelectorAll('.section').forEach(sec => sec.style.display = 'none');
  document.getElementById(sectionId).style.display = 'block';
}

function scrollToCreateTask() {
  const form = document.getElementById('taskForm');
  if (form) {
    form.scrollIntoView({ behavior: 'smooth' });
  }
}

// Logout function
function logout() {
  if (confirm('Are you sure you want to logout?')) {
    window.api.logout();
    alert('Logged out successfully!');
    window.location.href = 'login.html';
  }
}

// Auto-logout on token expiry
function checkTokenExpiry() {
  const user = window.api.getUserFromToken();
  if (user && user.exp) {
    const now = Math.floor(Date.now() / 1000);
    if (now >= user.exp) {
      alert('Your session has expired. Please log in again.');
      logout();
    }
  }
}

// Check token expiry every 5 minutes
setInterval(checkTokenExpiry, 5 * 60 * 1000);
