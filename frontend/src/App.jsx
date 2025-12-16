import React from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import Signup from './pages/Signup'
import Login from './pages/Login'
import Stores from './pages/Stores'
import StoreDetail from './pages/StoreDetail'
import AdminDashboard from './pages/AdminDashboard'
import OwnerDashboard from './pages/OwnerDashboard'
import { loadAuth, logout } from './auth'

export default function App() {
  const auth = loadAuth()
  return (
    <div className="app">
      <header className="header">
        <h1>Stores Rating</h1>
        <nav>
          <Link to="/">Stores</Link>
          {auth.role === 'ADMIN' && <Link to="/admin">Admin</Link>}
          {auth.role === 'OWNER' && <Link to="/owner">Owner</Link>}
          <Link to="/signup">Sign Up</Link>
          <Link to="/login">Login</Link>
          {auth.token && <a href="#" onClick={(e)=>{e.preventDefault(); logout(); window.location.reload()}}>Logout</a>}
        </nav>
      </header>
      <main className="container">
        <Routes>
          <Route path="/" element={<Stores />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/login" element={<Login />} />
          <Route path="/stores/:id" element={<StoreDetail />} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/owner" element={<OwnerDashboard />} />
        </Routes>
      </main>
    </div>
  )
}
