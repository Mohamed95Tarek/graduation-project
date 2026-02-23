import { createContext, useContext, useState, useEffect } from 'react'
import api from '../services/api'

const AuthContext = createContext()

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('user')
    return saved ? JSON.parse(saved) : null
  })
  const [role, setRole] = useState(() => localStorage.getItem('role'))
  const [loading, setLoading] = useState(true)

  const isLoggedIn = !!user

  useEffect(() => {
    const token = localStorage.getItem('token')
    if (token) {
      api.get('/auth/me')
        .then(res => {
          const u = { id: res.data.userId, name: res.data.name, email: res.data.email }
          setUser(u)
          setRole(res.data.role.toLowerCase())
          localStorage.setItem('user', JSON.stringify(u))
          localStorage.setItem('role', res.data.role.toLowerCase())
        })
        .catch(() => {
          localStorage.removeItem('token')
          localStorage.removeItem('user')
          localStorage.removeItem('role')
          setUser(null)
          setRole(null)
        })
        .finally(() => setLoading(false))
    } else {
      setLoading(false)
    }
  }, [])

  async function login(email, password) {
    const res = await api.post('/auth/login', { email, password })
    const { token, role: userRole, userId, name } = res.data
    const u = { id: userId, name, email }
    localStorage.setItem('token', token)
    localStorage.setItem('user', JSON.stringify(u))
    localStorage.setItem('role', userRole.toLowerCase())
    setUser(u)
    setRole(userRole.toLowerCase())
    return userRole.toLowerCase()
  }

  function logout() {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    localStorage.removeItem('role')
    setUser(null)
    setRole(null)
  }

  return (
    <AuthContext.Provider value={{ user, role, isLoggedIn, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}
