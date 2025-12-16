import axios from 'axios'

export function saveAuth(token) {
  localStorage.setItem('token', token)
  try {
    const payload = JSON.parse(atob(token.split('.')[1]))
    localStorage.setItem('role', payload.role)
    localStorage.setItem('userId', payload.sub)
  } catch (e) {}
  axios.defaults.headers.common['Authorization'] = `Bearer ${token}`
}

export function loadAuth() {
  const token = localStorage.getItem('token')
  const role = localStorage.getItem('role')
  if (token) axios.defaults.headers.common['Authorization'] = `Bearer ${token}`
  return { token, role }
}

export function logout() {
  localStorage.removeItem('token')
  localStorage.removeItem('role')
  localStorage.removeItem('userId')
  delete axios.defaults.headers.common['Authorization']
}
