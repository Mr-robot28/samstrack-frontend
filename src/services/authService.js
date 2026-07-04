import api from './axios'

// Matches UserController exactly.
// loginUser resolves to `null` (HTTP 200) on a bad username/password —
// it does NOT return 401/404 — so callers must check the payload, not the
// status code, to detect invalid credentials.
export const loginUser = (credentials) => api.post('/user/login-user', credentials)

// registerUser resolves to 1 (created) or 3 (username already taken).
export const registerUser = (payload) => api.post('/user/register-user', payload)
