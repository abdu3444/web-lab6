import { useEffect, useReducer } from 'react'
import { fetchPosts } from './api/postsApi.js'
import { initialState, postsReducer } from './reducer/postsReducer.js'
import PostList from './components/PostList.jsx'

function App() {
  const [state, dispatch] = useReducer(postsReducer, initialState)
  const { posts, loading, error } = state

  useEffect(() => {
    const controller = new AbortController()

    async function loadPosts() {
      dispatch({ type: 'FETCH_START' })
      try {
        const data = await fetchPosts(controller.signal)
        dispatch({ type: 'FETCH_SUCCESS', payload: data })
      } catch (err) {
        // the request was cancelled because the component unmounted
        if (err.name === 'AbortError') return
        dispatch({ type: 'FETCH_ERROR', payload: err.message })
      }
    }

    loadPosts()

    // cleanup: cancel the request if the component unmounts
    return () => controller.abort()
  }, [])

  return (
    <div className="container">
      <h1>Post Dashboard</h1>
      {loading && <p>Loading posts...</p>}
      {error && <p className="error">Error: {error}</p>}
      {!loading && !error && posts.length === 0 && <p>No posts found.</p>}
      {!loading && !error && posts.length > 0 && <PostList posts={posts} />}
    </div>
  )
}

export default App
