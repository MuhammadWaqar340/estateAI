import { createContext, useState, useEffect, useCallback } from 'react'
import {
  AUTH_STORAGE_KEY,
  validateCredentials,
  saveRegisteredUser,
  findUserByEmail,
} from '../data/auth'

export const AuthContext = createContext(null)

function readStoredSession() {
  try {
    const raw = localStorage.getItem(AUTH_STORAGE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw)
    if (parsed?.user && parsed?.token) return parsed
    return null
  } catch {
    return null
  }
}

export function AuthProvider({ children }) {
  const [session, setSession] = useState(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    setSession(readStoredSession())
    setIsLoading(false)
  }, [])

  const persistSession = useCallback((user) => {
    const next = {
      user,
      token: `mock-token-${user.id}-${Date.now()}`,
    }
    localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(next))
    setSession(next)
    return next
  }, [])

  const login = useCallback(async (email, password) => {
    await new Promise((r) => setTimeout(r, 600))
    const user = validateCredentials(email, password)
    if (!user) {
      throw new Error('Invalid email or password')
    }
    return persistSession(user)
  }, [persistSession])

  const signup = useCallback(async ({ name, email, password, company }) => {
    await new Promise((r) => setTimeout(r, 800))

    if (findUserByEmail(email)) {
      throw new Error('An account with this email already exists')
    }

    const newUser = {
      id: `u-${Date.now()}`,
      name: name.trim(),
      email: email.trim().toLowerCase(),
      password,
      role: 'Admin',
      company: company.trim() || 'My Real Estate Agency',
      avatar: null,
    }

    const saved = saveRegisteredUser(newUser)
    if (!saved) {
      throw new Error('Could not create account. Please try again.')
    }

    const { password: _, ...userWithoutPassword } = newUser
    return persistSession(userWithoutPassword)
  }, [persistSession])

  const logout = useCallback(() => {
    localStorage.removeItem(AUTH_STORAGE_KEY)
    setSession(null)
  }, [])

  const value = {
    user: session?.user ?? null,
    token: session?.token ?? null,
    isAuthenticated: Boolean(session?.user),
    isLoading,
    login,
    signup,
    logout,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
