import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import axios from 'axios'

function getUserRating(storeId) {
  const key = `rating_store_${storeId}`
  const v = localStorage.getItem(key)
  return v ? Number(v) : null
}

function setUserRating(storeId, value) {
  const key = `rating_store_${storeId}`
  localStorage.setItem(key, String(value))
}

export default function StoreDetail() {
  const { id } = useParams()
  const [store, setStore] = useState(null)
  const [userRating, setUserRatingState] = useState(getUserRating(id))
  const [avg, setAvg] = useState(null)

  useEffect(() => {
    async function load() {
      try {
        const res = await axios.get(`/api/stores/${id}`)
        setStore(res.data)
        setAvg(res.data.averageRating ?? null)
      } catch (_) {
        setStore({ id, name: `Store ${id}`, address: 'Unknown' })
      }
    }
    load()
  }, [id])

  function submitRating(v) {
    // placeholder for API call
    setUserRating(id, v)
    setUserRatingState(v)
    // ideally re-fetch average from backend
    setAvg(prev => (prev ? ((prev * 1 + v) / 2).toFixed(1) : v))
  }

  if (!store) return <div>Loading...</div>

  return (
    <div>
      <h2>{store.name}</h2>
      <div className="muted">{store.address}</div>
      <div className="rating-row">
        <div>Average Rating: {avg ?? '—'}</div>
        <div>Your Rating: {userRating ?? 'Not submitted'}</div>
      </div>

      <div className="rate-box">
        <label>
          Submit or modify rating
          <select value={userRating ?? ''} onChange={(e) => submitRating(Number(e.target.value))}>
            <option value="">-- choose --</option>
            {[1,2,3,4,5].map(n => <option key={n} value={n}>{n}</option>)}
          </select>
        </label>
      </div>
    </div>
  )
}
