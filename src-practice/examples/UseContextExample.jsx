import { createContext, useContext, useState } from 'react'

const teamThemes = {
  sunrise: {
    accent: 'Warm amber',
    focus: 'Pair programming',
    note: 'A bright theme shared across the whole lesson.',
  },
  forest: {
    accent: 'Soft green',
    focus: 'Deep work',
    note: 'A calmer palette for focused collaboration.',
  },
}

const PracticeContext = createContext(null)

function WorkspaceSummary() {
  const { learnerName, setLearnerName, themeName, setThemeName } = useContext(PracticeContext)

  return (
    <article className="example-card">
      <p className="section-label">Context Provider</p>
      <h3>Share values without prop drilling</h3>
      <p>
        The provider stores the learner name and theme once, then any nested component
        can read or update them with `useContext`.
      </p>

      <div className="control-grid">
        <label className="field">
          <span>Learner name</span>
          <input
            type="text"
            placeholder="enter your name"
            value={learnerName}
            onChange={(event) => setLearnerName(event.target.value)}
          />
        </label>

        <label className="field">
          <span>Workspace theme</span>
          <select value={themeName} onChange={(event) => setThemeName(event.target.value)}>
            {Object.keys(teamThemes).map((theme) => (
              <option key={theme} value={theme}>
                {theme}
              </option>
            ))}
          </select>
        </label>
      </div>
    </article>
  )
}

function GreetingPanel() {
  const { learnerName, activeTheme } = useContext(PracticeContext)

  return (
    <div className="info-card">
      <strong>Greeting panel</strong>
      <p>
        Welcome, {learnerName || 'teammate'}. Everyone reading this card gets the same
        shared theme: {activeTheme.accent}.
      </p>
    </div>
  )
}

function FocusPanel() {
  const { activeTheme } = useContext(PracticeContext)

  return (
    <div className="info-card">
      <strong>Focus panel</strong>
      <p>
        Current session focus: {activeTheme.focus}. This nested component reads context
        directly instead of receiving props from every parent.
      </p>
    </div>
  )
}

function StatusPanel() {
  const { themeName, activeTheme } = useContext(PracticeContext)

  return (
    <div className="info-card">
      <strong>Status panel</strong>
      <p>
        Theme key: {themeName}. Shared note: {activeTheme.note}
      </p>
    </div>
  )
}

function TeamPreview() {
  return (
    <article className="example-card">
      <p className="section-label">Nested Consumers</p>
      <h3>Multiple components can read the same context</h3>
      <div className="info-grid">
        <GreetingPanel />
        <FocusPanel />
        <StatusPanel />
      </div>
    </article>
  )
}

function UseContextExample() {
  const [learnerName, setLearnerName] = useState('React learner')
  const [themeName, setThemeName] = useState('sunrise')

  const contextValue = {
    learnerName,
    setLearnerName,
    themeName,
    setThemeName,
    activeTheme: teamThemes[themeName],
  }

  return (
    <PracticeContext.Provider value={contextValue}>
      <div className="example-grid">
        <WorkspaceSummary />
        <TeamPreview />
      </div>
    </PracticeContext.Provider>
  )
}

export default UseContextExample
