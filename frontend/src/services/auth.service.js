import { request, setToken, clearToken } from './api'

export const register = async (payload) => {
  const data = await request('/auth/register', {
    method: 'POST',
    body: JSON.stringify(payload),
  })

  if (data?.token) {
    setToken(data.token)
  }

  return data
}

export const login = async (payload) => {
  const data = await request('/auth/login', {
    method: 'POST',
    body: JSON.stringify(payload),
  })

  if (data?.token) {
    setToken(data.token)
  }

  return data
}

export const logout = () => {
  clearToken()
}
