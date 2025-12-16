import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import axios from 'axios'

function sampleStores() {
  return [
    { id: 1, name: 'Alpha Books and Goods', address: '123 Main St', email: 'alpha@store.com' },
    { id: 2, name: 'Beta Market and Supplies', address: '456 Side Ave', email: 'beta@store.com' }
  ]
}

export default function Stores() {
  const [stores, setStores] = useState([])
  const [query, setQuery] = useState('')

  useEffect(() => {
    async function load() {
      try {
        const res = await axios.get('/api/stores')
        setStores(res.data)
      } catch (_) {
        setStores(sampleStores())
      }
    }
    load()
  }, [])

  const filtered = stores.filter(s => (s.name + s.address).toLowerCase().includes(query.toLowerCase()))

  return (
    <div>
      <h2>Stores</h2>
      <div className="toolbar">
        <input placeholder="Search by name or address" value={query} onChange={(e) => setQuery(e.target.value)} />
      </div>
      <ul className="list">
        {filtered.map(s => (
          <li key={s.id} className="list-item">
            <div>
              <strong>{s.name}</strong>
              <div className="muted">{s.address}</div>
            </div>
            <div className="actions">
              <Link to={`/stores/${s.id}`}>View</Link>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
