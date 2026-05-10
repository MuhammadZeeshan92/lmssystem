import React from 'react';
import DashboardLayout from '../components/DashboardLayout';

const Messages = () => {
  return (
    <DashboardLayout>
      <div className="section-heading">
        <h2>Messages</h2>
      </div>
      <div className="dash-grid" style={{ gridTemplateColumns: '300px 1fr' }}>
        <div className="side-card" style={{ padding: 0, overflow: 'hidden' }}>
          <div style={{ padding: '16px', borderBottom: '1px solid var(--border-color)' }}>
            <h3 style={{ margin: 0 }}>Conversations</h3>
          </div>
          <div style={{ padding: '16px', background: '#eff6ff', borderLeft: '4px solid var(--primary)', cursor: 'pointer' }}>
            <div style={{ fontWeight: 600, fontSize: '14px', marginBottom: '4px' }}>Dr. Julian Sterling</div>
            <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Here is the feedback for your latest...</div>
          </div>
          <div style={{ padding: '16px', borderBottom: '1px solid var(--border-color)', cursor: 'pointer' }}>
            <div style={{ fontWeight: 600, fontSize: '14px', marginBottom: '4px' }}>Support Team</div>
            <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Your ticket has been resolved.</div>
          </div>
        </div>
        
        <div className="side-card" style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: '16px', marginBottom: '16px' }}>
            <h3 style={{ margin: 0 }}>Dr. Julian Sterling</h3>
            <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Instructor - Modern Systems Design</span>
          </div>
          <div style={{ flex: 1, minHeight: '300px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div style={{ alignSelf: 'flex-start', background: '#f1f5f9', padding: '12px 16px', borderRadius: '12px 12px 12px 0', maxWidth: '80%' }}>
              <p style={{ margin: 0, fontSize: '14px' }}>Hi Alex, I reviewed your microservices architecture diagram. It's looking great, but consider how you'll handle service discovery.</p>
              <span style={{ fontSize: '10px', color: 'var(--text-muted)', marginTop: '8px', display: 'block' }}>Yesterday, 2:30 PM</span>
            </div>
            <div style={{ alignSelf: 'flex-end', background: 'var(--primary)', color: 'white', padding: '12px 16px', borderRadius: '12px 12px 0 12px', maxWidth: '80%' }}>
              <p style={{ margin: 0, fontSize: '14px' }}>Thanks Dr. Sterling! I'll look into adding Consul for service discovery. Will update the diagram.</p>
              <span style={{ fontSize: '10px', opacity: 0.8, marginTop: '8px', display: 'block' }}>Today, 9:15 AM</span>
            </div>
          </div>
          <div style={{ display: 'flex', gap: '12px', marginTop: '16px', paddingTop: '16px', borderTop: '1px solid var(--border-color)' }}>
            <input type="text" placeholder="Type a message..." style={{ flex: 1, padding: '10px 16px', borderRadius: '20px', border: '1px solid var(--border-color)', outline: 'none' }} />
            <button className="btn-resume" style={{ borderRadius: '20px' }}>Send</button>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Messages;
