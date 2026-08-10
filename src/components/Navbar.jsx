import { NavLink } from 'react-router-dom';
import { ThemeToggle } from './ControlToggles.jsx';
import './Navbar.css';

const LINKS = [
  { to: '/', label: 'Dashboard' },
  { to: '/about', label: 'About Us' },
  { to: '/contact', label: 'Contact Us' }
];

export default function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar-inner app-shell">
        <NavLink to="/" className="brand" end>
          <span className="brand-mark" aria-hidden="true">
            <CompassGlyph />
          </span>
          <span className="brand-word">
            Windrose
            <span className="brand-sub">field almanac</span>
          </span>
        </NavLink>

        <div className="navbar-right">
          <nav aria-label="Primary">
            <ul className="nav-links">
              {LINKS.map((link) => (
                <li key={link.to}>
                  <NavLink
                    to={link.to}
                    end={link.to === '/'}
                    className={({ isActive }) => 'nav-link' + (isActive ? ' is-active' : '')}
                  >
                    {link.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}

function CompassGlyph() {
  return (
    <svg viewBox="0 0 40 40" width="26" height="26" fill="none">
      <circle cx="20" cy="20" r="17.5" stroke="currentColor" strokeWidth="1.4" />
      <path d="M20 6 L23 20 L20 34 L17 20 Z" fill="currentColor" opacity="0.9" />
      <circle cx="20" cy="20" r="2" fill="currentColor" />
    </svg>
  );
}
