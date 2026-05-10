import React from 'react';
import { Link } from 'react-router-dom';
import Sidebar from './Sidebar';
import '../pages/Dashboard.css';

const DashboardLayout = ({ children }) => {
  return (
    <div className="dashboard-layout">
      <Sidebar />
      <main className="dash-main">
        {/* Topbar */}
        <header className="dash-topbar">
          <div className="dash-search">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
            <input type="text" placeholder="Search courses, lessons, resources..." />
          </div>
          
          <div className="dash-topbar-right">
            <div className="dash-icons">
              <button className="icon-btn" aria-label="Notifications">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path><path d="M13.73 21a2 2 0 0 1-3.46 0"></path></svg>
              </button>
              <button className="icon-btn" aria-label="Bookmarks">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path></svg>
              </button>
            </div>
            
            <div className="dash-user">
              <div className="dash-user-info">
                <div className="dash-user-name">Alex Johnson</div>
                <div className="dash-user-id">Student ID: #2948</div>
              </div>
              <img src="https://i.pravatar.cc/150?img=11" alt="Alex Johnson" className="user-avatar" />
            </div>
          </div>
        </header>

        {/* Content */}
        <div className="dash-content">
          {children}
        </div>

        {/* Custom Footer for Dashboard */}
        <footer className="dash-footer">
          <div className="dash-footer-grid">
            <div>
              <Link to="/" className="dash-footer-logo">EduSphere</Link>
              <p>Elevating the modern learning experience through expert-led courses and intelligent data tracking.</p>
            </div>
            
            <div className="dash-footer-col">
              <h4>Company</h4>
              <Link to="/about">About Us</Link>
              <Link to="/careers">Careers</Link>
              <Link to="/contact">Contact</Link>
            </div>
            
            <div className="dash-footer-col">
              <h4>Legal</h4>
              <Link to="/privacy">Privacy Policy</Link>
              <Link to="/terms">Terms of Service</Link>
              <Link to="/help">Help Center</Link>
            </div>
            
            <div className="dash-footer-col">
              <h4>Contact</h4>
              <Link to="/support">Contact Support</Link>
              <Link to="/enterprise">Enterprise Sales</Link>
            </div>
          </div>
          
          <div className="dash-footer-bottom">
            &copy; 2024 EduSphere LMS. All rights reserved.
          </div>
        </footer>
      </main>
    </div>
  );
};

export default DashboardLayout;
