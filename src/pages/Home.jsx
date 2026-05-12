import { Link } from 'react-router-dom'
import './Home.css'

const cards = [
  {
    to: '/buggy',
    icon: '🐛',
    color: 'red',
    title: 'Buggy Components',
    desc: 'Interact with four broken components and observe the failures live. Watch state freeze, props disappear, timers stall, and console warnings appear.',
    cta: 'See the bugs →',
  },
  {
    to: '/fixed',
    icon: '✅',
    color: 'green',
    title: 'Fixed Components',
    desc: 'The same four components with every bug resolved. Counters count, timers tick, names render, and the console stays clean.',
    cta: 'See the fixes →',
  },
  {
    to: '/walkthrough',
    icon: '📋',
    color: 'blue',
    title: 'Debug Walkthrough',
    desc: 'A step-by-step guide mirroring exactly what you would do inside React Developer Tools — from opening the extension to verifying every fix.',
    cta: 'Start walkthrough →',
  },
  {
    to: '/summary',
    icon: '📊',
    color: 'yellow',
    title: 'Bug Summary',
    desc: 'A consolidated report of all four bugs: their root cause, the DevTools signal that reveals them, and the one-line fix for each.',
    cta: 'View summary →',
  },
]

export default function Home() {
  return (
    <div className="page-shell">
      {/* Hero */}
      <div className="home-hero">
        <span className="eyebrow">⚛ React Developer Tools · Checkpoint</span>
        <h1 className="page-title">Debug React<br />Like a Pro</h1>
        <p className="page-sub">
          A hands-on debugging checkpoint containing four real-world React bugs.
          Use the React Developer Tools browser extension to inspect component state and props,
          identify what's wrong, and apply targeted fixes — all documented step by step.
        </p>
        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
          <Link className="btn-link" to="/buggy">🐛 View Buggy App</Link>
          <Link className="btn-secondary" to="/walkthrough">📋 Read Walkthrough</Link>
        </div>
      </div>

      {/* Stat row */}
      <div className="home-stats">
        {[
          { n: '4', label: 'Bugs Planted' },
          { n: '4', label: 'Bugs Fixed' },
          { n: '5', label: 'Pages' },
          { n: '7', label: 'Debug Steps' },
        ].map(s => (
          <div key={s.label} className="stat-box">
            <span className="stat-n">{s.n}</span>
            <span className="stat-label">{s.label}</span>
          </div>
        ))}
      </div>

      {/* Bug overview */}
      <div style={{ marginBottom: 48 }}>
        <p className="section-label">Bugs covered</p>
        <div className="bug-overview-grid">
          {[
            { num: '#1', name: 'Dead State Expression', comp: 'BuggyCounter', tag: 'useState' },
            { num: '#2', name: 'Missing Prop',          comp: 'BuggyUserCard', tag: 'props' },
            { num: '#3', name: 'Stale Closure',         comp: 'BuggyTimer',   tag: 'useEffect' },
            { num: '#4', name: 'Missing key Prop',      comp: 'BuggyList',    tag: 'lists' },
          ].map(b => (
            <div key={b.num} className="bug-overview-card">
              <span className="boc-num">{b.num}</span>
              <span className="boc-name">{b.name}</span>
              <span className="boc-comp">{b.comp}</span>
              <span className="boc-tag">{b.tag}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Nav cards */}
      <p className="section-label">Navigate</p>
      <div className="home-card-grid">
        {cards.map(c => (
          <Link key={c.to} to={c.to} className={`home-card home-card--${c.color}`}>
            <span className="hc-icon">{c.icon}</span>
            <h3 className="hc-title">{c.title}</h3>
            <p className="hc-desc">{c.desc}</p>
            <span className="hc-cta">{c.cta}</span>
          </Link>
        ))}
      </div>
    </div>
  )
}
