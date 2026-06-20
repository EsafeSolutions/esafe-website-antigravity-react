import React from 'react';
import MainLayout from '../components/MainLayout';
import './Envision.css';
import { Link } from 'react-router-dom';

const Envision = () => {
  return (
    <MainLayout>
      <div className="envision-page">
        <section className="sector-header">
          <div className="container sector-header-content">
            <div className="sector-icon">
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                strokeLinecap="round" strokeLinejoin="round">
                <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
                <circle cx="12" cy="12" r="3" />
              </svg>
            </div>
            <h1 className="sector-title"><strong className="e-bold">E</strong>nvision - Marketing & Design</h1>
            <p className="sector-subtitle">Creative Identity, Branding, and Digital Marketing</p>
          </div>
        </section>

        <section className="sector-content bg-light">
          <div className="container">
            <div className="about-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '50px', alignItems: 'center' }}>
              <div className="about-visuals reveal-right">
                <img src="/esafe_marketing.png" alt="Sector Image" style={{ width: '100%', borderRadius: '12px', boxShadow: '0 20px 40px rgba(0,0,0,0.1)' }} />
              </div>
              <div className="about-content">
                <h2 className="section-title">Creative powerhouse of <span className="text-teal">ESafe</span></h2>
                <p className="section-desc">
                  <strong className="e-bold">E</strong>nvision - Marketing & Design is the creative powerhouse of ESafe. It builds brands that are
                  recognized, stories that resonate, and campaigns that convert. We focus on UI/UX design, social media strategy, and video production to drive visibility and growth.
                </p>
              </div>
            </div>

            <div className="offerings-grid">
              <div className="offering-card">
                <h3 className="offering-title">Creative Identity & Branding</h3>
                <p>Develop compelling brand identities and holistic strategy building that ensures your business
                  stands out in the market.</p>
              </div>
              <div className="offering-card">
                <h3 className="offering-title">UI/UX Design</h3>
                <p>Create intuitive and beautiful user interfaces that guarantee a smooth user experience and high engagement.</p>
              </div>
              <div className="offering-card">
                <h3 className="offering-title">Video Production</h3>
                <p>High-quality professional video production, including branded animations and engaging
                  explainer videos to tell your story.</p>
              </div>
              <div className="offering-card">
                <h3 className="offering-title">Social Media Strategy</h3>
                <p>Data-driven social campaigns designed to maximize ROI, engagement, and build a lasting relationship with your audience.</p>
              </div>
            </div>

            <div className="text-center" style={{ marginTop: '60px' }}>
              <Link to="/#contact" className="btn btn-primary">Elevate Your Brand &rarr;</Link>
            </div>
          </div>
        </section>
      </div>
    </MainLayout>
  );
};

export default Envision;
