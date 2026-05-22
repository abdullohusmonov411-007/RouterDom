import { useState, useEffect } from 'react'

function Posts() {
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [activeId, setActiveId] = useState(null)

  useEffect(() => {
    async function fetchPosts() {
      try {
        const res = await fetch('https://jsonplaceholder.typicode.com/posts')
        const data = await res.json()
        setPosts(data)
      } catch (error) {
        setError(error.message)
      } finally {
        setLoading(false)
      }
    }
    fetchPosts()
  }, [])

  if (error) return <div className="error">Xato: {error}</div>

  return (
    <div className="posts-page">
      {loading ? (
        <div className="loading">Yuklanmoqda...</div>
      ) : (
        <div className="posts-grid">
          {posts.map((post) => (
            <div
              key={post.id}
              className={`post-card ${activeId === post.id ? 'active' : ''}`}
              onClick={() => setActiveId(activeId === post.id ? null : post.id)}
            >
              <h3 className="post-title">Title: {post.title}</h3>
              <p className="post-body">{post.body}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default Posts
