import React from 'react';
import MainLayout from '../components/MainLayout';
import './HR.css';
import { Link } from 'react-router-dom';

const HR = () => {
  return (
    <MainLayout>
      <div className="hr-page">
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
            <h1 className="sector-title">Elevate - HR Management</h1>
            <p className="sector-subtitle">Human Resource Management Solutions</p>
          </div>
        </section>

        <section className="sector-content bg-light">
          <div className="container">
            <div className="about-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '50px', alignItems: 'center' }}>
              <div className="about-visuals reveal-right">
                <img src="/esafe_hr.png" alt="Sector Image" style={{ width: '100%', borderRadius: '12px', boxShadow: '0 20px 40px rgba(0,0,0,0.1)' }} />
              </div>
              <div className="about-content">
                <h2 className="section-title">Build teams that <span className="text-teal">drive</span> performance</h2>
                <p className="section-desc">
                  Elevate - HR Management ensures businesses have the right people, processes, and training in place. It
                  supports recruitment, workforce management, internship programs, and HR policy development —
                  building teams that drive performance.
                </p>
              </div>
            </div>

            <div className="offerings-grid">
              <div className="offering-card">
                <h3 className="offering-title">Recruitment & Contracting</h3>
                <p>End-to-end talent acquisition and contracting services to find the right fit for your unique
                  business culture.</p>
              </div>
              <div className="offering-card">
                <h3 className="offering-title">Corporate Training</h3>
                <p>Comprehensive training programs designed to upskill your existing team and ensure continuous
                  professional development.</p>
              </div>
              <div className="offering-card">
                <h3 className="offering-title">Management Solutions</h3>
                <p>Streamlined HR management frameworks and performance review strategies tailored to growing
                  businesses.</p>
              </div>
              <div className="offering-card">
                <h3 className="offering-title">Internship Programs</h3>
                <p>Structured internship training solutions bridging the gap between talent development and
                  practical business contributions.</p>
              </div>
            </div>

            <div className="text-center" style={{ marginTop: '60px' }}>
              <Link to="/#contact" className="btn btn-primary">Elevate Your Team &rarr;</Link>
            </div>
          </div>
        </section>
      </div>
    </MainLayout>
  );
};

export default HR;
