import React from 'react';
import { NavLink } from 'react-router-dom';
import { Calendar, LayoutDashboard, Sparkles } from 'lucide-react';

const Navbar = () => {
  return (
    <header className="navbar-wrapper">
      <div className="container">
        <nav className="navbar" role="navigation" aria-label="Main Navigation">
          <NavLink to="/" className="navbar-brand" id="nav-logo" aria-label="AuraEvents Home">
            <Calendar size={24} strokeWidth={2.5} style={{ color: 'hsl(var(--accent-primary))' }} />
            <span>AuraEvents</span>
          </NavLink>
          
          <ul className="navbar-nav">
            <li>
              <NavLink 
                to="/" 
                className={({ isActive }) => `navbar-link ${isActive ? 'active' : ''}`}
                id="nav-link-home"
              >
                <Sparkles size={16} />
                <span>Explore Events</span>
              </NavLink>
            </li>
            <li>
              <NavLink 
                to="/dashboard" 
                className={({ isActive }) => `navbar-link ${isActive ? 'active' : ''}`}
                id="nav-link-dashboard"
              >
                <LayoutDashboard size={16} />
                <span>Organizer Panel</span>
              </NavLink>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
