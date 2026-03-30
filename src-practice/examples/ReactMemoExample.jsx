import { memo, useState } from 'react'

const FocusCard = memo(function FocusCard({ title, status }) {
  console.log("child render")
  return (
    <div className="stat-box">
      <span>{title}</span>
      <strong>{status}</strong>
    </div>
  )
})

function ReactMemoExample() {
  const [name, setName] = useState('React learner')
  const [count, setCount] = useState(0)

  return (
    <div className="example-grid">
      <article className="example-card">
        <p className="section-label">React.memo Demo</p>
        <h3>Memoized children skip unnecessary re-renders</h3>
        <p>
          Typing and clicking update the parent component. The child cards have the same
          props, so `React.memo` can keep them stable.
        </p>

        <div className="control-grid">
          <label className="field">
            <span>Your name</span>
            <input value={name} onChange={(event) => setName(event.target.value)} />
          </label>
        </div>

        <div className="button-row">
          <button type="button" className="primary-button" onClick={() => setCount((value) => value + 1)}>
            Increase parent count
          </button>
          <span className="helper-text">Parent count: {count}</span>
        </div>
      </article>

      <article className="example-card">
        <p className="section-label">Stable Child Props</p>
        <h3>{name || 'Anonymous learner'} focus board</h3>

        <div className="stat-grid">
          <FocusCard title="Rendering" status="Stable" />
          <FocusCard title="Props check" status="Active" />
          <FocusCard title="Performance" status="Growing" />
        </div>
      </article>
    </div>
  )
}

export default ReactMemoExample
