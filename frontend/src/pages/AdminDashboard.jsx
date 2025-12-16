import React, { useEffect, useState } from 'react'
import axios from 'axios'

export default function AdminDashboard(){
  const [stats, setStats] = useState(null)

  useEffect(()=>{
    async function load(){
      try{
        const res = await axios.get('/api/admin/stats')
        setStats(res.data)
      }catch(e){
        setStats({ totalUsers: '—', totalStores: '—', totalRatings: '—' })
      }
    }
    load()
  }, [])

  return (
    <div>
      <h2>Admin Dashboard</h2>
      <div className="card">
        <div>Total Users: {stats?.totalUsers}</div>
        <div>Total Stores: {stats?.totalStores}</div>
        <div>Total Ratings: {stats?.totalRatings}</div>
      </div>
    </div>
  )
}
