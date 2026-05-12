import { Link } from 'react-router-dom'
import {
  FixedCounter,
  FixedUserCard,
  FixedTimer,
  FixedList,
} from '../components/FixedComponents'
import { ITEMS } from '../data/debugSteps'

const fixes = [
  {
    num: '#1',
    title: 'Dead State Expression',
    component: 'FixedCounter',
    before: 'count + 1; // dead expression',
    after: 'setCount(c => c + 1);',
  },
  {
    num: '#2',
    title: 'Missing Prop',
    component: 'FixedUserCard',
    before: '<BuggyUserCard email="…" role="…" />',
    after: '<FixedUserCard name="Alice" email="…" role="…" />',
  },
  {
    num: '#3',
    title: 'Stale Closure',
    component: 'FixedTimer',
    before: 'setSeconds(seconds + 1)\ndeps: []',
    after: 'setSeconds(s => s + 1)\ndeps: [running]',
  },
  {
    num: '#4',
    title: 'Missing key Prop',
    component: 'FixedList',
    before: '<li>{item}</li>',
    after: '<li key={item}>{item}</li>',
  },
]

export default function FixedPage() {
  return (
    <div className="page-shell">
      <span className="eyebrow">Step 2 of 2 · All Issues Resolved</span>
      <h1 className="page-title">Fixed Components</h1>
      <p className="page-sub">
        Every bug has been diagnosed using React Developer Tools and corrected.
        The components below behave as intended — click the counter, start the
        timer, and confirm there are zero console warnings.
      </p>

      <div className="pill-row">
        <div className="pill"><span className="dot dot-green" />Counter increments correctly</div>
        <div className="pill"><span className="dot dot-green" />Name prop renders properly</div>
        <div className="pill"><span className="dot dot-green" />Stopwatch accumulates</div>
        <div className="pill"><span className="dot dot-green" />Zero console warnings</div>
      </div>

      <p className="section-label">Fixed live demos</p>
      <div className="demo-grid" style={{ marginBottom: 48 }}>
        <FixedCounter label="Click Counter" />
        <FixedUserCard name="Alice" email="alice@corp.dev" role="Admin" />
        <FixedTimer />
        <FixedList items={ITEMS} />
      </div>

      {/* Quick-fix table */}
      <p className="section-label">What changed — quick reference</p>
      <div className="fix-table">
        {fixes.map(f => (
          <div key={f.num} className="fix-row">
            <div className="fix-meta">
              <span className="fx-num">{f.num}</span>
              <div>
                <p className="fx-title">{f.title}</p>
                <p className="fx-comp">{f.component}</p>
              </div>
            </div>
            <div className="code-pair">
              <div className="code-block bad">
                <span className="code-lbl">Before</span>
                <pre className="code-text">{f.before}</pre>
              </div>
              <div className="code-block good">
                <span className="code-lbl">After</span>
                <pre className="code-text">{f.after}</pre>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div style={{ display: 'flex', gap: 12, marginTop: 40 }}>
        <Link className="btn-link" to="/summary">📊 View Full Summary →</Link>
        <Link className="btn-secondary" to="/buggy">🐛 Back to Buggy</Link>
      </div>

      <style>{`
        .fix-table { display: flex; flex-direction: column; gap: 16px; }
        .fix-row {
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: var(--radius);
          padding: 18px 20px;
          display: flex;
          flex-direction: column;
          gap: 14px;
        }
        .fix-meta { display: flex; align-items: center; gap: 12px; }
        .fx-num {
          font-family: 'JetBrains Mono', monospace;
          font-size: 11px;
          font-weight: 700;
          color: var(--accent);
          background: var(--accent-dim);
          border: 1px solid rgba(79,255,176,.25);
          border-radius: 5px;
          padding: 4px 8px;
          flex-shrink: 0;
        }
        .fx-title { font-size: 14px; font-weight: 600; color: var(--text); }
        .fx-comp {
          font-family: 'JetBrains Mono', monospace;
          font-size: 11px;
          color: var(--muted);
          margin-top: 2px;
        }
      `}</style>
    </div>
  )
}
