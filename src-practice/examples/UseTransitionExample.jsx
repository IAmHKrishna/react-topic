import { useMemo, useState, useTransition } from 'react'

const cities = Array.from({ length: 120 }, (_, index) => ({
  id: index + 1,
  name: `React City ${index + 1}`,
}))

function UseTransitionExample() {
  const [inputValue, setInputValue] = useState('')
  const [searchText, setSearchText] = useState('')
  const [isPending, startTransition] = useTransition()

  const filteredCities = useMemo(() => {
    const query = searchText.trim().toLowerCase()

    return cities.filter((city) => {
      if (!query) {
        return true
      }

      return city.name.toLowerCase().includes(query)
    })
  }, [searchText])

  const handleChange = (event) => {
    const nextValue = event.target.value
    setInputValue(nextValue)

    startTransition(() => {
      setSearchText(nextValue)
    })
  }

  return (
    <div className="example-grid">
      <article className="example-card">
        <p className="section-label">Definition</p>
        <h3>What is useTransition?</h3>
        <p>
          `useTransition` lets us mark some state updates as non-urgent so React can
          keep important updates, like typing, responsive.
        </p>

        <div className="info-grid">
          <div className="info-card">
            <strong>Definition</strong>
            <p>
              It returns `isPending` and `startTransition`. Wrap slower UI updates in
              `startTransition` to give urgent updates higher priority.
            </p>
          </div>
          <div className="info-card">
            <strong>Explanation</strong>
            <p>
              Here the input value updates immediately, but the larger list search update
              is treated as background work.
            </p>
          </div>
        </div>
      </article>

      <article className="example-card">
        <p className="section-label">Interactive Demo</p>
        <h3>Type and watch the list update as a transition</h3>

        <label className="field">
          <span>Search cities</span>
          <input
            type="text"
            placeholder="type a city number"
            value={inputValue}
            onChange={handleChange}
          />
        </label>

        <div className="stat-grid">
          <div className="stat-box">
            <span>Typed value</span>
            <strong>{inputValue || 'Empty'}</strong>
          </div>
          <div className="stat-box">
            <span>Transition state</span>
            <strong>{isPending ? 'Pending' : 'Idle'}</strong>
          </div>
        </div>

        <div className="pill-row">
          {filteredCities.slice(0, 18).map((city) => (
            <span key={city.id} className="pill">
              {city.name}
            </span>
          ))}
        </div>
      </article>
    </div>
  )
}

export default UseTransitionExample
