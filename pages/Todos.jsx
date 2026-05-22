import { useState, useEffect } from 'react'

function Todos() {
  const [todos, setTodos] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [activeId, setActiveId] = useState(null)

  useEffect(() => {
    async function fetchTodos() {
      try {
        const res = await fetch('https://jsonplaceholder.typicode.com/todos')
        const data = await res.json()
        setTodos(data)
      } catch (error) {
        setError(error.message)
      } finally {
        setLoading(false)
      }
    }
    fetchTodos()
  }, [])

  if (error) return <div className="error">Xato: {error}</div>

  return (
    <div className="todos-page">
      {loading ? (
        <div className="loading">Yuklanmoqda...</div>
      ) : (
        <div className="todos-grid">
          {todos.map((todo) => (
            <div
              key={todo.id}
              className={`todo-card ${activeId === todo.id ? 'active' : ''}`}
              onClick={() => setActiveId(activeId === todo.id ? null : todo.id)}
            >
              <span className="todo-id">#{todo.id}</span>
              <p className="todo-title">{todo.title}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default Todos