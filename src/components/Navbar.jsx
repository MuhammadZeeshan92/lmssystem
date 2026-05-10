import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
  return (
    <nav className="navbar container">
      <Link to="/" className="nav-brand">EduSphere</Link>
      <div className="nav-links">
        <NavLink to="/" className={({ isActive }) => isActive ? 'active' : ''}>Browse</NavLink>
        <NavLink to="/courses" className={({ isActive }) => isActive ? 'active' : ''}>Courses</NavLink>
        <NavLink to="/resources" className={({ isActive }) => isActive ? 'active' : ''}>Resources</NavLink>
      </div>
      <div className="nav-actions">
        <button className="icon-btn" aria-label="Notifications">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path><path d="M13.73 21a2 2 0 0 1-3.46 0"></path></svg>
        </button>
        <button className="icon-btn" aria-label="Bookmarks">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path></svg>
        </button>
        <Link to="/login" style={{marginLeft: '12px', fontWeight: 600, color: 'var(--text-main)', textDecoration: 'none'}}>Log in</Link>
        <Link to="/signup" style={{marginLeft: '16px', background: 'var(--primary)', color: 'white', padding: '8px 16px', borderRadius: 'var(--radius-sm)', fontWeight: 600, textDecoration: 'none'}}>Sign up</Link>
      </div>
    </nav>
  );
};

export default Navbar;