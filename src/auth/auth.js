import apiClient, { setToken, clearToken, isApiAvailable } from '../services/apiClient';

const AUTH_KEY = 'careercompass:auth:v1';
const USERS_KEY = 'careercompass:users:v1';
export const STUDENT_ROLE = 'student';

function safeParse(raw) {
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

function loadUsers() {
  const parsed = safeParse(localStorage.getItem(USERS_KEY));
  if (!parsed || typeof parsed !== 'object') return {};
  return parsed;
}

function saveUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

export function loadSession() {
  const parsed = safeParse(localStorage.getItem(AUTH_KEY));
  if (!parsed || typeof parsed !== 'object') return null;
  return parsed;
}

export function saveSession(session) {
  localStorage.setItem(AUTH_KEY, JSON.stringify(session));
}

export function clearSession() {
  localStorage.removeItem(AUTH_KEY);
  clearToken();
}

// ── API-backed auth (used when VITE_API_BASE_URL is set) ──

export async function registerUser({ name, email, password }) {
  if (isApiAvailable()) {
    try {
      const res = await apiClient.post('/api/auth/register', { name, email, password });
      const { token, user } = res.data;
      setToken(token);
      return user;
    } catch (err) {
      throw new Error(err.response?.data?.error || 'Registration failed');
    }
  }
  // Fallback: localStorage
  const users = loadUsers();
  const key = String(email).trim().toLowerCase();
  if (!key) throw new Error('Email is required.');
  if (users[key]) throw new Error('User already exists. Please sign in.');
  users[key] = {
    id: key,
    name: String(name || '').trim() || 'Student',
    email: key,
    password,
    role: STUDENT_ROLE,
  };
  saveUsers(users);
  return { id: key, name: users[key].name, email: key, role: STUDENT_ROLE };
}

const ALLOWED_ADMINS = {
  'admin@school.com': 'admin123'
};

export async function loginAdmin({ email, password }) {
  if (isApiAvailable()) {
    try {
      const res = await apiClient.post('/api/auth/login', { email, password });
      const { token, user } = res.data;
      if (user.role !== 'admin') throw new Error('Not authorized as Admin.');
      setToken(token);
      return user;
    } catch (err) {
      throw new Error(err.response?.data?.error || 'Not authorized as Admin.');
    }
  }
  // Fallback
  const key = String(email).trim().toLowerCase();
  if (!ALLOWED_ADMINS[key]) throw new Error('Not authorized as Admin.');
  if (ALLOWED_ADMINS[key] !== password) throw new Error('Incorrect password.');
  recordUserLogin(key);
  return { id: key, name: 'Authorized Admin', email: key, role: 'admin' };
}

export async function loginUser({ email, password }) {
  if (isApiAvailable()) {
    try {
      const res = await apiClient.post('/api/auth/login', { email, password });
      const { token, user } = res.data;
      setToken(token);
      recordUserLogin(email);
      return user;
    } catch (err) {
      throw new Error(err.response?.data?.error || 'Sign in failed');
    }
  }
  // Fallback
  const users = loadUsers();
  const key = String(email).trim().toLowerCase();
  const u = users[key];
  if (!u) throw new Error('Account not found. Please register first.');
  if (u.password !== password) throw new Error('Incorrect password.');
  recordUserLogin(key);
  return { id: u.id, name: u.name, email: u.email, role: STUDENT_ROLE };
}

export async function loginTeacher(payload) {
  if (isApiAvailable()) {
    try {
      const res = await apiClient.post('/api/auth/login', {
        email: payload.email,
        password: payload.password,
      });
      const { token, user } = res.data;
      if (user.role !== 'teacher') throw new Error('Invalid teacher credentials.');
      setToken(token);
      return user;
    } catch (err) {
      throw new Error(err.response?.data?.error || 'Invalid teacher credentials.');
    }
  }
  // Fallback
  const email = String(payload?.email || '').trim().toLowerCase();
  const password = String(payload?.password || '').trim();
  if (!email || !password) throw new Error('Email and password required.');
  if (email !== 'teacher@school.com') throw new Error('Invalid teacher email.');
  if (password !== 'teacher123') throw new Error('Incorrect password.');
  return { id: 'teacher-1', name: 'Teacher One', email: 'teacher@school.com', role: 'teacher' };
}

const LOGIN_TRACK_KEY = 'careercompass:logins:v1';

function readLoginTrack() {
  try {
    const parsed = JSON.parse(localStorage.getItem(LOGIN_TRACK_KEY));
    if (!Array.isArray(parsed)) return [];
    return parsed;
  } catch {
    return [];
  }
}

function writeLoginTrack(entries) {
  localStorage.setItem(LOGIN_TRACK_KEY, JSON.stringify(entries));
}

export function recordUserLogin(email) {
  const normalized = String(email || '').trim().toLowerCase();
  if (!normalized) return;
  const entries = readLoginTrack();
  entries.unshift({ email: normalized, at: Date.now() });
  if (entries.length > 200) entries.length = 200;
  writeLoginTrack(entries);
}

export function loadLoginEntries(limit = 50) {
  const entries = readLoginTrack();
  const sliced = entries.slice(0, limit);
  return sliced;
}
