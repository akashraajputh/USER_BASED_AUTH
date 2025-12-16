import React, { useState } from 'react'
import axios from 'axios'
import { saveAuth } from '../auth'

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' })
  const [status, setStatus] = useState(null)

  async function onSubmit(e) {
    e.preventDefault()
    try {
      // placeholder; backend auth not implemented yet
      const res = await axios.post('/api/auth/login', form)
      const token = res.data.accessToken
      saveAuth(token)
      setStatus('Logged in')
    } catch (err) {
      setStatus('Login failed (placeholder).')
    }
  }

  return (
    <div>
      <h2>Login</h2>
      <form onSubmit={onSubmit} className="form">
        <label>
          Email
          <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
        </label>
        <label>
          Password
          <input type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
        </label>
        <button type="submit">Login</button>
      </form>
      {status && <p className="status">{status}</p>}
    </div>
  )
}
