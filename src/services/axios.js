import axios from 'axios'
import { STORAGE_KEY } from '../utils/constants'

// Single axios instance — every service imports from here so the base URL
// and error handling stay consistent across the app.
const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8091',
  headers: { 'Content-Type': 'application/json' },
  timeout: 15000
})

// If the backend ever starts returning 401 (e.g. a future auth layer),
// clear the stale session instead of leaving the user stuck on a broken page.
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem(STORAGE_KEY)
      if (window.location.pathname !== '/login') {
        window.location.href = '/login'
      }
    }
    return Promise.reject(error)
  }
)

export default api
