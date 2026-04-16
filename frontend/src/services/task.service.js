import { request } from './api'

export const getTasks = async (params) => {
  const query = params ? new URLSearchParams(params).toString() : ''
  const suffix = query ? `?${query}` : ''
  return request(`/tasks${suffix}`)
}

export const getTaskById = async (taskId) => {
  return request(`/tasks/${taskId}`)
}

export const createTask = async (payload) => {
  return request('/tasks', {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}

export const updateTask = async (taskId, payload) => {
  return request(`/tasks/${taskId}`, {
    method: 'PATCH',
    body: JSON.stringify(payload),
  })
}

export const deleteTask = async (taskId) => {
  return request(`/tasks/${taskId}`, {
    method: 'DELETE',
  })
}

export const getTaskStats = async () => {
  return request('/tasks/stats')
}
