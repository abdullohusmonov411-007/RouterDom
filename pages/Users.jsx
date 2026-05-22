import { useState, useEffect } from 'react'

function Users() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [activeId, setActiveId] = useState(null)

  useEffect(() => {
    async function fetchUsers() {
      try {
        const res = await fetch('https://jsonplaceholder.typicode.com/users')
        const data = await res.json()
        setUsers(data)
      } catch (error) {
        setError(error.message)
      } finally {
        setLoading(false)
      }
    }
    fetchUsers()
  }, [])

  if (error) return <div className="error">Xato: {error}</div>

  return (
    <div className="users-page">
      {loading ? (
        <div className="loading">Yuklanmoqda...</div>
      ) : (
        <div className="users-grid">
          {users.map((user) => (
            <div
              key={user.id}
              className={`user-card ${activeId === user.id ? 'active' : ''}`}
              onClick={() => setActiveId(activeId === user.id ? null : user.id)}
            >
              <h3 className="user-name">Name: {user.name}</h3>
              <p className="user-city">Cits: {user.address.city}</p>
              <p className="user-website">Website: {user.website}</p>
              <p className="user-phone">Phone: {user.phone}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default Users
