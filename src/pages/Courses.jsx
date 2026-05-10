import React from 'react';
import { Link } from 'react-router-dom';
import './Courses.css';

const Courses = () => {
  return (
    <main className="courses-page">
      <div className="container">
        <div className="courses-layout">
          {/* Sidebar */}
          <aside className="sidebar">
            <div className="filter-card">
              <h2 className="filter-title">Filters</h2>
              
              <div className="filter-group">
                <h3 className="filter-subtitle">Category</h3>
                <label className="checkbox-label">
                  <input type="checkbox" defaultChecked /> Development
                </label>
                <label className="checkbox-label">
                  <input type="checkbox" /> Design
                </label>
                <label className="checkbox-label">
                  <input type="checkbox" /> Business
                </label>
                <label className="checkbox-label">
                  <input type="checkbox" /> Data Science
                </label>
              </div>

              <div className="filter-group">
                <h3 className="filter-subtitle">Level</h3>
                <label className="radio-label">
                  <input type="radio" name="level" /> Beginner
                </label>
                <label className="radio-label">
                  <input type="radio" name="level" /> Intermediate
                </label>
                <label className="radio-label">
                  <input type="radio" name="level" /> Advanced
                </label>
              </div>

              <div className="filter-group">
                <h3 className="filter-subtitle">Price Range</h3>
                <div className="price-range">
                  <input type="range" min="0" max="200" defaultValue="100" />
                  <div className="price-labels">
                    <span>Free</span>
                    <span>$200+</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="upgrade-card">
              <div className="upgrade-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"></path></svg>
              </div>
              <h3>Upgrade Pro</h3>
              <p>Unlock unlimited certificates and 5,000+ premium courses.</p>
              <button className="btn-premium">Go Premium</button>
            </div>
          </aside>

          {/* Main Content */}
          <section className="main-content">
            <div className="content-header">
              <h1>Explore Courses</h1>
              <div className="view-options">
                <button className="view-btn active" aria-label="Grid view">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect><rect x="14" y="14" width="7" height="7"></rect><rect x="3" y="14" width="7" height="7"></rect></svg>
                </button>
                <button className="view-btn" aria-label="List view">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="8" y1="6" x2="21" y2="6"></line><line x1="8" y1="12" x2="21" y2="12"></line><line x1="8" y1="18" x2="21" y2="18"></line><line x1="3" y1="6" x2="3.01" y2="6"></line><line x1="3" y1="12" x2="3.01" y2="12"></line><line x1="3" y1="18" x2="3.01" y2="18"></line></svg>
                </button>
              </div>
            </div>

            <div className="courses-grid-view">
              {/* Card 1 */}
              <Link to="/course/1" className="course-card-v" style={{textDecoration: 'none'}}>
                <div style={{position: 'relative'}}>
                  <img src="/Feature1.png" alt="Advanced Web Architectures" className="course-img" />
                  <div className="badge-top">Best Seller</div>
                </div>
                <div className="card-body">
                  <div className="card-meta">
                    <span className="meta-cat">Development</span>
                    <span className="meta-lessons">24 Lessons</span>
                  </div>
                  <h3 className="card-title">Advanced Web Architectures</h3>
                  <p className="card-author">By Dr. Sarah Jenkins</p>
                  <div className="card-rating">
                    <svg className="star" width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
                    <span className="card-rating-score">4.9</span>
                    <span className="card-rating-count">(1,240 reviews)</span>
                  </div>
                  <div className="card-footer">
                    <div className="price">$89.99</div>
                    <button className="btn-enroll">Enroll Now</button>
                  </div>
                </div>
              </Link>

              {/* Card 2 */}
              <Link to="/course/2" className="course-card-v" style={{textDecoration: 'none'}}>
                <div style={{position: 'relative'}}>
                  <img src="/Feature3.png" alt="Mastering UX Strategy" className="course-img" />
                  <button className="heart-btn" aria-label="Add to wishlist" onClick={(e) => e.preventDefault()}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>
                  </button>
                </div>
                <div className="card-body">
                  <div className="card-meta">
                    <span className="meta-cat" style={{color: '#10b981', backgroundColor: '#ecfdf5'}}>Design</span>
                    <span className="meta-lessons">18 Lessons</span>
                  </div>
                  <h3 className="card-title">Mastering UX Strategy</h3>
                  <p className="card-author">Marcus Holloway</p>
                  <div className="card-rating">
                    <svg className="star" width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
                    <span className="card-rating-score">4.8</span>
                    <span className="card-rating-count">(856 reviews)</span>
                  </div>
                  <div className="card-footer">
                    <div className="price">$124.50</div>
                    <button className="btn-enroll">Enroll Now</button>
                  </div>
                </div>
              </Link>

              {/* Card 3 */}
              <Link to="/course/3" className="course-card-v" style={{textDecoration: 'none'}}>
                <div style={{position: 'relative'}}>
                  <img src="/Feature2.png" alt="Python for Big Data" className="course-img" />
                </div>
                <div className="card-body">
                  <div className="card-meta">
                    <span className="meta-cat" style={{color: '#f43f5e', backgroundColor: '#fff1f2'}}>Data Science</span>
                    <span className="meta-lessons">32 Lessons</span>
                  </div>
                  <h3 className="card-title">Python for Big Data</h3>
                  <p className="card-author">Elena Rodriguez</p>
                  <div className="card-rating">
                    <svg className="star" width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
                    <span className="card-rating-score">4.7</span>
                    <span className="card-rating-count">(2,105 reviews)</span>
                  </div>
                  <div className="card-footer">
                    <div className="price">$149.00</div>
                    <button className="btn-enroll" onClick={(e) => e.preventDefault()}>Enroll Now</button>
                  </div>
                </div>
              </Link>

              {/* Card 4 */}
              <Link to="/course/4" className="course-card-v" style={{textDecoration: 'none'}}>
                <div style={{position: 'relative'}}>
                  <img src="/Feature1.png" alt="Strategic Marketing 2024" className="course-img" />
                </div>
                <div className="card-body">
                  <div className="card-meta">
                    <span className="meta-cat" style={{color: '#3b82f6', backgroundColor: '#eff6ff'}}>Business</span>
                    <span className="meta-lessons">12 Lessons</span>
                  </div>
                  <h3 className="card-title">Strategic Marketing 2024</h3>
                  <p className="card-author">Prof. Alan Turing</p>
                  <div className="card-rating">
                    <svg className="star" width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
                    <span className="card-rating-score">4.6</span>
                    <span className="card-rating-count">(512 reviews)</span>
                  </div>
                  <div className="card-footer">
                    <div>
                      <span className="price-strike">$59.99</span>
                      <div className="price">$29.99</div>
                    </div>
                    <button className="btn-enroll" onClick={(e) => e.preventDefault()}>Enroll Now</button>
                  </div>
                </div>
              </Link>

              {/* Card 5 */}
              <Link to="/course/5" className="course-card-v" style={{textDecoration: 'none'}}>
                <div style={{position: 'relative'}}>
                  <img src="/Feature2.png" alt="Ethical Hacking Essentials" className="course-img" />
                  <div className="badge-top hot">Hot Deal</div>
                </div>
                <div className="card-body">
                  <div className="card-meta">
                    <span className="meta-cat" style={{color: '#8b5cf6', backgroundColor: '#f5f3ff'}}>Security</span>
                    <span className="meta-lessons">45 Lessons</span>
                  </div>
                  <h3 className="card-title">Ethical Hacking Essentials</h3>
                  <p className="card-author">Kevin Mitnick</p>
                  <div className="card-rating">
                    <svg className="star" width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
                    <span className="card-rating-score">5.0</span>
                    <span className="card-rating-count">(3,892 reviews)</span>
                  </div>
                  <div className="card-footer">
                    <div className="price">$199.99</div>
                    <button className="btn-enroll" onClick={(e) => e.preventDefault()}>Enroll Now</button>
                  </div>
                </div>
              </Link>

              {/* Card 6 */}
              <Link to="/course/6" className="course-card-v" style={{textDecoration: 'none'}}>
                <div style={{position: 'relative'}}>
                  <img src="/Feature3.png" alt="AWS Cloud Architect" className="course-img" />
                </div>
                <div className="card-body">
                  <div className="card-meta">
                    <span className="meta-cat" style={{color: '#6366f1', backgroundColor: '#eef2ff'}}>Cloud</span>
                    <span className="meta-lessons">20 Lessons</span>
                  </div>
                  <h3 className="card-title">AWS Cloud Architect</h3>
                  <p className="card-author">Jeff Bezos</p>
                  <div className="card-rating">
                    <svg className="star" width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
                    <span className="card-rating-score">4.4</span>
                    <span className="card-rating-count">(421 reviews)</span>
                  </div>
                  <div className="card-footer">
                    <div className="price">$74.00</div>
                    <button className="btn-enroll" onClick={(e) => e.preventDefault()}>Enroll Now</button>
                  </div>
                </div>
              </Link>

            </div>

            {/* Pagination */}
            <div className="pagination">
              <button className="page-btn" aria-label="Previous page">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>
              </button>
              <button className="page-btn active">1</button>
              <button className="page-btn">2</button>
              <button className="page-btn">3</button>
              <button className="page-btn" aria-label="Next page">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
              </button>
            </div>
            
          </section>
        </div>
      </div>
    </main>
  );
};

export default Courses;
