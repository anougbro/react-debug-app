import { useState, useEffect } from 'react'

/* ─────────────────────────────────────────────
   FIX 1 — Counter: use functional updater
───────────────────────────────────────────── */
export function FixedCounter({ label }) {
  const [count, setCount] = useState(0)

  // FIX: pass new value to setCount via functional updater
  const handleIncrement = () => setCount(c => c + 1)

  return (
    <div className="demo-box fixed">
      <span className="badge fix-badge">FIXED #1</span>
      <p className="demo-label">{label ?? 'Click Counter'}</p>
      <p className="demo-value">{count}</p>
      <button className="demo-btn" onClick={handleIncrement}>
        + Increment
      </button>
      <p className="fix-note">
        ✓ setCount(c ={'>'} c + 1) — functional updater correctly increments
        state on every click.
      </p>
    </div>
  )
}

/* ─────────────────────────────────────────────
   FIX 2 — UserCard: accept and use "name" prop
───────────────────────────────────────────── */
export function FixedUserCard({ name, email, role }) {
  // FIX: parent now passes name="Alice"
  return (
    <div className="demo-box fixed">
      <span className="badge fix-badge">FIXED #2</span>
      <p className="demo-label">User Profile</p>
      <p className="demo-value" style={{ fontSize: 18 }}>
        Hello, {name}!
      </p>
      <p className="demo-meta">
        {email} &middot; {role}
      </p>
      <p className="fix-note">
        ✓ name="{name}" is now passed from the parent — the component renders
        the correct greeting.
      </p>
    </div>
  )
}

/* ─────────────────────────────────────────────
   FIX 3 — Timer: functional updater + correct deps
───────────────────────────────────────────── */
export function FixedTimer() {
  const [seconds, setSeconds] = useState(0)
  const [running, setRunning] = useState(false)

  useEffect(() => {
    if (!running) return
    // FIX: functional updater avoids stale closure entirely
    const id = setInterval(() => setSeconds(s => s + 1), 1000)
    return () => clearInterval(id)
  }, [running]) // FIX: [running] is the correct dependency list

  const fmt = n => String(n).padStart(2, '0')
  const mins = Math.floor(seconds / 60)
  const secs = seconds % 60

  return (
    <div className="demo-box fixed">
      <span className="badge fix-badge">FIXED #3</span>
      <p className="demo-label">Stopwatch</p>
      <p className="demo-value">
        {fmt(mins)}:{fmt(secs)}
      </p>
      <div style={{ display: 'flex', gap: 8 }}>
        <button
          className={`demo-btn ${running ? 'running' : ''}`}
          onClick={() => setRunning(r => !r)}
        >
          {running ? '⏸ Pause' : '▶ Start'}
        </button>
        <button
          className="demo-btn"
          onClick={() => { setRunning(false); setSeconds(0) }}
        >
          ↺ Reset
        </button>
      </div>
      <p className="fix-note">
        ✓ Functional updater + deps: [running] — the timer accumulates
        correctly with no stale closure.
      </p>
    </div>
  )
}

/* ─────────────────────────────────────────────
   FIX 4 — List: stable unique key on every item
───────────────────────────────────────────── */
export function FixedList({ items }) {
  return (
    <div className="demo-box fixed">
      <span className="badge fix-badge">FIXED #4</span>
      <p className="demo-label">Shopping List</p>
      <ul className="demo-list">
        {items.map(item => (
          // FIX: key={item} gives React a stable identity for each element
          <li key={item}>{item}</li>
        ))}
      </ul>
      <p className="fix-note">
        ✓ key={'{item}'} added — React can now reconcile list updates
        efficiently with zero console warnings.
      </p>
    </div>
  )
}
