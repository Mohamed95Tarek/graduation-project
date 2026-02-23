import { setAuth } from './api.js';

const form = document.getElementById('loginForm');
const statusEl = document.getElementById('loginStatus');

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  statusEl.textContent = 'Signing in...';
  const data = Object.fromEntries(new FormData(form));
  try {
    const res = await fetch('/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    if (!res.ok) throw new Error('Invalid credentials');
    const body = await res.json();
    setAuth(body);
    statusEl.textContent = 'Success! Redirecting...';
    if (body.role === 'ADMIN') window.location.href = '/admin/';
    else if (body.role === 'INSTRUCTOR') window.location.href = '/instructor/';
    else window.location.href = '/student/';
  } catch (err) {
    statusEl.textContent = err.message;
  }
});
