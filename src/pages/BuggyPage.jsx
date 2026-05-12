import { Link } from 'react-router-dom'
import {
  BuggyCounter,
  BuggyUserCard,
  BuggyTimer,
  BuggyList,
} from '../components/BuggyComponents'
import { ITEMS } from '../data/debugSteps'

export default function BuggyPage() {
  return (
    <div className="page-shell">
      <span className="eyebrow">Step 1 of 2 · Observe the Failures</span>
      <h1 className="page-title">Buggy Components</h1>
      <p className="page-sub">
        Interact with each component below and observe the failures. Open your browser's
        React Developer Tools (F12 → ⚛ Components tab) and inspect the props and state
        of each component as you click — you'll see exactly where things go wrong.
      </p>

      {/* DevTools hint */}
      <div className="devtools-hint">
        <span className="dth-icon">💡</span>
        <div>
          <p className="dth-title">Open React Developer Tools</p>
          <p className="dth-body">
            Press <kbd>F12</kbd> → click the <strong>⚛ Components</strong> tab.
            Select any component below to inspect its live props &amp; state.
          </p>
        </div>
      </div>

      <p className="section-label">Four broken components — interact to expose the bugs</p>

      <div className="demo-grid" style={{ marginBottom: 40 }}>
        <BuggyCounter label="Click Counter" />
        <BuggyUserCard email="alice@corp.dev" role="Admin" />
        <BuggyTimer />
        <BuggyList items={ITEMS} />
      </div>

      {/* What to look for */}
      <p className="section-label">What to look for in DevTools</p>
      <div className="observe-grid">
        {[
          {
            num: '#1',
            component: 'BuggyCounter',
            instruction: 'Click "+ Increment" then watch the state panel — count never changes from 0.',
          },
          {
            num: '#2',
            component: 'BuggyUserCard',
            instruction: 'Select the component and look at the props panel — "name" is missing entirely.',
          },
          {
            num: '#3',
            component: 'BuggyTimer',
            instruction: 'Start the timer and watch state.seconds — it flickers between 0 and 1, never growing.',
          },
          {
            num: '#4',
            component: 'BuggyList',
            instruction: 'Check the browser Console tab — React warns about missing key props on list items.',
          },
        ].map(o => (
          <div key={o.num} className="observe-card">
            <span className="ob-num">{o.num}</span>
            <div>
              <p className="ob-comp">{o.component}</p>
              <p className="ob-inst">{o.instruction}</p>
            </div>
          </div>
        ))}
      </div>

      <div style={{ display: 'flex', gap: 12, marginTop: 40 }}>
        <Link className="btn-link" to="/fixed">✅ See Fixed Version →</Link>
        <Link className="btn-secondary" to="/walkthrough">📋 Read Walkthrough</Link>
      </div>

      <style>{`
        .devtools-hint {
          display: flex;
          align-items: flex-start;
          gap: 16px;
          background: rgba(126,184,255,.07);
          border: 1px solid rgba(126,184,255,.2);
          border-radius: var(--radius);
          padding: 18px 20px;
          margin-bottom: 36px;
        }
        .dth-icon { font-size: 22px; flex-shrink: 0; margin-top: 2px; }
        .dth-title { font-size: 14px; font-weight: 700; color: var(--accent4); margin-bottom: 4px; }
        .dth-body { font-size: 13px; color: var(--text2); line-height: 1.6; }
        .dth-body kbd {
          background: var(--surface2);
          border: 1px solid var(--border2);
          border-radius: 4px;
          padding: 1px 6px;
          font-family: 'JetBrains Mono', monospace;
          font-size: 11px;
          color: var(--text);
        }
        .dth-body strong { color: var(--text); }

        .observe-grid {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        .observe-card {
          display: flex;
          align-items: flex-start;
          gap: 14px;
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: var(--radius-sm);
          padding: 14px 18px;
        }
        .ob-num {
          font-family: 'JetBrains Mono', monospace;
          font-size: 11px;
          font-weight: 700;
          color: var(--accent2);
          flex-shrink: 0;
          margin-top: 2px;
          min-width: 24px;
        }
        .ob-comp {
          font-family: 'JetBrains Mono', monospace;
          font-size: 12px;
          color: var(--accent4);
          margin-bottom: 3px;
          font-weight: 700;
        }
        .ob-inst { font-size: 13px; color: var(--text2); line-height: 1.5; }
      `}</style>
    </div>
  )
}
