import React from 'react';
import MainLayout from '../components/MainLayout';
import './Technology.css';
import { Link } from 'react-router-dom';

const Technology = () => {
  return (
    <MainLayout>
      <div className="technology-page">
        <section className="sector-header">
          <div className="container sector-header-content">
            <div className="sector-icon">
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"
                strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
                <line x1="2" y1="20" x2="22" y2="20" />
              </svg>
            </div>
            <h1 className="sector-title">Evolve - Technology Solutions</h1>
            <p className="sector-subtitle">Evolve - Technology Solutions</p>
          </div>
        </section>

        <section className="sector-content bg-light">
          <div className="container">
            <div className="about-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '50px', alignItems: 'center' }}>
              <div className="about-visuals reveal-right">
                <img src="/esafe_tech.png" alt="Sector Image" style={{ width: '100%', borderRadius: '12px', boxShadow: '0 20px 40px rgba(0,0,0,0.1)' }} />
              </div>
              <div className="about-content">
                <h2 className="section-title">Cutting-edge <span className="text-teal">technology</span> built for you</h2>
                <p className="section-desc">
                  Evolve - Technology Solutions delivers cutting-edge technology solutions tailored to business needs. Whether it's a
                  custom ERP system, a mobile application, or AI-powered automation, Evolve - Technology Solutions transforms manual
                  processes into smart, scalable digital systems.
                </p>
              </div>
            </div>

            <div className="offerings-grid">
              <div className="offering-card">
                <h3 className="offering-title">ERP & POS Systems</h3>
                <p>End-to-end Enterprise Resource Planning and Point of Sale systems to streamline your
                  operations tailored to your business scale.</p>
              </div>
              <div className="offering-card">
                <h3 className="offering-title">Web & E-Commerce</h3>
                <p>High-performance, responsive websites and robust e-commerce platforms designed to convert
                  visitors into customers.</p>
              </div>
              <div className="offering-card">
                <h3 className="offering-title">Mobile Applications</h3>
                <p>Cross-platform and native mobile app development offering seamless, interactive experiences
                  for your users.</p>
              </div>
              <div className="offering-card">
                <h3 className="offering-title">Automation & AI</h3>
                <p>Forward-thinking automation and AI services including custom CRM, School Management, LMS, and
                  workflow optimization.</p>
              </div>
            </div>

            <div className="text-center" style={{ marginTop: '60px' }}>
              <Link to="/#contact" className="btn btn-primary">Upgrade Your Tech Stack &rarr;</Link>
            </div>
          </div>
        </section>
      </div>
    </MainLayout>
  );
};

export default Technology;
