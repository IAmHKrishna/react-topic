import { useMemo, useState } from 'react'

const items = Array.from({ length: 18 }, (_, index) => ({
  id: index + 1,
  name: `Hook Kit ${index + 1}`,
  type: index % 2 === 0 ? 'Hooks' : 'Performance',
  price: 20 + (index % 6) * 8,
}))

function UseMemoExample() {
  const [search, setSearch] = useState('')
  const [maxPrice, setMaxPrice] = useState(50)
  const [theme, setTheme] = useState('warm')

  const filteredItems = useMemo(() => {
    const query = search.trim().toLowerCase()

    return items.filter((item) => {
      const matchesQuery =
        query.length === 0 ||
        item.name.toLowerCase().includes(query) ||
        item.type.toLowerCase().includes(query)

      return matchesQuery && item.price <= maxPrice
    })
  }, [maxPrice, search])

  const total = useMemo(
    () => filteredItems.reduce((sum, item) => sum + item.price, 0),
    [filteredItems],
  )

  return (
    <div className="example-grid">
      <article className="example-card">
        <p className="section-label">Memo Demo</p>
        <h3>Filter only when dependencies change</h3>
        <p>
          Toggling the theme changes component state, but the filtered list is memoized
          and recalculates only when search or price changes.
        </p>

        <div className="control-grid">
          <label className="field">
            <span>Search</span>
            <input
              type="text"
              placeholder="hooks or performance"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </label>

          <label className="field">
            <span>Max price: ${maxPrice}</span>
            <input
              type="range"
              min="20"
              max="60"
              step="5"
              value={maxPrice}
              onChange={(event) => setMaxPrice(Number(event.target.value))}
            />
          </label>
        </div>

        <button
          type="button"
          className="ghost-button"
          onClick={() => setTheme((current) => (current === 'warm' ? 'cool' : 'warm'))}
        >
          Toggle unrelated state: {theme}
        </button>
      </article>

      <article className="example-card">
        <p className="section-label">Memo Result</p>
        <h3>
          {filteredItems.length} items, total ${total}
        </h3>

        <div className="pill-row">
          {filteredItems.map((item) => (
            <span key={item.id} className="pill">
              {item.name} - ${item.price}
            </span>
          ))}
        </div>
      </article>
    </div>
  )
}

export default UseMemoExample
