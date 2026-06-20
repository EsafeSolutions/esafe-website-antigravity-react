import React from 'react';
import MainLayout from '../components/MainLayout';
import './Community.css';
import { Link } from 'react-router-dom';

const Community = () => {
  return (
    <MainLayout>
      <main className="community-main">
        <section className="community-hero">
          <div className="hero-bg-grid"></div>
          <div className="community-glow"></div>
          <div className="container hero-container-small">
            <div className="hero-badge">
              <span className="pulse-dot"></span>
              <span className="badge-text">Interactive Community Platform</span>
            </div>
            <h1 className="hero-headline">ESAFE <span className="text-teal">HUB</span></h1>
            <p className="hero-subtext" style={{ color: 'rgba(255, 255, 255, 0.8)' }}>
              Rank our business sectors, chat with project managers, post reviews, and share feedback on your ESafe experiences.
            </p>
          </div>
          
          <div className="db-status-container" id="dbStatusContainer">
            <div className="db-status-badge sandbox" id="dbStatusBadge">
              <span className="status-dot"></span>
              <span className="status-mode" id="statusMode">Sandbox Database</span>
            </div>
            <div className="db-status-tooltip">
              <strong>Need Live Database?</strong><br />
              Configure your Firebase credentials inside <code>firebase-config.js</code> to link Firestore and activate real Google SSO!
            </div>
          </div>
        </section>

        <section className="dashboard-section bg-light">
          <div className="container dashboard-grid">
            
            <div className="dashboard-left">
              
              <div className="glass-card ranking-card">
                <h2 className="card-title"><span className="title-glow"></span>Service Leaderboard</h2>
                <p className="card-subtitle">Real-time satisfaction scoring across our 6 core business divisions.</p>

                <div className="overall-rating-bar">
                  <div className="overall-stat">
                    <span className="stat-big" id="overallAvgScore">0.0</span>
                    <div className="stat-right">
                      <div className="star-rating-read" id="overallStars">
                        <span>&#9734;</span><span>&#9734;</span><span>&#9734;</span><span>&#9734;</span><span>&#9734;</span>
                      </div>
                      <span className="stat-lbl" id="overallCount">Based on 0 ratings</span>
                    </div>
                  </div>
                </div>

                <div className="ranking-chart-list" id="rankingChartList">
                  {/* Dynamic List Items will be generated here */}
                </div>
              </div>

              <div className="glass-card rating-form-card">
                <h2 className="card-title">Leave a Review</h2>
                <p className="card-subtitle">Select a service sector to share your satisfaction rating.</p>
                
                <form id="ratingForm" className="rating-form">
                  <div className="form-group">
                    <label htmlFor="ratingSector">Select Sector</label>
                    <div className="select-wrapper">
                      <select id="ratingSector" required defaultValue="">
                        <option value="" disabled>Choose a Sector...</option>
                        <option value="strategy">Business Labs - Strategy &amp; Research</option>
                        <option value="technology">Evolve - Technology Solutions</option>
                        <option value="envision">Envision - Marketing &amp; Design</option>
                        <option value="hr">Elevate - HR Management</option>
                        <option value="finance">Ensure - Finance Solutions</option>
                        <option value="engage">Engage - Sales &amp; Call Center</option>
                      </select>
                    </div>
                  </div>

                  <div className="form-group">
                    <label>Satisfaction Score</label>
                    <div className="interactive-star-selector" id="interactiveStarSelector">
                      <span className="star-btn cursor-interactive" data-value="1">&#9733;</span>
                      <span className="star-btn cursor-interactive" data-value="2">&#9733;</span>
                      <span className="star-btn cursor-interactive" data-value="3">&#9733;</span>
                      <span className="star-btn cursor-interactive" data-value="4">&#9733;</span>
                      <span className="star-btn cursor-interactive" data-value="5">&#9733;</span>
                    </div>
                    <div className="star-feedback-text" id="starFeedbackText">Click to select score</div>
                  </div>

                  <div className="rating-submit-container">
                    <button type="submit" id="btnSubmitRating" className="btn btn-primary" disabled>
                      Submit Review &rarr;
                    </button>
                    <span className="login-warning" id="ratingLoginWarning">Please sign in to submit a rating</span>
                  </div>
                </form>
              </div>

            </div>

            <div className="dashboard-right">
              
              <div className="glass-card discussion-card">
                <h2 className="card-title"><span className="title-glow"></span>Community Feed</h2>
                <p className="card-subtitle">Chat with our engineers, project leads, and clients about live projects.</p>

                <div className="chat-filters-wrapper">
                  <span className="filter-lbl">Filter by:</span>
                  <div className="chat-filters" id="chatFilters">
                    <button className="filter-btn active cursor-interactive" data-filter="all">All Channels</button>
                    <button className="filter-btn cursor-interactive" data-filter="general">General</button>
                    <button className="filter-btn cursor-interactive" data-filter="strategy">Strategy</button>
                    <button className="filter-btn cursor-interactive" data-filter="technology">Technology</button>
                    <button className="filter-btn cursor-interactive" data-filter="envision">Marketing</button>
                    <button className="filter-btn cursor-interactive" data-filter="hr">HR</button>
                    <button className="filter-btn cursor-interactive" data-filter="finance">Finance</button>
                    <button className="filter-btn cursor-interactive" data-filter="engage">Sales</button>
                  </div>
                </div>

                <div className="post-chat-container">
                  <div className="signed-out-post-panel" id="signedOutPostPanel">
                    <p>You must be signed in with a Gmail account to join the discussion feed.</p>
                    <button id="btnPostSignIn" className="btn btn-outline btn-inline">
                      <svg className="google-icon" viewBox="0 0 24 24" width="16" height="16" style={{ marginRight: '8px' }}>
                        <path fill="currentColor" d="M12.24 10.285V14.4h6.887c-.648 2.41-2.519 4.114-5.136 4.114A5.79 5.79 0 0 1 8.2 12.725a5.79 5.79 0 0 1 5.79-5.79 5.735 5.735 0 0 1 3.93 1.547l3.1-3.1A9.94 9.94 0 0 0 13.99 2.2a9.98 9.98 0 0 0-9.98 9.98 9.98 9.98 0 0 0 9.98 9.98c5.232 0 9.619-3.766 9.619-9.98a8.87 8.87 0 0 0-.13-1.895H12.24z"/>
                      </svg>
                      Connect Google Account
                    </button>
                  </div>

                  <form id="chatForm" className="chat-form" style={{ display: 'none' }}>
                    <div className="form-row-chat">
                      <div className="select-wrapper chat-category-select">
                        <select id="chatCategory" required defaultValue="general">
                          <option value="general">Select Channel...</option>
                          <option value="general">General Chat</option>
                          <option value="strategy">Business Labs - Strategy &amp; Research</option>
                          <option value="technology">Evolve - Technology Solutions</option>
                          <option value="envision">Envision - Marketing &amp; Design</option>
                          <option value="hr">Elevate - HR Management</option>
                          <option value="finance">Ensure - Finance Solutions</option>
                          <option value="engage">Engage - Sales &amp; Call Center</option>
                        </select>
                      </div>
                    </div>
                    <div className="chat-input-wrapper">
                      <textarea id="chatInput" placeholder="Join the company conversation... Write your comment here..." rows="3" required></textarea>
                      <button type="submit" className="btn btn-teal-circle cursor-interactive" id="btnSendChat" aria-label="Send message">
                        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
                      </button>
                    </div>
                  </form>
                </div>

                <div className="chat-threads-feed" id="chatThreadsFeed">
                  <div className="feed-loader">
                    <span className="loader-spinner"></span>
                    <p>Loading community discussion feed...</p>
                  </div>
                </div>

              </div>

            </div>

          </div>
        </section>
      </main>
    </MainLayout>
  );
};

export default Community;
