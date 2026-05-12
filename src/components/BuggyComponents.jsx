import { useState, useEffect } from 'react'

/* ─────────────────────────────────────────────
   BUG 1 — Counter: dead expression, state never updates
───────────────────────────────────────────── */
export function BuggyCounter({ label }) {
  const [count, setCount] = useState(0)

  // BUG: computes count+1 but never passes it to setCount
  const handleIncrement = () => {
    count + 1 // ← dead expression; UI never changes
  }

  return (
    <div className="demo-box bug">
      <span className="badge bug-badge">BUG #1</span>
      <p className="demo-label">{label ?? 'Click Counter'}</p>
      <p className="demo-value">{count}</p>
      <button className="demo-btn" onClick={handleIncrement}>
        + Increment
      </button>
      <p className="bug-note">
        ⚠ count + 1 is a dead expression — setCount is never called, so the
        value stays 0 forever.
      </p>
    </div>
  )
}

/* ─────────────────────────────────────────────
   BUG 2 — UserCard: "name" prop is never passed from parent
───────────────────────────────────────────── */
export function BuggyUserCard({ email, role }) {
  // BUG: "name" is destructured but the parent never supplies it
  return (
    <div className="demo-box bug">
      <span className="badge bug-badge">BUG #2</span>
      <p className="demo-label">User Profile</p>
      {/* name → undefined */}
      <p className="demo-value" style={{ fontSize: 18 }}>
        Hello, undefined!
      </p>
      <p className="demo-meta">
        {email} &middot; {role}
      </p>
      <p className="bug-note">
        ⚠ The parent omits the "name" prop, so the component receives
        undefined and renders it literally.
      </p>
    </div>
  )
}

/* ─────────────────────────────────────────────
   BUG 3 — Timer: stale closure in useEffect
───────────────────────────────────────────── */
export function BuggyTimer() {
  const [seconds, setSeconds] = useState(0)
  const [running, setRunning] = useState(false)

  useEffect(() => {
    if (!running) return
    // BUG: empty dep array captures seconds=0 at mount time forever
    const id = setInterval(() => {
      setSeconds(seconds + 1) // always 0 + 1 = 1
    }, 1000)
    return () => clearInterval(id)
  }, []) // ← missing [running, seconds]

  return (
    <div className="demo-box bug">
      <span className="badge bug-badge">BUG #3</span>
      <p className="demo-label">Stopwatch</p>
      <p className="demo-value">{String(seconds).padStart(2, '0')}s</p>
      <button
        className={`demo-btn ${running ? 'running' : ''}`}
        onClick={() => setRunning(r => !r)}
      >
        {running ? '⏸ Pause' : '▶ Start'}
      </button>
      <p className="bug-note">
        ⚠ Stale closure: the interval always sees seconds=0, so it
        perpetually sets state to 1.
      </p>
    </div>
  )
}

/* ─────────────────────────────────────────────
   BUG 4 — List: no key prop on list items
───────────────────────────────────────────── */
export function BuggyList({ items }) {
  return (
    <div className="demo-box bug">
      <span className="badge bug-badge">BUG #4</span>
      <p className="demo-label">Shopping List</p>
      <ul className="demo-list">
        {items.map(item => (
          // BUG: no key prop → React warns and reconciles incorrectly
          <li>{item}</li>
        ))}
      </ul>
      <p className="bug-note">
        ⚠ Missing key prop — React prints a console warning and cannot
        efficiently reconcile list re-renders.
      </p>
    </div>
  )
}
