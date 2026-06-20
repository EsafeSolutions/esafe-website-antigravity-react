import React, { useState } from 'react';
import MainLayout from '../components/MainLayout';
import './Blog.css';

const Blog = () => {
  const [filter, setFilter] = useState('all');

  const handleSubscribe = (e) => {
    e.preventDefault();
    alert('Thank you for subscribing to ESafe Insights!');
    e.target.reset();
  };

  return (
    <MainLayout>
      <main>
        <section className="sector-header">
          <div className="container sector-header-content">
            <div className="sector-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
                <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
              </svg>
            </div>
            <h1 className="sector-title">ESafe Insights</h1>
            <p className="sector-subtitle">Deep dives into cybersecurity, enterprise architectures, marketing methodologies, and tech culture.</p>
          </div>
        </section>

        <section className="blog-featured-section">
          <div className="container">
            { (filter === 'all' || filter === 'technology') && (
              <div className="featured-post-card" id="post-zero-trust">
                <div className="featured-image-wrapper">
                  <svg className="featured-vector-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                    <circle cx="12" cy="16" r="1.5" />
                    <path d="M12 17.5v2" />
                  </svg>
                </div>
                <div className="featured-content">
                  <div className="post-meta-row">
                    <span className="post-category-badge">Technology</span>
                    <span>&bull;</span>
                    <span>6 min read</span>
                  </div>
                  <h2 className="featured-post-title">Securing Cloud Workloads: Zero-Trust Architectures in 2026</h2>
                  <p className="featured-post-excerpt">
                    Explore how modern enterprise security is shifting away from traditional perimeter defences. We break down the core implementation steps of cryptographic service identities, micro-segmentation, and active posture validation for cloud workloads.
                  </p>
                  <div className="post-author-block">
                    <div className="author-avatar">AR</div>
                    <div className="author-info">
                      <span className="author-name">Arshad Rizwan</span>
                      <span className="post-date">June 8, 2026 &middot; Lead Security Engineer</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            <div className="blog-filter-bar">
              <button className={`filter-pill ${filter === 'all' ? 'active' : ''}`} onClick={() => setFilter('all')}>All Articles</button>
              <button className={`filter-pill ${filter === 'technology' ? 'active' : ''}`} onClick={() => setFilter('technology')}>Technology &amp; AI</button>
              <button className={`filter-pill ${filter === 'strategy' ? 'active' : ''}`} onClick={() => setFilter('strategy')}>Business Strategy</button>
              <button className={`filter-pill ${filter === 'marketing' ? 'active' : ''}`} onClick={() => setFilter('marketing')}>Marketing &amp; Design</button>
              <button className={`filter-pill ${filter === 'finance' ? 'active' : ''}`} onClick={() => setFilter('finance')}>Finance &amp; Audit</button>
              <button className={`filter-pill ${filter === 'culture' ? 'active' : ''}`} onClick={() => setFilter('culture')}>Culture &amp; Teams</button>
            </div>

            <div className="blog-grid">
              { (filter === 'all' || filter === 'strategy') && (
                <article className="blog-card" data-category="strategy" id="post-bpmn">
                  <div className="blog-card-image">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                    </svg>
                  </div>
                  <div className="blog-card-content">
                    <div className="post-meta-row">
                      <span className="post-category-badge" style={{ background: 'rgba(33,150,243,0.1)', color: 'var(--blue)' }}>Strategy</span>
                      <span>&bull;</span>
                      <span>4 min read</span>
                    </div>
                    <h3 className="blog-card-title">BPMN Mapping: The Secret to Scaling Operations</h3>
                    <p className="blog-card-desc">How visual workflow mapping helps identify operational bottlenecks, reduces delivery friction, and aligns cross-functional corporate teams.</p>
                    <div className="post-author-block">
                      <div className="author-avatar" style={{ background: 'linear-gradient(135deg, var(--blue) 0%, #00d2fc 100%)' }}>SA</div>
                      <div className="author-info">
                        <span className="author-name">Sarah Alvis</span>
                        <span className="post-date">May 28, 2026 &middot; Operations Director</span>
                      </div>
                    </div>
                  </div>
                </article>
              )}

              { (filter === 'all' || filter === 'technology') && (
                <article className="blog-card" data-category="technology" id="post-chatbots">
                  <div className="blog-card-image">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7A8.38 8.38 0 0 1 4 11.5 8.5 8.5 0 0 1 12 3c1.7 0 3 .5 4.3 1.5L20 4.2v4.8h-4.8l1.6-1.6A6.5 6.5 0 0 0 12 5a6.5 6.5 0 0 0-6.1 8.7L6 14l-.4 1.3 1.3-.4.3-.1A6.5 6.5 0 0 0 18 11.5Z" />
                    </svg>
                  </div>
                  <div className="blog-card-content">
                    <div className="post-meta-row">
                      <span className="post-category-badge">Technology</span>
                      <span>&bull;</span>
                      <span>5 min read</span>
                    </div>
                    <h3 className="blog-card-title">The Next Generation of AI Chatbots in Success</h3>
                    <p className="blog-card-desc">Analyzing how modern large language models are transforming outbound sales pipelines and automating client support syncs with high accuracy.</p>
                    <div className="post-author-block">
                      <div className="author-avatar">NK</div>
                      <div className="author-info">
                        <span className="author-name">Nikhil K.</span>
                        <span className="post-date">May 15, 2026 &middot; AI Engineer</span>
                      </div>
                    </div>
                  </div>
                </article>
              )}

              { (filter === 'all' || filter === 'culture') && (
                <article className="blog-card" data-category="culture" id="post-remote-culture">
                  <div className="blog-card-image">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                      <circle cx="9" cy="7" r="4" />
                      <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                    </svg>
                  </div>
                  <div className="blog-card-content">
                    <div className="post-meta-row">
                      <span className="post-category-badge" style={{ background: 'rgba(156,39,176,0.1)', color: '#9c27b0' }}>Culture</span>
                      <span>&bull;</span>
                      <span>5 min read</span>
                    </div>
                    <h3 className="blog-card-title">Building a Remote-First Engineering Culture</h3>
                    <p className="blog-card-desc">Best practices for maintaining high operational alignment, rapid delivery targets, and personal trust across distributed tech teams in Sri Lanka.</p>
                    <div className="post-author-block">
                      <div className="author-avatar" style={{ background: 'linear-gradient(135deg, #9c27b0 0%, #e040fb 100%)' }}>ZM</div>
                      <div className="author-info">
                        <span className="author-name">Zaid Mohammed</span>
                        <span className="post-date">April 30, 2026 &middot; HR Manager</span>
                      </div>
                    </div>
                  </div>
                </article>
              )}

              { (filter === 'all' || filter === 'marketing') && (
                <article className="blog-card" data-category="marketing" id="post-branding">
                  <div className="blog-card-image">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
                      <circle cx="12" cy="12" r="3" />
                    </svg>
                  </div>
                  <div className="blog-card-content">
                    <div className="post-meta-row">
                      <span className="post-category-badge" style={{ background: 'rgba(233,30,99,0.1)', color: '#e91e63' }}>Marketing</span>
                      <span>&bull;</span>
                      <span>4 min read</span>
                    </div>
                    <h3 className="blog-card-title">Creative Branding: Why Visual Identity Matters</h3>
                    <p className="blog-card-desc">A deep dive into ESafe's layout philosophy and how unified typography, custom SVGs, and responsive designs build long-term corporate trust.</p>
                    <div className="post-author-block">
                      <div className="author-avatar" style={{ background: 'linear-gradient(135deg, #e91e63 0%, #ff4081 100%)' }}>AM</div>
                      <div className="author-info">
                        <span className="author-name">Amra Munas</span>
                        <span className="post-date">April 12, 2026 &middot; Lead UI/UX Designer</span>
                      </div>
                    </div>
                  </div>
                </article>
              )}

              { (filter === 'all' || filter === 'finance') && (
                <article className="blog-card" data-category="finance" id="post-cash-flow">
                  <div className="blog-card-image">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="18" y1="20" x2="18" y2="10" />
                      <line x1="12" y1="20" x2="12" y2="4" />
                      <line x1="6" y1="20" x2="6" y2="14" />
                    </svg>
                  </div>
                  <div className="blog-card-content">
                    <div className="post-meta-row">
                      <span className="post-category-badge" style={{ background: 'rgba(76,175,80,0.1)', color: '#4caf50' }}>Finance</span>
                      <span>&bull;</span>
                      <span>7 min read</span>
                    </div>
                    <h3 className="blog-card-title">Optimizing Corporate Cash Flow: A Tech Guide</h3>
                    <p className="blog-card-desc">Essential accounting audits, corporate taxation insights, and runway management techniques for expanding digital startups.</p>
                    <div className="post-author-block">
                      <div className="author-avatar" style={{ background: 'linear-gradient(135deg, #4caf50 0%, #8bc34a 100%)' }}>RF</div>
                      <div className="author-info">
                        <span className="author-name">Rizwan Farook</span>
                        <span className="post-date">March 25, 2026 &middot; Finance Director</span>
                      </div>
                    </div>
                  </div>
                </article>
              )}
            </div>
          </div>
        </section>

        <section className="blog-newsletter-section">
          <div className="container">
            <div className="newsletter-card">
              <div className="newsletter-content">
                <h2 className="newsletter-title">Subscribe to Insights</h2>
                <p className="newsletter-desc">Get the latest technical deep dives, cybersecurity analysis, and business blueprints delivered straight to your inbox monthly.</p>
                <form className="newsletter-form" onSubmit={handleSubscribe}>
                  <input type="email" className="newsletter-input" placeholder="Enter your business email" required autoComplete="email" />
                  <button type="submit" className="btn-subscribe">Subscribe Now</button>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>
    </MainLayout>
  );
};

export default Blog;
