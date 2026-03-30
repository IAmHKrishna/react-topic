import { useEffect, useMemo, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import './App.css'
import PostEditor from './components/PostEditor.jsx'
import PostCard from './components/PostCard.jsx'
import StatusBanner from './components/StatusBanner.jsx'
import {
  createPost,
  deletePost,
  fetchPosts,
  updatePost,
} from './redux/actions/postsActions.js'

const INITIAL_FORM = {
  title: '',
  body: '',
}

function App() {
  const dispatch = useDispatch()
  const { items, loading, submitting, deletingIds, error, lastAction, lastUpdated } =
    useSelector((state) => state.posts)
  const [formValues, setFormValues] = useState(INITIAL_FORM)
  const [editingId, setEditingId] = useState(null)
  const [formError, setFormError] = useState('')

  useEffect(() => {
    dispatch(fetchPosts())
  }, [dispatch])

  const isEditing = editingId !== null

  const dashboardSummary = useMemo(
    () => [
      {
        label: 'Visible posts',
        value: items.length,
        helper: 'Fetched from JSONPlaceholder and managed locally after edits.',
      },
      {
        label: 'Open mode',
        value: isEditing ? 'Editing' : 'Creating',
        helper: isEditing
          ? 'Update the selected record and keep the rest of the list intact.'
          : 'Draft a new post and prepend it to the board.',
      },
      {
        label: 'API strategy',
        value: 'Redux thunk',
        helper: 'All network requests flow through async action creators.',
      },
    ],
    [isEditing, items.length],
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

    const payload = {
      title,
      body,
      userId: 1,
    }

    try {
      if (isEditing) {
        await dispatch(updatePost(editingId, payload))
      } else {
        await dispatch(createPost(payload))
      }

      resetForm()
    } catch {
      // The reducer already stores the request failure for the status banner.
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
    dispatch(deletePost(postId))

    if (editingId === postId) {
      resetForm()
    }
  }

  return (
    <main className="app-shell">
      <section className="hero-panel">
        <div className="hero-copy">
          <p className="eyebrow">Classic Redux CRUD</p>
          <h1>Production-style posts manager with thunk-powered API calls.</h1>
          <p className="hero-text">
            This demo uses legacy Redux architecture, structured async actions,
            and a clean React interface to create, read, update, and delete posts.
          </p>
          <a className="hero-link" href="/rtk.html">
            Open the Redux Toolkit learning version
          </a>
          <a className="hero-link" href="/practice.html">
            Open the React hooks practice source
          </a>
        </div>

        <div className="summary-grid" aria-label="Application summary">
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
              <p className="section-label">Posts board</p>
              <h2>Manage API-backed records</h2>
            </div>
            <button
              className="ghost-button"
              onClick={() => dispatch(fetchPosts())}
              disabled={loading}
              type="button"
            >
              {loading ? 'Refreshing...' : 'Refresh data2'}
            </button>
          </div>

          {loading ? (
            <div className="empty-state">
              <h3>Loading posts</h3>
              <p>Fetching records from the API and syncing the board.</p>
            </div>
          ) : items.length === 0 ? (
            <div className="empty-state">
              <h3>No posts found</h3>
              <p>Create a new one from the editor to populate the board.</p>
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
