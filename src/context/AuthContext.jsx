import { createContext, useContext, useEffect, useState, useCallback } from 'react'
import { loginUser as apiLogin } from '../services/authService'
import { STORAGE_KEY } from '../utils/constants'

const AuthContext = createContext(null)

// Reads the persisted session once at boot so refreshing the page doesn't
// kick the user back to /login.
const readStoredUser = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(readStoredUser)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (user) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(user))
    } else {
      localStorage.removeItem(STORAGE_KEY)
    }
  }, [user])

  const login = useCallback(async (credentials) => {
    setLoading(true)
    try {
      const { data } = await apiLogin(credentials)
      // Important: /user/login-user answers with HTTP 200 and a `null`
      // body on a wrong username/password — it never sends 401/404. A
      // truthy check on `data.username` is the only reliable way to tell
      // a real session from a rejected one.
      if (!data || !data.username) {
        const err = new Error('Invalid username or password')
        err.code = 'INVALID_CREDENTIALS'
        throw err
      }
      setUser(data)
      return data
    } finally {
      setLoading(false)
    }
  }, [])

  const logout = useCallback(() => setUser(null), [])

  // Lets other pages (Profile, Users) merge fresh fields after an update.
  const patchUser = useCallback((patch) => {
    setUser((prev) => (prev ? { ...prev, ...patch } : prev))
  }, [])

  const value = {
    user,
    loading,
    isAuthenticated: !!user,
    login,
    logout,
    patchUser
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export const useAuthContext = () => {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuthContext must be used inside <AuthProvider>')
  return ctx
}
