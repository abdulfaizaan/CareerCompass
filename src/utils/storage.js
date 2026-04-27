import apiClient, { isApiAvailable } from '../services/apiClient';

const APP_KEY_PREFIX = 'careercompass:v1:';

function keyFor(userId) {
  const id = String(userId || 'anon').trim().toLowerCase();
  return `${APP_KEY_PREFIX}${id}`;
}

export async function loadAppState(userId) {
  if (isApiAvailable() && userId && userId !== 'anon') {
    try {
      const [profileRes, attemptsRes, recsRes] = await Promise.all([
        apiClient.get('/api/profile').catch(() => ({ data: null })),
        apiClient.get('/api/tests/attempts').catch(() => ({ data: [] })),
        apiClient.get('/api/recommendations').catch(() => ({ data: [] }))
      ]);

      const profile = profileRes.data || {};
      return {
        profileComplete: Boolean(profile.grade && profile.stream && profile.interest),
        profile,
        attempts: attemptsRes.data || [],
        recommendations: recsRes.data || []
      };
    } catch (err) {
      console.error('Failed to load app state from API', err);
      return null;
    }
  }

  // Fallback to localStorage
  try {
    const raw = localStorage.getItem(keyFor(userId));
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return null;
    return parsed;
  } catch {
    return null;
  }
}

export async function saveAppState(userId, state) {
  if (isApiAvailable() && userId && userId !== 'anon') {
    // Note: attempts and recommendations are handled by their respective endpoints.
    // We only need to save the profile part here if it exists.
    if (state && state.profile) {
      try {
        await apiClient.put('/api/profile', state.profile);
      } catch (err) {
        console.error('Failed to save profile to API', err);
      }
    }
    // We still save to localStorage for offline cache
  }

  try {
    localStorage.setItem(keyFor(userId), JSON.stringify(state));
  } catch {
    // ignore storage failures (private mode / quota)
  }
}

export function clearAppState(userId) {
  try {
    localStorage.removeItem(keyFor(userId));
  } catch {
    // ignore
  }
}
