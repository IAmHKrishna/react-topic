function formatTimestamp(timestamp) {
  if (!timestamp) {
    return ''
  }

  return new Date(timestamp).toLocaleString()
}

function StatusBanner({ error, lastAction, lastUpdated }) {
  if (error) {
    return (
      <section className="status-banner is-error" role="alert">
        <strong>Request failed.</strong>
        <span>{error}</span>
      </section>
    )
  }

  if (!lastAction) {
    return null
  }

  return (
    <section className="status-banner is-success" role="status">
      <strong>{lastAction}</strong>
      <span>Last synced at {formatTimestamp(lastUpdated)}.</span>
    </section>
  )
}

export default StatusBanner
