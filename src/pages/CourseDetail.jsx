import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import './CourseDetail.css';

const CourseDetail = () => {
  const { id } = useParams();
  
  // State for accordion
  const [expandedSection, setExpandedSection] = useState('01');

  const toggleSection = (sectionId) => {
    if (expandedSection === sectionId) {
      setExpandedSection(null);
    } else {
      setExpandedSection(sectionId);
    }
  };

  return (
    <main className="course-detail-page">
      {/* Hero Section */}
      <section className="cd-hero">
        <img src="/Feature1.png" alt="Course Background" className="cd-hero-bg" />
        <div className="cd-hero-overlay"></div>
        <div className="container" style={{position: 'relative', width: '100%', height: '100%', display: 'flex', alignItems: 'center'}}>
          <div className="cd-hero-content">
            <span className="cd-badge">Advanced Architecture</span>
            <h1 className="cd-title">Foundations of Modern Systems Design</h1>
            <p className="cd-subtitle">Master the art of scalable infrastructure and resilient software patterns.</p>
          </div>
        </div>
      </section>

      <div className="container">
        <div className="cd-layout">
          {/* Main Content */}
          <div className="cd-main">
            <div className="cd-card">
              <div className="cd-author-info">
                <div className="cd-author-left">
                  <img src="https://i.pravatar.cc/150?img=11" alt="Dr. Julian Sterling" className="cd-author-avatar" />
                  <div>
                    <h3 className="cd-author-name">Dr. Julian Sterling</h3>
                    <p className="cd-author-role">Senior Cloud Architect & Educator</p>
                  </div>
                </div>
                <div className="cd-author-rating">
                  <svg className="star" width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
                  <span>4.9 (2.3k reviews)</span>
                </div>
              </div>
            </div>

            <div className="cd-card">
              <h2 className="cd-section-title">Course Description</h2>
              <p className="cd-desc-text">This comprehensive course bridges the gap between theoretical computer science and practical industrial application. You will dive deep into the architectural principles that power today's most resilient web applications, from microservices communication to distributed database consistency models.</p>
              <p className="cd-desc-text">Designed for mid-to-senior level developers, we focus on decision-making frameworks that help you choose the right tools for the right problems. By the end of this journey, you will have designed a complete cloud-native system capable of handling millions of concurrent users.</p>
            </div>

            <div className="cd-card" style={{padding: '0', border: 'none', background: 'transparent'}}>
              <h2 className="cd-section-title">Course Curriculum</h2>
              <div className="cd-curriculum">
                
                {/* Section 1 */}
                <div className={`accordion-item ${expandedSection === '01' ? 'expanded' : ''}`}>
                  <div className="accordion-header" onClick={() => toggleSection('01')}>
                    <div className="accordion-title">
                      <span className="accordion-num">01</span> Introduction to Systems Thinking
                    </div>
                    <svg className="accordion-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>
                  </div>
                  {expandedSection === '01' && (
                    <div className="accordion-content">
                      <div className="lesson-item">
                        <div className="lesson-left">
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><polygon points="10 8 16 12 10 16 10 8"></polygon></svg>
                          <span>The Architectural Mindset</span>
                        </div>
                        <span className="lesson-right">12:45</span>
                      </div>
                      <div className="lesson-item">
                        <div className="lesson-left">
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>
                          <span>Case Study: Monoliths to Microservices</span>
                        </div>
                        <span className="lesson-right">PDF</span>
                      </div>
                      <div className="lesson-item">
                        <div className="lesson-left">
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><polygon points="10 8 16 12 10 16 10 8"></polygon></svg>
                          <span>Defining Your Quality Attributes</span>
                        </div>
                        <span className="lesson-right">18:20</span>
                      </div>
                    </div>
                  )}
                </div>

                {/* Section 2 */}
                <div className={`accordion-item ${expandedSection === '02' ? 'expanded' : ''}`}>
                  <div className="accordion-header" onClick={() => toggleSection('02')}>
                    <div className="accordion-title">
                      <span className="accordion-num">02</span> Distributed Communication Patterns
                    </div>
                    <svg className="accordion-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>
                  </div>
                  {expandedSection === '02' && (
                    <div className="accordion-content">
                      <div className="lesson-item">
                        <div className="lesson-left">
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><polygon points="10 8 16 12 10 16 10 8"></polygon></svg>
                          <span>Synchronous vs Asynchronous</span>
                        </div>
                        <span className="lesson-right">15:30</span>
                      </div>
                    </div>
                  )}
                </div>

                {/* Section 3 */}
                <div className={`accordion-item ${expandedSection === '03' ? 'expanded' : ''}`}>
                  <div className="accordion-header" onClick={() => toggleSection('03')}>
                    <div className="accordion-title">
                      <span className="accordion-num">03</span> Data Persistence Strategies
                    </div>
                    <svg className="accordion-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>
                  </div>
                  {expandedSection === '03' && (
                    <div className="accordion-content">
                      <div className="lesson-item">
                        <div className="lesson-left">
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><polygon points="10 8 16 12 10 16 10 8"></polygon></svg>
                          <span>CAP Theorem Explained</span>
                        </div>
                        <span className="lesson-right">22:15</span>
                      </div>
                    </div>
                  )}
                </div>

              </div>
            </div>
          </div>

          {/* Right Sidebar */}
          <aside className="cd-sidebar">
            <div className="cd-pricing-card">
              <div className="cd-price-row">
                <span className="cd-price">$149.99</span>
                <span className="cd-price-old">$299.99</span>
              </div>
              <div className="cd-discount">50% Limited Time Offer</div>
              
              <div className="cd-buttons">
                <button className="cd-btn cd-btn-primary">Enroll Now</button>
                <button className="cd-btn cd-btn-outline">Free Preview</button>
              </div>

              <div className="cd-includes">
                <h4>This course includes:</h4>
                <div className="include-item">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
                  <span>24.5 total hours on-demand</span>
                </div>
                <div className="include-item">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>
                  <span>15 downloadable resources</span>
                </div>
                <div className="include-item">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path></svg>
                  <span>Full lifetime access</span>
                </div>
                <div className="include-item">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect><line x1="8" y1="21" x2="16" y2="21"></line><line x1="12" y1="17" x2="12" y2="21"></line></svg>
                  <span>Access on mobile and TV</span>
                </div>
                <div className="include-item">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>
                  <span>Certificate of completion</span>
                </div>
              </div>

              <div className="cd-divider"></div>

              <div className="cd-share">
                <span>Share this course</span>
                <div className="share-actions">
                  <button className="share-btn" aria-label="Share">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="18" cy="5" r="3"></circle><circle cx="6" cy="12" r="3"></circle><circle cx="18" cy="19" r="3"></circle><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line></svg>
                  </button>
                  <button className="share-btn" aria-label="Add to wishlist">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>
                  </button>
                </div>
              </div>
            </div>

            <div className="cd-enterprise-card">
              <h3>Enterprise Training</h3>
              <p>Upskill your entire engineering team with our business plans.</p>
              <Link to="/enterprise" className="cd-enterprise-link">
                Learn about EduSphere for Business 
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
};

export default CourseDetail;
