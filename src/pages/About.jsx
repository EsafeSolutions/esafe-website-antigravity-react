import React from 'react';
import MainLayout from '../components/MainLayout';
import './About.css';
import { Link } from 'react-router-dom';

const About = () => {
  return (
    <MainLayout>
      <div className="about-page">
        <section className="sector-header">
          <div className="container sector-header-content">
            <div className="sector-icon">
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"
                strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10"></circle>
                <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"></path>
                <path d="M2 12h20"></path>
              </svg>
            </div>
            <h1 className="sector-title">About ESafe Solutions</h1>
            <p className="sector-subtitle">Building the technology and strategies that power modern businesses.</p>
          </div>
        </section>

        <section className="careers-why bg-light">
          <div className="container">
            <div className="section-header reveal">
              <span className="section-label">WHO WE ARE</span>
              <h2 className="section-title">Driven by <span className="text-teal">Innovation</span></h2>
              <p className="section-header-desc" style={{ maxWidth: '800px' }}>ESafe Solutions is an emerging technology and business transformation company. Our mission is to provide end-to-end, scalable business solutions that bridge the gap between complex operational challenges and simple, effective technology. From digital marketing and software engineering to HR systems and corporate finance strategies, we do it all under one roof.</p>
            </div>
          </div>
        </section>

        <section className="vision-mission-section" style={{ padding: '100px 0', background: 'var(--bg-light)' }}>
          <div className="container">
            <div className="perks-grid">
              <div className="perk-card reveal" style={{ transitionDelay: '0.1s', textAlign: 'center', padding: '50px 30px' }}>
                <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: 'rgba(0, 184, 169, 0.1)', margin: '0 auto 25px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--teal)' }}>
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>
                </div>
                <h2 className="section-title" style={{ fontSize: '2rem', marginBottom: '20px' }}>Our <span className="text-teal">Vision</span></h2>
                <p className="perk-desc" style={{ fontSize: '1.05rem', lineHeight: '1.8' }}>To be the premier global catalyst for business transformation, seamlessly bridging the gap between ambitious ideas and technological reality, creating a future where every enterprise can thrive without limits.</p>
              </div>

              <div className="perk-card reveal" style={{ transitionDelay: '0.2s', textAlign: 'center', padding: '50px 30px' }}>
                <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: 'rgba(0, 184, 169, 0.1)', margin: '0 auto 25px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--teal)' }}>
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
                </div>
                <h2 className="section-title" style={{ fontSize: '2rem', marginBottom: '20px' }}>Our <span className="text-teal">Mission</span></h2>
                <p className="perk-desc" style={{ fontSize: '1.05rem', lineHeight: '1.8' }}>To empower organizations with robust, end-to-end solutions spanning from engineering to marketing. We are committed to fostering growth, safety, and innovation by delivering unmatched expertise under one roof.</p>
              </div>
            </div>
          </div>
        </section>

        <section id="team" className="products-section" style={{ padding: '100px 0', background: 'var(--white)' }}>
          <div className="container">
            <div className="section-header reveal">
              <span className="section-label">OUR PEOPLE</span>
              <h2 className="section-title">Meet <span className="text-teal">Our Team</span></h2>
              <p className="section-header-desc">The brilliant minds turning ambitious ideas into reality.</p>
            </div>

            <div className="perks-grid mt-4">
              <div className="perk-card reveal" style={{ transitionDelay: '0.1s', textAlign: 'center', padding: '40px 20px' }}>
                <div style={{ width: '100px', height: '100px', borderRadius: '50%', background: 'var(--bg-light)', margin: '0 auto 20px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--teal)' }}>
                  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
                </div>
                <h3 className="perk-title" style={{ fontSize: '1.3rem', marginBottom: '5px' }}>M. Arshad</h3>
                <p className="perk-desc" style={{ marginTop: '5px', color: 'var(--teal)', fontWeight: '500' }}>Founder &amp; CEO</p>
              </div>

              <div className="perk-card reveal" style={{ transitionDelay: '0.2s', textAlign: 'center', padding: '40px 20px' }}>
                <div style={{ width: '100px', height: '100px', borderRadius: '50%', background: 'var(--bg-light)', margin: '0 auto 20px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--teal)' }}>
                  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
                </div>
                <h3 className="perk-title" style={{ fontSize: '1.3rem', marginBottom: '5px' }}>Leadership Position</h3>
                <p className="perk-desc" style={{ marginTop: '5px', color: 'var(--teal)', fontWeight: '500' }}>Chief Operating Officer</p>
              </div>

              <div className="perk-card reveal" style={{ transitionDelay: '0.3s', textAlign: 'center', padding: '40px 20px' }}>
                <div style={{ width: '100px', height: '100px', borderRadius: '50%', background: 'var(--bg-light)', margin: '0 auto 20px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--teal)' }}>
                  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
                </div>
                <h3 className="perk-title" style={{ fontSize: '1.3rem', marginBottom: '5px' }}>Leadership Position</h3>
                <p className="perk-desc" style={{ marginTop: '5px', color: 'var(--teal)', fontWeight: '500' }}>Head of Technology</p>
              </div>
            </div>
          </div>
        </section>

        <section className="cta-banner">
          <div className="cta-glow"></div>
          <div className="container cta-content reveal">
            <h2 className="cta-title">Join Our <span className="text-teal">Journey</span></h2>
            <p className="cta-desc">Discover what it takes to build the future of business operations today.</p>
            <div className="cta-buttons">
              <Link to="/careers" className="btn btn-primary">Join Our Team &rarr;</Link>
            </div>
          </div>
        </section>
      </div>
    </MainLayout>
  );
};

export default About;
