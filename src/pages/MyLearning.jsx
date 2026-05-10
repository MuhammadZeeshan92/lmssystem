import React from 'react';
import DashboardLayout from '../components/DashboardLayout';

const MyLearning = () => {
  return (
    <DashboardLayout>
      <div className="section-heading">
        <h2>My Learning</h2>
      </div>
      <div className="enrolled-grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))' }}>
        <div className="enrolled-card">
          <div className="enrolled-img-wrapper">
            <img src="/Feature1.png" alt="Data Science Fundamentals" />
            <span className="card-badge">85% Done</span>
          </div>
          <h3>Data Science Fundamentals</h3>
          <div className="enrolled-meta">12 Lessons • 4 Hours left</div>
          <div className="progress-container">
            <div className="progress-bar">
              <div className="progress-fill" style={{width: '85%'}}></div>
            </div>
          </div>
          <button className="btn-card">Continue Course</button>
        </div>

        <div className="enrolled-card">
          <div className="enrolled-img-wrapper">
            <img src="/Feature2.png" alt="Modern Leadership Skills" />
            <span className="card-badge completed">Completed</span>
          </div>
          <h3>Modern Leadership Skills</h3>
          <div className="enrolled-meta">20 Lessons • Certificate Issued</div>
          <div className="progress-container">
            <div className="progress-bar">
              <div className="progress-fill completed" style={{width: '100%'}}></div>
            </div>
          </div>
          <button className="btn-card completed">View Certificate</button>
        </div>

        <div className="enrolled-card">
          <div className="enrolled-img-wrapper">
            <img src="/Feature3.png" alt="UX Research Techniques" />
            <span className="card-badge">12% Done</span>
          </div>
          <h3>UX Research Techniques</h3>
          <div className="enrolled-meta">8 Lessons • 8 Hours left</div>
          <div className="progress-container">
            <div className="progress-bar">
              <div className="progress-fill" style={{width: '12%'}}></div>
            </div>
          </div>
          <button className="btn-card">Continue Course</button>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default MyLearning;
