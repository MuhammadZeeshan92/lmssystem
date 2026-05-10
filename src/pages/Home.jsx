import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

const Home = () => {
  return (
    <main>
      {/* Hero Section */}
      <section className="hero-section">
        <div className="container hero-container">
          <div className="hero-content">
            <h1 className="hero-title">Learn New Skills Online</h1>
            <p className="hero-subtitle">
              Unlock your professional potential with world-class education designed for modern learners. Join over 2 million students today.
            </p>
            
            <div className="search-bar">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{margin: 'auto 8px'}}><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
              <input type="text" placeholder="What do you want to learn?" />
              <button className="btn btn-primary">Search</button>
            </div>
            
            <div className="social-proof">
              <div className="avatar-group">
                <img src="https://i.pravatar.cc/150?img=47" alt="Student 1" />
                <img src="https://i.pravatar.cc/150?img=44" alt="Student 2" />
                <img src="https://i.pravatar.cc/150?img=33" alt="Student 3" />
              </div>
              <span className="social-proof-text">Joined by 12,000+ new students this month</span>
            </div>
          </div>
          
          <div className="hero-image">
            <img src="/Hero.png" alt="Learn Online Hero Illustration" />
          </div>
        </div>
      </section>

      {/* Popular Categories */}
      <section className="section container">
        <div className="section-header">
          <div>
            <h2 className="section-title">Popular Categories</h2>
            <p className="section-subtitle">Explore top subjects to advance your career</p>
          </div>
          <Link to="/categories" className="view-all">View All <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg></Link>
        </div>
        
        <div className="categories-grid">
          <Link to="/category/development" className="category-card">
            <div className="category-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>
            </div>
            <div className="category-name">Development</div>
          </Link>
          <Link to="/category/design" className="category-card">
            <div className="category-icon" style={{color: '#10b981', backgroundColor: '#ecfdf5'}}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 19l7-7 3 3-7 7-3-3z"></path><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"></path><path d="M2 2l7.58 7.58"></path><circle cx="11" cy="11" r="2"></circle></svg>
            </div>
            <div className="category-name">Design</div>
          </Link>
          <Link to="/category/business" className="category-card">
            <div className="category-icon" style={{color: '#3b82f6', backgroundColor: '#eff6ff'}}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline></svg>
            </div>
            <div className="category-name">Business</div>
          </Link>
          <Link to="/category/marketing" className="category-card">
            <div className="category-icon" style={{color: '#8b5cf6', backgroundColor: '#f5f3ff'}}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>
            </div>
            <div className="category-name">Marketing</div>
          </Link>
          <Link to="/category/data-science" className="category-card">
            <div className="category-icon" style={{color: '#f43f5e', backgroundColor: '#fff1f2'}}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path><polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline><line x1="12" y1="22.08" x2="12" y2="12"></line></svg>
            </div>
            <div className="category-name">Data Science</div>
          </Link>
          <Link to="/category/music" className="category-card">
            <div className="category-icon" style={{color: '#6366f1', backgroundColor: '#eef2ff'}}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18V5l12-2v13"></path><circle cx="6" cy="18" r="3"></circle><circle cx="18" cy="16" r="3"></circle></svg>
            </div>
            <div className="category-name">Music</div>
          </Link>
        </div>
      </section>

      {/* Featured Courses */}
      <section className="section container">
        <div className="section-header">
          <div>
            <h2 className="section-title">Featured Courses</h2>
            <p className="section-subtitle">Curated high-impact learning paths</p>
          </div>
        </div>
        
        <div className="courses-grid">
          {/* Card 1 (Large Horizontal) */}
          <div className="course-card horizontal">
            <div className="course-img-wrapper">
              <img src="/Feature1.png" alt="Mastering Full-Stack Architecture" />
              <div className="badge">Bestseller</div>
            </div>
            <div className="course-content">
              <div className="course-rating">
                <svg className="star" width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
                <span>4.9 (2,340 reviews)</span>
              </div>
              <h3 className="course-title">Mastering Full-Stack Architecture</h3>
              <p className="course-desc">From cloud infrastructure to advanced frontend state management. A complete professional guide.</p>
              <div className="course-footer">
                <div className="course-price">$109.99 <span>$149.99</span></div>
                <button className="btn btn-primary">Enroll Now</button>
              </div>
            </div>
          </div>

          {/* Card 2 (Vertical) */}
          <div className="course-card">
            <div className="course-img-wrapper">
              <img src="/Feature2.png" alt="Data Analysis for Managers" />
            </div>
            <div className="course-content">
              <div className="badge light" style={{position: 'static', display: 'inline-block', marginBottom: '12px'}}>Business</div>
              <h3 className="course-title">Data Analysis for Managers</h3>
              <p className="course-desc">Make better decisions using statistical modeling and Python visualization.</p>
              <div className="course-footer">
                <div className="course-price">$89.99</div>
                <button className="cart-btn" aria-label="Add to cart">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path></svg>
                </button>
              </div>
            </div>
          </div>

          {/* Card 3 (Vertical) */}
          <div className="course-card">
            <div className="course-img-wrapper">
              <img src="/Feature3.png" alt="Modern UI/UX Design Systems" />
            </div>
            <div className="course-content">
              <div className="badge light" style={{position: 'static', display: 'inline-block', marginBottom: '12px'}}>Design</div>
              <h3 className="course-title">Modern UI/UX Design Systems</h3>
              <p className="course-desc">Build scalable components and design languages from the ground up.</p>
              <div className="course-footer">
                <div className="course-price">$124.99</div>
                <button className="cart-btn" aria-label="Add to cart">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path></svg>
                </button>
              </div>
            </div>
          </div>

          {/* CTA Block */}
          <div className="instructor-cta">
            <h3>Become an Instructor</h3>
            <p>Share your knowledge with millions of students. We provide the tools to build a professional global classroom.</p>
            <button className="btn btn-white">Apply Now</button>
          </div>
        </div>
      </section>

      {/* Trusted Section */}
      <section className="trusted-section">
        <div className="container">
          <div className="trusted-header">
            <h2>Trusted by Thousands</h2>
            <p>See how EduSphere is transforming careers daily</p>
          </div>
          
          <div className="testimonials-grid">
            <div className="testimonial-card">
              <div className="testimonial-author">
                <img src="https://i.pravatar.cc/150?img=5" alt="Sarah Jenkins" className="author-avatar" />
                <div className="author-info">
                  <h4>Sarah Jenkins</h4>
                  <p>Senior UI Designer at TechFlow</p>
                </div>
              </div>
              <p className="testimonial-quote">"The course quality at EduSphere is unparalleled. I was able to transition from a graphic design role to UI/UX in just 4 months. Highly recommended!"</p>
              <div className="testimonial-rating">
                {[1,2,3,4,5].map(i => (
                  <svg key={i} className="star" width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
                ))}
              </div>
            </div>
            
            <div className="testimonial-card">
              <div className="testimonial-author">
                <img src="https://i.pravatar.cc/150?img=11" alt="Marcus Thorne" className="author-avatar" />
                <div className="author-info">
                  <h4>Marcus Thorne</h4>
                  <p>Software Engineer</p>
                </div>
              </div>
              <p className="testimonial-quote">"I've tried many platforms, but the structure of the Full-Stack courses here is unique. It focuses on architecture rather than just syntax. It changed my workflow."</p>
              <div className="testimonial-rating">
                {[1,2,3,4,5].map(i => (
                  <svg key={i} className="star" width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
                ))}
              </div>
            </div>
            
            <div className="testimonial-card">
              <div className="testimonial-author">
                <img src="https://i.pravatar.cc/150?img=4" alt="Elena Garcia" className="author-avatar" />
                <div className="author-info">
                  <h4>Elena Garcia</h4>
                  <p>Marketing Lead</p>
                </div>
              </div>
              <p className="testimonial-quote">"The Data Analysis course was perfectly paced. I now lead our analytics team and use the templates provided in the course every single day."</p>
              <div className="testimonial-rating">
                {[1,2,3,4,5].map(i => (
                  <svg key={i} className="star" width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
                ))}
              </div>
            </div>
          </div>
          
          <div className="carousel-dots">
            <div className="dot active"></div>
            <div className="dot"></div>
            <div className="dot"></div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Home;