import React from 'react';
import DashboardLayout from '../components/DashboardLayout';

const Schedule = () => {
  return (
    <DashboardLayout>
      <div className="section-heading">
        <h2>Schedule</h2>
      </div>
      <div className="dash-grid" style={{ gridTemplateColumns: '1fr' }}>
        <div className="side-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
            <h3 style={{ margin: 0 }}>Upcoming Classes & Deadlines</h3>
            <div style={{ display: 'flex', gap: '12px' }}>
              <button className="view-btn active">Week</button>
              <button className="view-btn">Month</button>
            </div>
          </div>
          
          <div className="activity-list">
            <div className="activity-item" style={{ alignItems: 'center', padding: '16px', background: '#f8fafc', borderRadius: '8px' }}>
              <div style={{ textAlign: 'center', paddingRight: '24px', borderRight: '2px solid var(--border-color)', minWidth: '80px' }}>
                <div style={{ fontSize: '12px', color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase' }}>OCT</div>
                <div style={{ fontSize: '24px', fontWeight: 700, color: 'var(--text-main)' }}>26</div>
              </div>
              <div className="activity-info" style={{ paddingLeft: '12px', flex: 1 }}>
                <p style={{ fontSize: '16px', fontWeight: 600, marginBottom: '4px' }}>Live Session: Cloud Architectures</p>
                <span className="activity-time">10:00 AM - 11:30 AM • Zoom</span>
              </div>
              <button className="btn-card" style={{ width: 'auto', padding: '8px 24px' }}>Join Link</button>
            </div>

            <div className="activity-item" style={{ alignItems: 'center', padding: '16px', background: '#f8fafc', borderRadius: '8px' }}>
              <div style={{ textAlign: 'center', paddingRight: '24px', borderRight: '2px solid var(--border-color)', minWidth: '80px' }}>
                <div style={{ fontSize: '12px', color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase' }}>OCT</div>
                <div style={{ fontSize: '24px', fontWeight: 700, color: 'var(--text-main)' }}>28</div>
              </div>
              <div className="activity-info" style={{ paddingLeft: '12px', flex: 1 }}>
                <p style={{ fontSize: '16px', fontWeight: 600, marginBottom: '4px' }}>Assignment Due: Interaction Design Prototype</p>
                <span className="activity-time">Due by 11:59 PM</span>
              </div>
              <button className="btn-card" style={{ width: 'auto', padding: '8px 24px', background: '#eff6ff' }}>View Details</button>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Schedule;
