import { useEffect, useReducer, useState } from 'react'
import { fetchPosts } from './api/postsApi.js'
import { initialState, postsReducer } from './reducer/postsReducer.js'
import PostList from './components/PostList.jsx'
import FilterForm from './components/FilterForm.jsx'

function App() {
  const [state, dispatch] = useReducer(postsReducer, initialState)
  const { posts, loading, error } = state
  const [filter, setFilter] = useState('')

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

  // derived state: calculated during render, never stored
  const query = filter.trim().toLowerCase()
  const filteredPosts = query
    ? posts.filter((post) => post.title.toLowerCase().includes(query))
    : posts

  return (
    <div className="container">
      <h1>Post Dashboard</h1>
      <FilterForm value={filter} onChange={setFilter} />
      {loading && <p>Loading posts...</p>}
      {error && <p className="error">Error: {error}</p>}
      {!loading && !error && filteredPosts.length === 0 && <p>No posts found.</p>}
      {!loading && !error && filteredPosts.length > 0 && <PostList posts={filteredPosts} />}
    </div>
  )
}

export default App
