import { apiGet, apiPost, requireAuth } from './api.js';

requireAuth('ADMIN');

const userForm = document.getElementById('createUserForm');
const userList = document.getElementById('userList');
const status = document.getElementById('status');

userForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(userForm));
  try {
    await apiPost('/admin/users', data);
    status.textContent = 'User created';
    userForm.reset();
    loadUsers();
  } catch (err) {
    status.textContent = err.message;
  }
});

async function loadUsers() {
  status.textContent = 'Loading users...';
  try {
    const users = await apiGet('/admin/users');
    userList.innerHTML = '';
    users.forEach(u => {
      const li = document.createElement('li');
      li.textContent = `${u.name} (${u.email}) - ${u.role}`;
      userList.appendChild(li);
    });
    status.textContent = '';
  } catch (err) {
    status.textContent = err.message;
  }
}

loadUsers();
