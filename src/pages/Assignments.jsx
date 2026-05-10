import React from 'react';
import DashboardLayout from '../components/DashboardLayout';

const Assignments = () => {
  return (
    <DashboardLayout>
      <div className="section-heading">
        <h2>Assignments</h2>
      </div>
      <div className="dash-grid" style={{ gridTemplateColumns: '1fr' }}>
        <div className="horizontal-card">
          <div className="activity-icon icon-blue" style={{ width: 48, height: 48 }}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>
          </div>
          <div className="horizontal-info">
            <h3>Final Project: E-Commerce Storefront</h3>
            <div className="horizontal-meta" style={{color: '#ef4444', fontWeight: 600}}>Due Tomorrow • Advanced Web Architectures</div>
          </div>
          <button className="btn-card" style={{ width: 'auto', padding: '8px 24px' }}>Submit</button>
        </div>
        
        <div className="horizontal-card">
          <div className="activity-icon icon-green" style={{ width: 48, height: 48 }}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
          </div>
          <div className="horizontal-info">
            <h3>Quiz: Distributed Databases</h3>
            <div className="horizontal-meta">Submitted 2 days ago • Data Science Fundamentals</div>
          </div>
          <span className="card-badge completed" style={{ position: 'static' }}>Graded: 95/100</span>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Assignments;
