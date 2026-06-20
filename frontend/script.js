const API_URL = 'http://localhost:5000/api';

// DOM Elements
const userForm = document.getElementById('userForm');
const usersList = document.getElementById('usersList');

// Event Listeners
userForm.addEventListener('submit', handleAddUser);

// Initialize
loadUsers();

// Functions
async function loadUsers() {
  try {
    const response = await fetch(`${API_URL}/users`, {
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('token')}`
      }
    });
    
    if (response.ok) {
      const users = await response.json();
      displayUsers(users);
    }
  } catch (error) {
    console.error('Error loading users:', error);
    usersList.innerHTML = '<div class="empty-message">Error loading users</div>';
  }
}

function displayUsers(users) {
  if (users.length === 0) {
    usersList.innerHTML = '<div class="empty-message">No users found</div>';
    return;
  }

  usersList.innerHTML = users.map(user => `
    <div class="user-card">
      <div class="user-info">
        <h3>${user.username}</h3>
        <p>${user.email}</p>
      </div>
      <div class="user-actions">
        <button class="btn-edit" onclick="editUser('${user._id}')">Edit</button>
        <button class="btn-delete" onclick="deleteUser('${user._id}')">Delete</button>
      </div>
    </div>
  `).join('');
}

async function handleAddUser(e) {
  e.preventDefault();

  const username = document.getElementById('username').value;
  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;

  try {
    const response = await fetch(`${API_URL}/users`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ username, email, password })
    });

    if (response.ok) {
      userForm.reset();
      loadUsers();
      alert('User added successfully');
    } else {
      alert('Error adding user');
    }
  } catch (error) {
    console.error('Error adding user:', error);
    alert('Error adding user');
  }
}

async function deleteUser(userId) {
  if (!confirm('Are you sure you want to delete this user?')) return;

  try {
    const response = await fetch(`${API_URL}/users/${userId}`, {
      method: 'DELETE',
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('token')}`
      }
    });

    if (response.ok) {
      loadUsers();
      alert('User deleted successfully');
    }
  } catch (error) {
    console.error('Error deleting user:', error);
  }
}

function editUser(userId) {
  alert('Edit functionality to be implemented');
}
