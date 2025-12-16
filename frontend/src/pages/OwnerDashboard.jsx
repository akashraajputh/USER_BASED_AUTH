import React, { useEffect, useState } from 'react'
import axios from 'axios'

export default function OwnerDashboard(){
  const [stores, setStores] = useState([])

  useEffect(()=>{
    async function load(){
      try{
        const res = await axios.get('/api/owner/dashboard')
        setStores(res.data)
      }catch(e){
        setStores([])
      }
    }
    load()
  }, [])

  return (
    <div>
      <h2>Owner Dashboard</h2>
      {stores.map(s=> (
        <div key={s.id} className="list-item">
          <div>
            <strong>{s.name}</strong>
            <div className="muted">{s.address}</div>
          </div>
          <div>
            Avg: {s.averageRating ?? '—'}
            <div>
              {s.ratings?.map(r => <div key={r.id}>{r.user?.name}: {r.value}</div>)}
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
