import { useEffect, useMemo, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import '../src/App.css'
import '../src/index.css'
import PostCard from '../src/components/PostCard.jsx'
import PostEditor from '../src/components/PostEditor.jsx'
import StatusBanner from '../src/components/StatusBanner.jsx'
import {
  createPostAsync,
  deletePostAsync,
  fetchPostsAsync,
  selectPostsState,
  updatePostAsync,
} from './redux/postsSlice.js'

const INITIAL_FORM = {
  title: '',
  body: '',
}

function App() {
  const dispatch = useDispatch()
  const {
    items,
    loading,
    submitting,
    deletingIds,
    error,
    lastAction,
    lastUpdated,
  } = useSelector(selectPostsState)
  const [formValues, setFormValues] = useState(INITIAL_FORM)
  const [editingId, setEditingId] = useState(null)
  const [formError, setFormError] = useState('')

  useEffect(() => {
    dispatch(fetchPostsAsync())
  }, [dispatch])

  const isEditing = editingId !== null

  const dashboardSummary = useMemo(
    () => [
      {
        label: 'Visible posts',
        value: items.length,
        helper: 'Same CRUD workflow, now powered by Redux Toolkit.',
      },
      {
        label: 'Redux style',
        value: 'Toolkit',
        helper: 'Reducers and actions live together inside a single slice.',
      },
      {
        label: 'Async flow',
        value: 'createAsyncThunk',
        helper: 'Request lifecycle actions are generated automatically.',
      },
    ],
    [items.length],
  )

  const resetForm = () => {
    setFormValues(INITIAL_FORM)
    setEditingId(null)
    setFormError('')
  }

  const handleSubmit = async (event) => {
    event.preventDefault()

    const title = formValues.title.trim()
    const body = formValues.body.trim()

    if (!title || !body) {
      setFormError('Title and description are both required.')
      return
    }

    setFormError('')

    try {
      if (isEditing) {
        await dispatch(
          updatePostAsync({
            postId: editingId,
            payload: { title, body, userId: 1 },
          }),
        ).unwrap()
      } else {
        await dispatch(
          createPostAsync({
            title,
            body,
            userId: 1,
          }),
        ).unwrap()
      }

      resetForm()
    } catch {
      // The slice stores the API failure for the status banner.
    }
  }

  const handleEdit = (post) => {
    setEditingId(post.id)
    setFormValues({
      title: post.title,
      body: post.body,
    })
    setFormError('')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleDelete = (postId) => {
    dispatch(deletePostAsync(postId))

    if (editingId === postId) {
      resetForm()
    }
  }

  return (
    <main className="app-shell">
      <section className="hero-panel">
        <div className="hero-copy">
          <p className="eyebrow">Redux Toolkit CRUD</p>
          <h1>Modern Redux version for learning the cleaner workflow.</h1>
          <p className="hero-text">
            This version keeps the same product behavior while replacing manual
            action types and reducers with `createSlice`, `configureStore`, and
            `createAsyncThunk`.
          </p>
          <a className="hero-link" href="/">
            Open the classic Redux version
          </a>
        </div>

        <div className="summary-grid" aria-label="Redux Toolkit summary">
          {dashboardSummary.map((item) => (
            <article className="summary-card" key={item.label}>
              <p>{item.label}</p>
              <strong>{item.value}</strong>
              <span>{item.helper}</span>
            </article>
          ))}
        </div>
      </section>

      <StatusBanner
        error={error || formError}
        lastAction={lastAction}
        lastUpdated={lastUpdated}
      />

      <section className="workspace">
        <PostEditor
          formValues={formValues}
          isEditing={isEditing}
          isSubmitting={submitting}
          onCancel={resetForm}
          onChange={setFormValues}
          onSubmit={handleSubmit}
        />

        <section className="board-panel">
          <div className="board-header">
            <div>
              <p className="section-label">Toolkit board</p>
              <h2>Compare the same CRUD behavior</h2>
            </div>
            <button
              className="ghost-button"
              onClick={() => dispatch(fetchPostsAsync())}
              disabled={loading}
              type="button"
            >
              {loading ? 'Refreshing...' : 'Refresh data1'}
            </button>
          </div>

          {loading ? (
            <div className="empty-state">
              <h3>Loading posts</h3>
              <p>Toolkit is fetching the same API records for comparison.</p>
            </div>
          ) : items.length === 0 ? (
            <div className="empty-state">
              <h3>No posts found</h3>
              <p>Create a post from the form to see the slice update instantly.</p>
            </div>
          ) : (
            <div className="post-grid">
              {items.map((post) => (
                <PostCard
                  key={post.id}
                  isDeleting={deletingIds.includes(post.id)}
                  isEditing={editingId === post.id}
                  onDelete={handleDelete}
                  onEdit={handleEdit}
                  post={post}
                />
              ))}
            </div>
          )}
        </section>
      </section>
    </main>
  )
}

export default App
