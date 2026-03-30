import { useDeferredValue, useMemo, useState } from 'react'

const lessons = Array.from({ length: 80 }, (_, index) => ({
  id: index + 1,
  title: `Lesson ${index + 1}`,
  topic: index % 2 === 0 ? 'Hooks' : 'Performance',
}))

function UseDeferredValueExample() {
  const [query, setQuery] = useState('')
  const deferredQuery = useDeferredValue(query)

  const filteredLessons = useMemo(() => {
    const normalizedQuery = deferredQuery.trim().toLowerCase()

    return lessons.filter((lesson) => {
      if (!normalizedQuery) {
        return true
      }

      return (
        lesson.title.toLowerCase().includes(normalizedQuery) ||
        lesson.topic.toLowerCase().includes(normalizedQuery)
      )
    })
  }, [deferredQuery])

  const isStale = query !== deferredQuery

  return (
    <div className="example-grid">
      <article className="example-card">
        <p className="section-label">Definition</p>
        <h3>What is useDeferredValue?</h3>
        <p>
          `useDeferredValue` gives React permission to keep using an older value for a
          moment while a slower part of the UI catches up.
        </p>

        <div className="info-grid">
          <div className="info-card">
            <strong>Definition</strong>
            <p>
              It creates a deferred version of a value. The fast UI can update now, and
              expensive derived UI can update a little later.
            </p>
          </div>
          <div className="info-card">
            <strong>Explanation</strong>
            <p>
              In this example, the text box reflects your typing immediately while the
              filtered results can lag slightly behind.
            </p>
          </div>
        </div>
      </article>

      <article className="example-card">
        <p className="section-label">Interactive Demo</p>
        <h3>Immediate input with deferred search results</h3>

        <label className="field">
          <span>Search lessons</span>
          <input
            type="text"
            placeholder="hooks or performance"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </label>

        <div className="stat-grid">
          <div className="stat-box">
            <span>Current query</span>
            <strong>{query || 'Empty'}</strong>
          </div>
          <div className="stat-box">
            <span>Deferred query</span>
            <strong>{deferredQuery || 'Empty'}</strong>
          </div>
        </div>

        {isStale ? <p className="helper-text">Results are catching up to your typing.</p> : null}

        <div className="pill-row">
          {filteredLessons.slice(0, 18).map((lesson) => (
            <span key={lesson.id} className="pill">
              {lesson.title} - {lesson.topic}
            </span>
          ))}
        </div>
      </article>
    </div>
  )
}

export default UseDeferredValueExample
