import React from 'react';
import MainLayout from '../components/MainLayout';
import './Careers.css';
import { Link } from 'react-router-dom';

const Careers = () => {
  return (
    <MainLayout>
      <div className="careers-page">
        <section className="sector-header">
          <div className="container sector-header-content">
            <div className="sector-icon">
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"
                strokeLinecap="round" strokeLinejoin="round">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                <circle cx="9" cy="7" r="4" />
                <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                <path d="M16 3.13a4 4 0 0 1 0 7.75" />
              </svg>
            </div>
            <h1 className="sector-title">Careers at ESafe</h1>
            <p className="sector-subtitle">Build the future of business alongside Sri Lanka's most ambitious team.</p>
          </div>
        </section>

        <section className="about-section bg-light" style={{ padding: '100px 0 0' }}>
          <div className="container about-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '50px', alignItems: 'center' }}>
            <div className="about-content reveal-left">
              <h2 className="section-title">A Culture of <span className="text-teal">Excellence</span></h2>
              <p className="section-desc">At ESafe Solutions, we believe that our greatest asset is our people. We foster an environment of continuous learning, rigorous innovation, and unwavering support.</p>
            </div>
            <div className="about-visuals reveal-right">
              <img src="/esafe_careers.png" alt="ESafe Team Culture" style={{ width: '100%', borderRadius: '12px', boxShadow: '0 20px 40px rgba(0,0,0,0.1)' }} />
            </div>
          </div>
        </section>

        <section className="careers-why bg-light">
          <div className="container">
            <div className="section-header reveal">
              <span className="section-label">WHY ESAFE</span>
              <h2 className="section-title">A Place Where <span className="text-teal">Talent Thrives</span></h2>
              <p className="section-header-desc">We believe that great work comes from a great environment — one built on growth, inclusivity, and real impact.</p>
            </div>

            <div className="perks-grid">
              <div className="perk-card reveal" style={{ transitionDelay: '0.1s' }}>
                <div className="perk-icon">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
                  </svg>
                </div>
                <h3 className="perk-title">Fast-Track Growth</h3>
                <p className="perk-desc">Work across multiple divisions and accelerate your career at a pace that matches your ambition.</p>
              </div>

              <div className="perk-card reveal" style={{ transitionDelay: '0.2s' }}>
                <div className="perk-icon">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10" />
                    <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
                    <path d="M2 12h20" />
                  </svg>
                </div>
                <h3 className="perk-title">Diverse Exposure</h3>
                <p className="perk-desc">Gain hands-on experience across technology, marketing, HR, finance, and strategy — all under one roof.</p>
              </div>

              <div className="perk-card reveal" style={{ transitionDelay: '0.3s' }}>
                <div className="perk-icon">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                    <circle cx="9" cy="7" r="4" />
                    <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                  </svg>
                </div>
                <h3 className="perk-title">Collaborative Culture</h3>
                <p className="perk-desc">Join a team that values every voice. We grow together — celebrating wins and solving challenges as one.</p>
              </div>

              <div className="perk-card reveal" style={{ transitionDelay: '0.4s' }}>
                <div className="perk-icon">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  </svg>
                </div>
                <h3 className="perk-title">Safe & Supportive</h3>
                <p className="perk-desc">We live our name. ESafe is an environment where you can explore, experiment, and grow without fear of failure.</p>
              </div>

              <div className="perk-card reveal" style={{ transitionDelay: '0.5s' }}>
                <div className="perk-icon">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M9 18h6" />
                    <path d="M10 22h4" />
                    <path d="M15.09 14c.18-.98.65-1.74 1.41-2.5A4.65 4.65 0 0 0 18 8 6 6 0 0 0 6 8c0 1.55.9 3.06 1.5 3.5.76.76 1.23 1.52 1.41 2.5" />
                  </svg>
                </div>
                <h3 className="perk-title">Innovation-First</h3>
                <p className="perk-desc">We invest in new ideas, modern tools, and creative thinking to stay ahead of the curve for our clients and team.</p>
              </div>

              <div className="perk-card reveal" style={{ transitionDelay: '0.6s' }}>
                <div className="perk-icon">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="18" y1="20" x2="18" y2="10" />
                    <line x1="12" y1="20" x2="12" y2="4" />
                    <line x1="6" y1="20" x2="6" y2="14" />
                  </svg>
                </div>
                <h3 className="perk-title">Real Impact</h3>
                <p className="perk-desc">Every role at ESafe directly shapes the success of growing Sri Lankan and international businesses.</p>
              </div>
            </div>
          </div>
        </section>

        <section id="open-positions" className="open-positions">
          <div className="container">
            <div className="section-header reveal">
              <span className="section-label">JOIN THE TEAM</span>
              <h2 className="section-title">Open <span className="text-teal">Positions</span></h2>
              <p className="section-header-desc">Candidates applying for a role at ESafe can complete the registration form below.</p>
            </div>

            <div className="candidate-registration-card reveal">
              <div className="candidate-registration-copy">
                <p className="candidate-registration-label">Candidate Registration</p>
                <h3>Complete your application</h3>
                <p>The application form is hosted securely on ESafe’s Frappe platform. Open it in a new tab to enter your details.</p>
              </div>
              <a
                className="home-button home-button-primary candidate-registration-link"
                href="https://esafe.frappe.cloud/candidate-registration"
                target="_blank"
                rel="noopener noreferrer"
              >
                Open Candidate Registration
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M7 17 17 7" />
                  <path d="M7 7h10v10" />
                </svg>
              </a>
            </div>
          </div>
        </section>

        <section className="careers-values">
          <div className="container">
            <div className="section-header reveal">
              <span className="section-label">OUR VALUES</span>
              <h2 className="section-title">What We <span className="text-teal">Stand For</span></h2>
            </div>
            <div className="values-strip-grid">
              <div className="value-strip-item reveal" style={{ transitionDelay: '0.1s' }}>
                <div className="value-strip-icon">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10" />
                    <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
                    <path d="M2 12h20" />
                  </svg>
                </div>
                <span className="value-strip-label">Exploration</span>
              </div>
              <div className="value-strip-item reveal" style={{ transitionDelay: '0.15s' }}>
                <div className="value-strip-icon">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  </svg>
                </div>
                <span className="value-strip-label">Safety</span>
              </div>
              <div className="value-strip-item reveal" style={{ transitionDelay: '0.2s' }}>
                <div className="value-strip-icon">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
                  </svg>
                </div>
                <span className="value-strip-label">Empowerment</span>
              </div>
              <div className="value-strip-item reveal" style={{ transitionDelay: '0.25s' }}>
                <div className="value-strip-icon">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
                  </svg>
                </div>
                <span className="value-strip-label">Reliability</span>
              </div>
              <div className="value-strip-item reveal" style={{ transitionDelay: '0.3s' }}>
                <div className="value-strip-icon">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                    <circle cx="9" cy="7" r="4" />
                    <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                  </svg>
                </div>
                <span className="value-strip-label">Inclusivity</span>
              </div>
              <div className="value-strip-item reveal" style={{ transitionDelay: '0.35s' }}>
                <div className="value-strip-icon">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M9 18h6" />
                    <path d="M10 22h4" />
                    <path d="M15.09 14c.18-.98.65-1.74 1.41-2.5A4.65 4.65 0 0 0 18 8 6 6 0 0 0 6 8c0 1.55.9 3.06 1.5 3.5.76.76 1.23 1.52 1.41 2.5" />
                  </svg>
                </div>
                <span className="value-strip-label">Innovation</span>
              </div>
            </div>
          </div>
        </section>

        <section className="cta-banner">
          <div className="cta-glow"></div>
          <div className="container cta-content reveal">
            <h2 className="cta-title">Don't See the Right <span className="text-teal">Role Yet?</span></h2>
            <p className="cta-desc">We're always on the lookout for exceptional people. Send us your CV and tell us how you'd make an impact at ESafe Solutions.</p>
            <div className="cta-buttons">
              <a href="#open-positions" className="btn btn-primary">View Open Positions &rarr;</a>
              <Link to="/#contact" className="btn btn-white">Get in Touch</Link>
            </div>
          </div>
        </section>
      </div>
    </MainLayout>
  );
};

export default Careers;
