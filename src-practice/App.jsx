import { useState } from 'react'
import './practice.css'
import ReactMemoExample from './examples/ReactMemoExample.jsx'
import InfiniteScrollExample from './examples/InfiniteScrollExample.jsx'
import InfiniteScrollExample2 from './examples/InfiniteScrollExample2.jsx'
import UseContextExample from './examples/UseContextExample.jsx'
import UseCallbackExample from './examples/UseCallbackExample.jsx'
import UseDeferredValueExample from './examples/UseDeferredValueExample.jsx'
import UseMemoExample from './examples/UseMemoExample.jsx'
import UseReducerExample from './examples/UseReducerExample.jsx'
import UseTransitionExample from './examples/UseTransitionExample.jsx'

const lessons = [
  {
    id: 'use-reducer',
    number: '01',
    title: 'useReducer',
    subtitle: 'Manage related state with actions and a reducer.',
    description: 'Practice reducer actions like increment, decrement, reset, and step changes.',
    component: UseReducerExample,
  },
  {
    id: 'use-memo',
    number: '02',
    title: 'useMemo',
    subtitle: 'Memoize expensive values from changing inputs.',
    description: 'Filter a data list and calculate totals only when dependencies change.',
    component: UseMemoExample,
  },
  {
    id: 'react-memo',
    number: '03',
    title: 'React.memo',
    subtitle: 'Prevent child re-renders when props stay the same.',
    description: 'Update parent state and compare what stays stable in memoized children.',
    component: ReactMemoExample,
  },
  {
    id: 'use-transition',
    number: '04',
    title: 'useTransition',
    subtitle: 'Mark non-urgent updates as lower priority.',
    description: 'Keep typing responsive while a larger list update happens in the background.',
    component: UseTransitionExample,
  },
  {
    id: 'use-deferred-value',
    number: '05',
    title: 'useDeferredValue',
    subtitle: 'Delay a value used by slower UI work.',
    description: 'Render immediate input first and let slower filtered results catch up after.',
    component: UseDeferredValueExample,
  },
  {
    id: 'use-context',
    number: '06',
    title: 'useContext',
    subtitle: 'Share data with nested components without passing props through every level.',
    description: 'Update one provider and watch multiple nested components read the same shared values.',
    component: UseContextExample,
  },
  {
    id: 'use-callback',
    number: '07',
    title: 'useCallback',
    subtitle: 'Memoize callback functions so child props can stay stable.',
    description: 'Practice how a memoized function works with React.memo and unrelated parent state updates.',
    component: UseCallbackExample,
  },
  {
    id: 'infinite-scroll',
    number: '08',
    title: 'Infinite Scroll',
    subtitle: 'Load the next page automatically as the user reaches the end of a list.',
    description: 'Practice a mock paginated API, loading states, and an intersection observer trigger.',
    component: InfiniteScrollExample,
  },
  {
    id: 'infinite-scroll2',
    number: '09',
    title: 'Infinite Scroll',
    subtitle: 'Load the next page automatically as the user reaches the end of a list.',
    description: 'Practice a mock paginated API, loading states, and an intersection observer trigger.',
    component: InfiniteScrollExample2,
  },
]

function App() {
  const [activeLessonId, setActiveLessonId] = useState(lessons[0].id)

  const activeLesson =
    lessons.find((lesson) => lesson.id === activeLessonId) ?? lessons[0]
  const ActiveLesson = activeLesson.component

  return (
    <main className="practice-shell">
      <section className="practice-hero">
        <div>
          <p className="eyebrow">Practice Source</p>
          <h1>React hooks learning playground</h1>
          <p className="practice-hero__text">
            This page is separate from your Redux app, so you can practice hooks
            freely without changing the main project source.
          </p>
        </div>

        <div className="practice-hero__card">
          <span>Open lesson</span>
          <strong>{activeLesson.title}</strong>
          <p>{activeLesson.subtitle}</p>
        </div>
      </section>

      <section className="practice-layout">
        <aside className="practice-sidebar">
          <p className="eyebrow">Hook List</p>
          <h2>Examples</h2>

          <nav className="practice-nav" aria-label="Practice hook navigation" style={{height:"70vh", overflowY:"scroll"}}>
            {lessons.map((lesson) => (
              <button
                key={lesson.id}
                type="button"
                className={`practice-nav__item ${lesson.id === activeLesson.id ? 'is-active' : ''}`}
                onClick={() => setActiveLessonId(lesson.id)}
              >
                <span className="practice-nav__order">{lesson.number}</span>
                <span className="practice-nav__copy">
                  <strong>{lesson.title}</strong>
                  <small>{lesson.subtitle}</small>
                </span>
              </button>
            ))}
          </nav>
        </aside>

        <section className="practice-panel">
          <header className="practice-panel__header">
            <div>
              <p className="eyebrow">Current Topic</p>
              <h2>{activeLesson.title}</h2>
            </div>
            <p className="practice-panel__description">{activeLesson.description}</p>
          </header>

          <ActiveLesson />
        </section>
      </section>
    </main>
  )
}

export default App
