import { memo, useCallback, useRef, useState } from 'react'

const TodoList = memo(function TodoList({ todos, onToggle }) {
  const renderCount = useRef(0)
  renderCount.current += 1

  return (
    <article className="example-card">
      <p className="section-label">Stable Callback</p>
      <h3>Memoized child with a reusable function reference</h3>
      <p>
        This child is wrapped with `React.memo`. It only needs to re-render when its
        props change, so a stable callback helps React skip extra renders.
      </p>

      <div className="stat-grid">
        <div className="stat-box">
          <span>Child renders</span>
          <strong>{renderCount.current}</strong>
        </div>
        <div className="stat-box">
          <span>Todo count</span>
          <strong>{todos.length}</strong>
        </div>
      </div>

      <div className="pill-row">
        {todos.map((todo) => (
          <button
            key={todo.id}
            type="button"
            className={todo.done ? 'secondary-button' : 'ghost-button'}
            onClick={() => onToggle(todo.id)}
          >
            {todo.done ? 'Done' : 'Pending'}: {todo.label}
          </button>
        ))}
      </div>
    </article>
  )
})

const initialTodos = [
  { id: 1, label: 'Read the callback dependencies', done: false },
  { id: 2, label: 'Memoize the toggle handler', done: true },
  { id: 3, label: 'Watch the child render count', done: false },
]

function UseCallbackExample() {
  const [name, setName] = useState('React learner')
  const [theme, setTheme] = useState('warm')
  const [todos, setTodos] = useState(initialTodos)

  const handleToggleTodo = useCallback((todoId) => {
    setTodos((currentTodos) =>
      currentTodos.map((todo) =>
        todo.id === todoId ? { ...todo, done: !todo.done } : todo,
      ),
    )
  }, [])

  const completedCount = todos.filter((todo) => todo.done).length

  return (
    <div className="example-grid">
      <article className="example-card">
        <p className="section-label">useCallback Demo</p>
        <h3>Keep function props stable between renders</h3>
        <p>
          `useCallback` memoizes a function. That matters when you pass a callback to a
          memoized child and want unrelated parent state changes to avoid re-rendering it.
        </p>

        <div className="control-grid">
          <label className="field">
            <span>Parent state</span>
            <input value={name} onChange={(event) => setName(event.target.value)} />
          </label>
        </div>

        <div className="button-row">
          <button
            type="button"
            className="primary-button"
            onClick={() => setTheme((currentTheme) => (currentTheme === 'warm' ? 'cool' : 'warm'))}
          >
            Toggle unrelated theme: {theme}
          </button>
          <span className="helper-text">Completed todos: {completedCount}</span>
        </div>

        <ul className="activity-list">
          <li>Typing changes the parent component state.</li>
          <li>Toggling the theme also re-renders the parent.</li>
          <li>The memoized child can stay stable because `handleToggleTodo` keeps the same reference.</li>
        </ul>
      </article>

      <TodoList todos={todos} onToggle={handleToggleTodo} />
    </div>
  )
}

export default UseCallbackExample
