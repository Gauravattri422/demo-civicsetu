const API_ROOT = (import.meta.env.VITE_API_URL || 'http://localhost:3000') + '/api/auth';

async function request(path, { method = 'GET', body, token } = {}) {
  const res = await fetch(`${API_ROOT}${path}`, {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {})
    },
    body: body ? JSON.stringify(body) : undefined,
    credentials: 'include'
  });
  let data = {};
  try { data = await res.json(); } catch (_) { }
  if (!res.ok) {
    const message = data?.error || data?.message || `Request failed (${res.status})`;
    throw new Error(message);
  }
  return data;
}

export async function userSignup(payload) {
  // payload should include: name, username, email, password, phone, age, gender
  const data = await request('/register', { method: 'POST', body: payload });
  return data; // { user, token }
}

export async function userSignin({ email, phone, username, password }) {
  // Support multiple login methods: email, phone, or username
  const loginData = { password };

  if (email) {
    loginData.email = email;
  } else if (phone) {
    loginData.phone = phone;
  } else if (username) {
    loginData.username = username;
  }

  return request('/login', { method: 'POST', body: loginData });
}

export async function adminSignin({ email, password }) {
  return request('/login', { method: 'POST', body: { email, password } });
}

export async function adminSignup(payload, token) {
  return request('/register-admin', { method: 'POST', body: payload, token });
}

export function storeAuth({ user, token }) {
  if (token) localStorage.setItem('token', token);
  if (user) localStorage.setItem('user', JSON.stringify(user));
}

export function clearAuth() {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
}
