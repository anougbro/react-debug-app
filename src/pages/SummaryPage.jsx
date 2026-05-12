import { Link } from 'react-router-dom'

const bugs = [
  {
    id: 1,
    severity: 'High',
    type: 'State Management',
    component: 'BuggyCounter',
    symptom: 'Clicking "+ Increment" has no effect; the counter permanently shows 0.',
    devtoolsSignal:
      'Select BuggyCounter in the Components panel. Click the button repeatedly. The state object never updates: { count: 0 } is frozen.',
    rootCause:
      'handleIncrement evaluates "count + 1" as a dead expression. The result is discarded immediately because setCount is never invoked.',
    fix: 'const handleIncrement = () => setCount(c => c + 1);',
    concept: 'useState · functional updater',
  },
  {
    id: 2,
    severity: 'Medium',
    type: 'Props',
    component: 'BuggyUserCard',
    symptom: 'The component renders "Hello, undefined!" instead of the user\'s name.',
    devtoolsSignal:
      'Select BuggyUserCard. The props panel shows only { email, role }. The "name" key is absent.',
    rootCause:
      'The parent component renders <BuggyUserCard email="…" role="…" /> but omits the "name" prop, so the component receives undefined for that value.',
    fix: '<FixedUserCard name="Alice" email="alice@corp.dev" role="Admin" />',
    concept: 'Props · component interface',
  },
  {
    id: 3,
    severity: 'High',
    type: 'useEffect / Stale Closure',
    component: 'BuggyTimer',
    symptom:
      'Starting the timer makes the counter flicker between 0 and 1. It never accumulates past 1 second.',
    devtoolsSignal:
      'Select BuggyTimer and start it. Watch state.seconds in the panel — it toggles 0 → 1 → 0 rather than incrementing.',
    rootCause:
      'The useEffect dependency array is empty []. The setInterval callback is created once and captures seconds=0 from the closure. Every tick runs setSeconds(0 + 1) = 1, resetting the value endlessly.',
    fix: 'useEffect(() => {\n  if (!running) return;\n  const id = setInterval(() => setSeconds(s => s + 1), 1000);\n  return () => clearInterval(id);\n}, [running]);',
    concept: 'useEffect · stale closure · functional updater',
  },
  {
    id: 4,
    severity: 'Low',
    type: 'List Reconciliation',
    component: 'BuggyList',
    symptom:
      'No visual bug, but the browser console prints: "Warning: Each child in a list should have a unique key prop."',
    devtoolsSignal:
      'Switch to the Console tab. React\'s reconciler emits a key-prop warning for every unmounted or re-rendered list item, degrading performance and correctness.',
    rootCause:
      'The .map() call renders <li>{item}</li> without a key attribute. React cannot track element identity across re-renders, leading to potentially incorrect DOM mutations.',
    fix: '{items.map((item) => (\n  <li key={item}>{item}</li>\n))}',
    concept: 'List rendering · React reconciliation · keys',
  },
]

const severityColor = {
  High: 'var(--accent2)',
  Medium: 'var(--accent3)',
  Low: 'var(--accent4)',
}
const severityBg = {
  High: 'var(--accent2-dim)',
  Medium: 'var(--accent3-dim)',
  Low: 'rgba(126,184,255,.1)',
}

export default function SummaryPage() {
  return (
    <div className="page-shell">
      <span className="eyebrow">Checkpoint Report · All Issues Documented</span>
      <h1 className="page-title">Bug Summary</h1>
      <p className="page-sub">
        A consolidated report of every bug found, the React DevTools signal that
        exposes it, the root cause, and the exact fix applied. Use this as your
        submission document for the debugging checkpoint.
      </p>

      {/* Stat pills */}
      <div className="pill-row">
        <div className="pill"><span className="dot dot-red" />2 High Severity</div>
        <div className="pill"><span className="dot dot-yellow" />1 Medium Severity</div>
        <div className="pill"><span className="dot dot-blue" />1 Low Severity</div>
        <div className="pill"><span className="dot dot-green" />All Fixed</div>
      </div>

      {/* Bug cards */}
      <div className="sum-list">
        {bugs.map(b => (
          <div key={b.id} className="sum-card">
            {/* Card header */}
            <div className="sum-card-head">
              <div className="sum-head-left">
                <span
                  className="sum-sev"
                  style={{
                    color: severityColor[b.severity],
                    background: severityBg[b.severity],
                    border: `1px solid ${severityColor[b.severity]}44`,
                  }}
                >
                  {b.severity}
                </span>
                <span className="sum-type">{b.type}</span>
              </div>
              <span className="sum-comp">{b.component}</span>
            </div>

            <h3 className="sum-title">Bug #{b.id} — {b.type}</h3>

            <div className="sum-fields">
              <div className="sum-field">
                <span className="sf-lbl">🔴 Symptom</span>
                <p className="sf-val">{b.symptom}</p>
              </div>
              <div className="sum-field">
                <span className="sf-lbl">🔍 DevTools Signal</span>
                <p className="sf-val">{b.devtoolsSignal}</p>
              </div>
              <div className="sum-field">
                <span className="sf-lbl">🧠 Root Cause</span>
                <p className="sf-val">{b.rootCause}</p>
              </div>
              <div className="sum-field">
                <span className="sf-lbl">✅ Fix Applied</span>
                <pre className="sf-code">{b.fix}</pre>
              </div>
              <div className="sum-field">
                <span className="sf-lbl">📚 Concept</span>
                <p className="sf-concept">{b.concept}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Lessons learned */}
      <div style={{ marginTop: 56 }}>
        <p className="section-label">Key takeaways</p>
        <div className="lessons-grid">
          {[
            {
              icon: '🔄',
              title: 'Always call the setter',
              body: 'Computing a new value without passing it to setState is a silent bug. Use functional updaters (prev => prev + 1) for derived state.',
            },
            {
              icon: '📦',
              title: 'Verify all required props',
              body: 'Add PropTypes or TypeScript to catch missing props at development time before they silently render "undefined" in production.',
            },
            {
              icon: '⚡',
              title: 'Functional updaters break stale closures',
              body: 'Whenever your new state depends on the previous value, use a functional updater. This eliminates stale closure bugs in useEffect and event handlers.',
            },
            {
              icon: '🗝️',
              title: 'Keys are mandatory in lists',
              body: 'Always provide a stable, unique key for every element produced by a .map(). Avoid index-as-key when the list can be reordered or filtered.',
            },
          ].map(l => (
            <div key={l.title} className="lesson-card">
              <span className="lc-icon">{l.icon}</span>
              <h4 className="lc-title">{l.title}</h4>
              <p className="lc-body">{l.body}</p>
            </div>
          ))}
        </div>
      </div>

      <div style={{ display: 'flex', gap: 12, marginTop: 40 }}>
        <Link className="btn-link" to="/">🏠 Back to Home</Link>
        <Link className="btn-secondary" to="/walkthrough">📋 Walkthrough</Link>
      </div>

      <style>{`
        .sum-list { display: flex; flex-direction: column; gap: 24px; }

        .sum-card {
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: var(--radius);
          padding: 24px;
        }

        .sum-card-head {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 12px;
          flex-wrap: wrap;
          gap: 8px;
        }
        .sum-head-left { display: flex; align-items: center; gap: 8px; }
        .sum-sev {
          font-family: 'JetBrains Mono', monospace;
          font-size: 10px;
          font-weight: 700;
          letter-spacing: .1em;
          padding: 3px 10px;
          border-radius: 4px;
        }
        .sum-type { font-size: 12px; color: var(--muted); }
        .sum-comp {
          font-family: 'JetBrains Mono', monospace;
          font-size: 12px;
          color: var(--accent4);
          background: rgba(126,184,255,.08);
          border: 1px solid rgba(126,184,255,.2);
          border-radius: 5px;
          padding: 3px 10px;
        }
        .sum-title {
          font-size: 17px;
          font-weight: 700;
          color: var(--text);
          margin-bottom: 18px;
        }
        .sum-fields { display: flex; flex-direction: column; gap: 14px; }
        .sum-field { display: flex; flex-direction: column; gap: 5px; }
        .sf-lbl {
          font-size: 11px;
          font-weight: 700;
          letter-spacing: .08em;
          text-transform: uppercase;
          color: var(--muted);
        }
        .sf-val { font-size: 13px; color: var(--text2); line-height: 1.65; }
        .sf-code {
          font-family: 'JetBrains Mono', monospace;
          font-size: 12px;
          color: #c9d1e0;
          background: var(--code-bg);
          border-left: 3px solid var(--accent);
          border-radius: var(--radius-sm);
          padding: 12px 14px;
          white-space: pre-wrap;
          word-break: break-all;
          line-height: 1.6;
        }
        .sf-concept {
          font-family: 'JetBrains Mono', monospace;
          font-size: 12px;
          color: var(--accent);
        }

        /* Lessons */
        .lessons-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
          gap: 16px;
        }
        .lesson-card {
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: var(--radius);
          padding: 20px;
          display: flex;
          flex-direction: column;
          gap: 8px;
          transition: border-color .2s, transform .2s;
        }
        .lesson-card:hover { border-color: var(--border2); transform: translateY(-2px); }
        .lc-icon { font-size: 24px; }
        .lc-title { font-size: 14px; font-weight: 700; color: var(--text); }
        .lc-body { font-size: 13px; color: var(--text2); line-height: 1.6; }
      `}</style>
    </div>
  )
}
