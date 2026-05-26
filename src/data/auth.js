import { users } from './users'

/** Demo accounts — replace with API login when backend is ready */
export const DEMO_ACCOUNTS = [
  { email: 'james@estateai.com', password: 'demo1234', userId: 'u1' },
  { email: 'sarah@estateai.com', password: 'demo1234', userId: 'u2' },
  { email: 'marcus@estateai.com', password: 'demo1234', userId: 'u3' },
  { email: 'elena@estateai.com', password: 'demo1234', userId: 'u4' },
]

export const AUTH_STORAGE_KEY = 'estate-ai-auth'
export const MOCK_USERS_STORAGE_KEY = 'estate-ai-mock-users'

export function getUserById(userId) {
  const registered = getRegisteredUsers()
  return (
    registered.find((u) => u.id === userId) ||
    users.find((u) => u.id === userId) ||
    null
  )
}

export function getRegisteredUsers() {
  try {
    const raw = localStorage.getItem(MOCK_USERS_STORAGE_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

export function saveRegisteredUser(user) {
  const list = getRegisteredUsers()
  const exists = list.some((u) => u.email.toLowerCase() === user.email.toLowerCase())
  if (exists) return false
  list.push(user)
  localStorage.setItem(MOCK_USERS_STORAGE_KEY, JSON.stringify(list))
  return true
}

export function findUserByEmail(email) {
  const normalized = email.trim().toLowerCase()
  const registered = getRegisteredUsers().find((u) => u.email.toLowerCase() === normalized)
  if (registered) return registered
  return users.find((u) => u.email.toLowerCase() === normalized) || null
}

export function validateCredentials(email, password) {
  const normalized = email.trim().toLowerCase()
  const demo = DEMO_ACCOUNTS.find(
    (a) => a.email.toLowerCase() === normalized && a.password === password,
  )
  if (demo) return getUserById(demo.userId)

  const registered = getRegisteredUsers().find(
    (u) => u.email.toLowerCase() === normalized && u.password === password,
  )
  if (registered) {
    const { password: _, ...user } = registered
    return user
  }

  return null
}
