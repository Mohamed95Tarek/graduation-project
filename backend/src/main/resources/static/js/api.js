const STORAGE_KEY = 'lmsToken';
const ROLE_KEY = 'lmsRole';
const EMAIL_KEY = 'lmsEmail';
const USERID_KEY = 'lmsUserId';

export function getToken() {
  return localStorage.getItem(STORAGE_KEY);
}
export function getRole() {
  return localStorage.getItem(ROLE_KEY);
}
export function getEmail() {
  return localStorage.getItem(EMAIL_KEY);
}
export function setAuth({ token, role, email, userId }) {
  localStorage.setItem(STORAGE_KEY, token);
  localStorage.setItem(ROLE_KEY, role);
  localStorage.setItem(EMAIL_KEY, email);
  localStorage.setItem(USERID_KEY, userId);
}
export function clearAuth() {
  localStorage.removeItem(STORAGE_KEY);
  localStorage.removeItem(ROLE_KEY);
  localStorage.removeItem(EMAIL_KEY);
  localStorage.removeItem(USERID_KEY);
}

function headers(json = true) {
  const h = {};
  if (json) h['Content-Type'] = 'application/json';
  const t = getToken();
  if (t) h['Authorization'] = 'Bearer ' + t;
  return h;
}

export async function apiGet(url) {
  const res = await fetch(url, { headers: headers(false) });
  if (res.status === 401) throw new Error('Unauthorized');
  if (!res.ok) throw new Error(`Request failed: ${res.status}`);
  return res.json();
}

export async function apiPost(url, data) {
  const res = await fetch(url, { method: 'POST', headers: headers(), body: JSON.stringify(data) });
  if (!res.ok) throw new Error(`Request failed: ${res.status}`);
  return res.json();
}

export async function apiPostForm(url, formData) {
  const h = headers(false);
  const res = await fetch(url, { method: 'POST', headers: h, body: formData });
  if (!res.ok) throw new Error(`Request failed: ${res.status}`);
  return res.json();
}

export function requireAuth(targetRole) {
  const token = getToken();
  if (!token) {
    window.location.href = '/login.html';
    return false;
  }
  if (targetRole && getRole() !== targetRole) {
    alert('Wrong role, redirecting to home');
    window.location.href = '/';
    return false;
  }
  return true;
}
