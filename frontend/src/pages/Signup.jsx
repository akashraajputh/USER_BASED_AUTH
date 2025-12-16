import React, { useState } from 'react'
import axios from 'axios'

const nameValid = (v) => v.length >= 20 && v.length <= 60
const addressValid = (v) => v.length <= 400
const passwordValid = (v) => /^(?=.*[A-Z])(?=.*[^A-Za-z0-9]).{8,16}$/.test(v)

export default function Signup() {
  const [form, setForm] = useState({ name: '', email: '', address: '', password: '' })
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState(null)

  function validate() {
    const e = {}
    if (!nameValid(form.name)) e.name = 'Name must be 20-60 characters.'
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.email)) e.email = 'Invalid email.'
    if (!addressValid(form.address)) e.address = 'Address too long.'
    if (!passwordValid(form.password)) e.password = 'Password 8-16 chars, include uppercase and special char.'
    return e
  }

  async function onSubmit(ev) {
    ev.preventDefault()
    const e = validate()
    setErrors(e)
    if (Object.keys(e).length) return
    try {
      // replace with real API endpoint when ready
      await axios.post('/api/auth/signup', form)
      setStatus('Account created (API call placeholder).')
    } catch (err) {
      setStatus('Signup failed (placeholder).')
    }
  }

  return (
    <div>
      <h2>Sign Up</h2>
      <form onSubmit={onSubmit} className="form">
        <label>
          Name
          <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          {errors.name && <small className="error">{errors.name}</small>}
        </label>
        <label>
          Email
          <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
          {errors.email && <small className="error">{errors.email}</small>}
        </label>
        <label>
          Address
          <textarea value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} />
          {errors.address && <small className="error">{errors.address}</small>}
        </label>
        <label>
          Password
          <input type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
          {errors.password && <small className="error">{errors.password}</small>}
        </label>
        <button type="submit">Sign Up</button>
      </form>
      {status && <p className="status">{status}</p>}
    </div>
  )
}
