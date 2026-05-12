import { useState } from 'react'
import { Link } from 'react-router-dom'
import { debugSteps } from '../data/debugSteps'

export default function WalkthroughPage() {
  const [openStep, setOpenStep] = useState(1)
  const [completed, setCompleted] = useState(new Set())

  const toggle = id => setOpenStep(prev => (prev === id ? null : id))
  const markDone = id => setCompleted(prev => {
    const next = new Set(prev)
    next.has(id) ? next.delete(id) : next.add(id)
    return next
  })

  const progress = Math.round((completed.size / debugSteps.length) * 100)

  return (
    <div className="page-shell">
      <span className="eyebrow">Debugging Process · 7 Steps</span>
      <h1 className="page-title">Debug Walkthrough</h1>
      <p className="page-sub">
        Follow these seven steps exactly as you would using the React Developer Tools
        browser extension. Click each step to expand it, read the detail, and mark it
        done when complete. Before starting, open your app in the browser and press
        F12 → <strong style={{ color: 'var(--text)' }}>⚛ Components</strong>.
      </p>

      {/* Progress bar */}
      <div className="progress-wrap">
        <div className="progress-top">
          <span className="progress-label">Progress</span>
          <span className="progress-pct">{completed.size} / {debugSteps.length} steps</span>
        </div>
        <div className="progress-track">
          <div className="progress-fill" style={{ width: `${progress}%` }} />
        </div>
      </div>

      {/* Steps */}
      <div className="steps-list">
        {debugSteps.map(s => {
          const isOpen = openStep === s.id
          const isDone = completed.has(s.id)
          const isBugStep = s.bug && s.fix

          return (
            <div
              key={s.id}
              className={`step-card ${isOpen ? 'step-card--open' : ''} ${isDone ? 'step-card--done' : ''}`}
            >
              {/* Header */}
              <button
                className="step-header"
                onClick={() => toggle(s.id)}
                aria-expanded={isOpen}
              >
                <span className="sh-icon">{isDone ? '✅' : s.icon}</span>
                <div className="sh-text">
                  <span className="sh-num">STEP {s.id} OF {debugSteps.length}</span>
                  <span className="sh-title">{s.title}</span>
                </div>
                <span className="sh-arrow" aria-hidden>{isOpen ? '▾' : '▸'}</span>
              </button>

              {/* Body */}
              {isOpen && (
                <div className="step-body">
                  <p className="step-detail">{s.detail}</p>

                  {isBugStep && (
                    <div className="code-pair" style={{ marginTop: 12 }}>
                      <div className="code-block bad">
                        <span className="code-lbl">❌ Before (Bug)</span>
                        <pre className="code-text">{s.bug}</pre>
                      </div>
                      <div className="code-block good">
                        <span className="code-lbl">✅ After (Fix)</span>
                        <pre className="code-text">{s.fix}</pre>
                      </div>
                    </div>
                  )}

                  <button
                    className={`mark-btn ${isDone ? 'mark-btn--done' : ''}`}
                    onClick={() => markDone(s.id)}
                  >
                    {isDone ? '↩ Mark Incomplete' : '✓ Mark as Done'}
                  </button>
                </div>
              )}
            </div>
          )
        })}
      </div>

      {/* Completion message */}
      {completed.size === debugSteps.length && (
        <div className="complete-banner">
          <span className="cb-icon">🎉</span>
          <div>
            <p className="cb-title">Walkthrough Complete!</p>
            <p className="cb-sub">All 7 steps finished. Head to the Summary page for a full report.</p>
          </div>
          <Link className="btn-link" to="/summary">View Summary →</Link>
        </div>
      )}

      <div style={{ display: 'flex', gap: 12, marginTop: 40 }}>
        <Link className="btn-link" to="/summary">📊 View Summary →</Link>
        <Link className="btn-secondary" to="/fixed">✅ See Fixed Components</Link>
      </div>

      <style>{`
        /* Progress */
        .progress-wrap { margin-bottom: 36px; }
        .progress-top {
          display: flex;
          justify-content: space-between;
          margin-bottom: 8px;
        }
        .progress-label { font-size: 12px; color: var(--muted); font-weight: 600; text-transform: uppercase; letter-spacing: .08em; }
        .progress-pct { font-family: 'JetBrains Mono', monospace; font-size: 12px; color: var(--accent); }
        .progress-track {
          height: 6px;
          background: var(--surface2);
          border-radius: 99px;
          overflow: hidden;
        }
        .progress-fill {
          height: 100%;
          background: linear-gradient(90deg, var(--accent), #00e5ff);
          border-radius: 99px;
          transition: width .4s ease;
        }

        /* Steps */
        .steps-list { display: flex; flex-direction: column; gap: 12px; }

        .step-card {
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: var(--radius);
          overflow: hidden;
          transition: border-color .2s;
        }
        .step-card--open { border-color: var(--accent); }
        .step-card--done { border-color: rgba(79,255,176,.3); background: rgba(79,255,176,.02); }

        .step-header {
          display: flex;
          align-items: center;
          gap: 14px;
          padding: 16px 20px;
          background: none;
          border: none;
          width: 100%;
          cursor: pointer;
          text-align: left;
        }
        .step-header:hover { background: rgba(255,255,255,.02); }

        .sh-icon { font-size: 22px; flex-shrink: 0; }
        .sh-text { flex: 1; display: flex; flex-direction: column; gap: 2px; }
        .sh-num { font-family: 'JetBrains Mono', monospace; font-size: 10px; color: var(--muted); letter-spacing: .1em; }
        .sh-title { font-size: 15px; font-weight: 600; color: var(--text); }
        .sh-arrow { font-size: 14px; color: var(--muted); flex-shrink: 0; }

        .step-body {
          padding: 0 20px 20px 56px;
          display: flex;
          flex-direction: column;
          gap: 12px;
          border-top: 1px solid var(--border);
          padding-top: 16px;
        }
        .step-detail { font-size: 14px; color: var(--text2); line-height: 1.7; }

        .mark-btn {
          background: var(--surface2);
          border: 1px solid var(--border2);
          color: var(--text2);
          font-family: 'Sora', sans-serif;
          font-size: 12px;
          font-weight: 600;
          padding: 7px 16px;
          border-radius: 6px;
          cursor: pointer;
          width: fit-content;
          transition: all .15s;
          margin-top: 4px;
        }
        .mark-btn:hover { border-color: var(--accent); color: var(--accent); }
        .mark-btn--done { border-color: rgba(79,255,176,.3); color: var(--accent); background: var(--accent-dim); }

        /* Complete banner */
        .complete-banner {
          display: flex;
          align-items: center;
          gap: 20px;
          background: rgba(79,255,176,.06);
          border: 1px solid rgba(79,255,176,.3);
          border-radius: var(--radius);
          padding: 20px 24px;
          margin-top: 24px;
          flex-wrap: wrap;
        }
        .cb-icon { font-size: 32px; flex-shrink: 0; }
        .cb-title { font-size: 16px; font-weight: 700; color: var(--accent); margin-bottom: 4px; }
        .cb-sub { font-size: 13px; color: var(--text2); }
      `}</style>
    </div>
  )
}
