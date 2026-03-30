import { useEffect, useRef, useState } from 'react'

const PAGE_SIZE = 6
const TOTAL_ITEMS = 30

const mockCatalog = Array.from({ length: TOTAL_ITEMS }, (_, index) => ({
  id: index + 1,
  title: `Frontend pattern ${index + 1}`,
  category: ['Hooks', 'Lists', 'Async UI'][index % 3],
  summary:
    'A small practice item that arrives from a mocked paginated API response.',
}))

function fetchMockPage(page, limit = PAGE_SIZE) {
  const startIndex = (page - 1) * limit
  const endIndex = startIndex + limit
  const items = mockCatalog.slice(startIndex, endIndex)

  return new Promise((resolve) => {
    window.setTimeout(() => {
      resolve({
        items,
        hasMore: endIndex < mockCatalog.length,
      })
    }, 700)
  })
}

function FeedCard({ item }) {
  return (
    <article className="scroll-card">
      <div className="scroll-card__meta">
        <span>#{item.id}</span>
        <span>{item.category}</span>
      </div>
      <h4>{item.title}</h4>
      <p>{item.summary}</p>
    </article>
  )
}

function InfiniteScrollExample() {
  const [items, setItems] = useState([])
  const [page, setPage] = useState(1)
  const [isLoading, setIsLoading] = useState(false)
  const [hasMore, setHasMore] = useState(true)
  const [error, setError] = useState('')
  const sentinelRef = useRef(null)

  useEffect(() => {
    let isCancelled = false

    async function loadPage() {
      setIsLoading(true)
      setError('')

      try {
        const response = await fetchMockPage(page)

        if (isCancelled) {
          return
        }

        setItems((currentItems) => [...currentItems, ...response.items])
        setHasMore(response.hasMore)
      } catch {
        if (!isCancelled) {
          setError('Something went wrong while loading the next page.')
        }
      } finally {
        if (!isCancelled) {
          setIsLoading(false)
        }
      }
    }

    loadPage()

    return () => {
      isCancelled = true
    }
  }, [page])

  useEffect(() => {
    const sentinel = sentinelRef.current

    if (!sentinel || !hasMore || isLoading) {
      return undefined
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const firstEntry = entries[0]

        if (firstEntry?.isIntersecting) {
          setPage((currentPage) => currentPage + 1)
        }
      },
      {
        rootMargin: '120px',
      },
    )

    observer.observe(sentinel)

    return () => observer.disconnect()
  }, [hasMore, isLoading])

  return (
    <div className="example-grid">
      <article className="example-card">
        <p className="section-label">Definition</p>
        <h3>What is infinite scrolling?</h3>
        <p>
          Infinite scrolling loads the next page automatically when the user reaches the
          end of the current list, instead of asking them to click a pagination button.
        </p>

        <div className="info-grid">
          <div className="info-card">
            <strong>Mock API</strong>
            <p>
              This lesson simulates a paginated API with a delayed promise so you can
              practice async UI without needing a backend.
            </p>
          </div>
          <div className="info-card">
            <strong>Trigger</strong>
            <p>
              An `IntersectionObserver` watches the sentinel near the bottom and requests
              the next page when it becomes visible.
            </p>
          </div>
        </div>
      </article>

      <article className="example-card">
        <p className="section-label">Interactive Demo</p>
        <h3>Scroll the list to load more items</h3>

        <div className="stat-grid">
          <div className="stat-box">
            <span>Loaded items</span>
            <strong>{items.length}</strong>
          </div>
          <div className="stat-box">
            <span>Current page</span>
            <strong>{page}</strong>
          </div>
          <div className="stat-box">
            <span>Status</span>
            <strong>{isLoading ? 'Loading' : hasMore ? 'Watching' : 'Complete'}</strong>
          </div>
        </div>

        <div className="scroll-feed" aria-live="polite">
          {items.map((item) => (
            <FeedCard key={item.id} item={item} />
          ))}

          {error ? <p className="helper-text">{error}</p> : null}
          {isLoading ? <p className="helper-text">Loading the next mock page...</p> : null}
          {!hasMore && !isLoading ? (
            <p className="helper-text">You reached the end of the mock API results.</p>
          ) : null}

          <div ref={sentinelRef} className="scroll-sentinel" aria-hidden="true" />
        </div>
      </article>
    </div>
  )
}

export default InfiniteScrollExample
