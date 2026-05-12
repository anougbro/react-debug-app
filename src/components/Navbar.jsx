import { NavLink } from 'react-router-dom'
import './Navbar.css'

const links = [
  { to: '/',            label: '🏠 Home' },
  { to: '/buggy',       label: '🐛 Buggy' },
  { to: '/fixed',       label: '✅ Fixed' },
  { to: '/walkthrough', label: '📋 Walkthrough' },
  { to: '/summary',     label: '📊 Summary' },
]

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <span className="navbar-logo">
          <span className="logo-icon">⚛</span>
          <span className="logo-text">ReactDebug</span>
        </span>
        <div className="navbar-links">
          {links.map(l => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === '/'}
              className={({ isActive }) =>
                'nav-link' + (isActive ? ' nav-link--active' : '')
              }
            >
              {l.label}
            </NavLink>
          ))}
        </div>
      </div>
    </nav>
  )
}
