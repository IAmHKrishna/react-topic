import { useReducer } from 'react'

const initialState = {
  count: 0,
  step: 1,
  history: ['Ready to dispatch actions'],
}

function reducer(state, action) {
  switch (action.type) {
    case 'increment':
      return {
        ...state,
        count: state.count + state.step,
        history: [`Added ${state.step}`, ...state.history].slice(0, 5),
      }
    case 'decrement':
      return {
        ...state,
        count: state.count - state.step,
        history: [`Subtracted ${state.step}`, ...state.history].slice(0, 5),
      }
    case 'setStep':
      return {
        ...state,
        step: action.payload,
        history: [`Step changed to ${action.payload}`, ...state.history].slice(0, 5),
      }
    case 'reset':
      return {
        ...initialState,
        history: ['Counter reset'],
      }
    default:
      return state
  }
}

function UseReducerExample() {
  const [state, dispatch] = useReducer(reducer, initialState)

  return (
    <div className="example-grid">
      <article className="example-card">
        <p className="section-label">Reducer Demo</p>
        <h3>One state object, many actions</h3>
        <p>Use a reducer when state updates are connected and easier to manage with action types.</p>

        <div className="stat-grid">
          <div className="stat-box">
            <span>Count</span>
            <strong>{state.count}</strong>
          </div>
          <div className="stat-box">
            <span>Step</span>
            <strong>{state.step}</strong>
          </div>
        </div>

        <label className="field">
          <span>Change step</span>
          <input
            type="range"
            min="1"
            max="5"
            value={state.step}
            onChange={(event) =>
              dispatch({ type: 'setStep', payload: Number(event.target.value) })
            }
          />
        </label>

        <div className="button-row">
          <button type="button" className="secondary-button" onClick={() => dispatch({ type: 'decrement' })}>
            - Step
          </button>
          <button type="button" className="primary-button" onClick={() => dispatch({ type: 'increment' })}>
            + Step
          </button>
          <button type="button" className="ghost-button" onClick={() => dispatch({ type: 'reset' })}>
            Reset
          </button>
        </div>
      </article>

      <article className="example-card">
        <p className="section-label">Recent Actions</p>
        <h3>Reducer history</h3>
        <ul className="activity-list">
          {state.history.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </article>
    </div>
  )
}

export default UseReducerExample
