import React from 'react';
import { Link } from 'react-router-dom';
import DashboardLayout from '../components/DashboardLayout';

const Dashboard = () => {
  return (
    <DashboardLayout>
      <div className="dash-hero">
        <div className="dash-hero-info">
          <span className="hero-badge">Continue Learning</span>
          <h1>Advanced User Experience Design</h1>
          <p>You're halfway through 'Module 4: Prototyping Interactions'. Complete the quiz to unlock your next certificate.</p>
          <button className="btn-resume">
            Resume Lesson
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>
          </button>
        </div>
        <div className="dash-hero-image">
          <img src="/Feature3.png" alt="Tablet design" />
        </div>
      </div>

      <div className="dash-grid">
        {/* Left Column */}
        <div>
          <div className="section-heading">
            <h2>My Enrolled Courses</h2>
            <Link to="/courses" className="view-all">View All</Link>
          </div>
          
          <div className="enrolled-grid">
            {/* Enrolled Card 1 */}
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

            {/* Enrolled Card 2 */}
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
          </div>

          {/* Horizontal Enrolled Card */}
          <div className="horizontal-card">
            <img src="/Feature2.png" alt="Architectural Design Principles" className="horizontal-img" />
            <div className="horizontal-info">
              <h3>Architectural Design Principles</h3>
              <div className="horizontal-meta">8 Lessons • 12% Progress</div>
              <div className="progress-container" style={{marginBottom: 0}}>
                <div className="progress-bar">
                  <div className="progress-fill" style={{width: '12%'}}></div>
                </div>
              </div>
            </div>
            <button className="btn-play" aria-label="Play">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{marginLeft: '2px'}}><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>
            </button>
          </div>
        </div>

        {/* Right Column */}
        <div>
          {/* Weekly Progress */}
          <div className="side-card">
            <h3>Weekly Progress</h3>
            <div className="chart-bars">
              <div className="bar-col">
                <div className="bar" style={{height: '40%'}}></div>
                <span className="bar-label">M</span>
              </div>
              <div className="bar-col">
                <div className="bar" style={{height: '65%'}}></div>
                <span className="bar-label">T</span>
              </div>
              <div className="bar-col">
                <div className="bar" style={{height: '75%'}}></div>
                <span className="bar-label">W</span>
              </div>
              <div className="bar-col">
                <div className="bar active" style={{height: '100%'}}></div>
                <span className="bar-label">T</span>
              </div>
              <div className="bar-col">
                <div className="bar" style={{height: '50%'}}></div>
                <span className="bar-label">F</span>
              </div>
            </div>
            <div className="stats-row">
              <div className="stat-item">
                <span className="stat-label">Study Time</span>
                <span className="stat-value">18.4 hrs</span>
              </div>
              <div className="stat-item" style={{alignItems: 'flex-end'}}>
                <span className="stat-label">Avg Daily</span>
                <span className="stat-value">3.2 hrs</span>
              </div>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="side-card">
            <h3>Recent Activity</h3>
            <div className="activity-list">
              
              <div className="activity-item">
                <div className="activity-icon icon-blue">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                </div>
                <div className="activity-info">
                  <p>Completed <span>Quiz: UX Research</span></p>
                  <span className="activity-time">2 hours ago</span>
                </div>
              </div>

              <div className="activity-item">
                <div className="activity-icon icon-green">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="8" r="7"></circle><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"></polyline></svg>
                </div>
                <div className="activity-info">
                  <p>Earned <span>Interaction Pro badge</span></p>
                  <span className="activity-time">Yesterday, 4:12 PM</span>
                </div>
              </div>

              <div className="activity-item">
                <div className="activity-icon icon-blue" style={{background: '#e0e7ff'}}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>
                </div>
                <div className="activity-info">
                  <p>Instructor replied to your <span>Question</span></p>
                  <span className="activity-time">Oct 24, 2024</span>
                </div>
              </div>

              <div className="activity-item">
                <div className="activity-icon icon-blue">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path></svg>
                </div>
                <div className="activity-info">
                  <p>Started <span>Case Study Analysis</span></p>
                  <span className="activity-time">Oct 23, 2024</span>
                </div>
              </div>

            </div>
            <a href="#" className="show-all">Show All Activity</a>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Dashboard;
