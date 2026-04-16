import { createContext, useMemo, useState } from 'react'
import { login, register, logout } from '../services/auth.service'
import { getToken } from '../services/api'

export const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [token, setTokenState] = useState(() => getToken())

  const signIn = async (payload) => {
    const data = await login(payload)
    setTokenState(getToken())
    return data
  }

  const signUp = async (payload) => {
    const data = await register(payload)
    setTokenState(getToken())
    return data
  }

  const signOut = () => {
    logout()
    setTokenState(null)
  }

  const value = useMemo(
    () => ({
      token,
      isAuthenticated: Boolean(token),
      signIn,
      signUp,
      signOut,
    }),
    [token]
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
