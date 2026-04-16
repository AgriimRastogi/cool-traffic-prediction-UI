import { NavLink } from 'react-router-dom';
import { Home, BarChart3, Megaphone, Map } from 'lucide-react';
import './Navbar.css';

const navItems = [
  { to: '/', icon: Home, label: 'Home' },
  { to: '/overview', icon: BarChart3, label: 'Overview' },
  { to: '/notices', icon: Megaphone, label: 'Notices' },
  { to: '/route-planner', icon: Map, label: 'Routes' },
];

export default function Navbar() {
  return (
    <nav className="bottom-nav glass-heavy" id="main-navigation">
      {navItems.map(({ to, icon: Icon, label }) => (
        <NavLink
          key={to}
          to={to}
          className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
          id={`nav-${label.toLowerCase()}`}
        >
          <div className="nav-icon-wrapper">
            <Icon size={20} strokeWidth={1.8} />
            <div className="nav-glow" />
          </div>
          <span className="nav-label">{label}</span>
        </NavLink>
      ))}
    </nav>
  );
}
