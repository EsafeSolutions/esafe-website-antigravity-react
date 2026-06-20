import React from 'react';
import MainLayout from '../components/MainLayout';
import './Engage.css';
import { Link } from 'react-router-dom';

const Engage = () => {
  return (
    <MainLayout>
      <div className="engage-page">
        <section className="sector-header">
          <div className="container sector-header-content">
            <div className="sector-icon">
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 18v-6a9 9 0 0 1 18 0v6"/>
                <path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/>
              </svg>
            </div>
            <h1 className="sector-title"><strong className="e-bold">E</strong>ngage - Sales & Call Center</h1>
            <p className="sector-subtitle">Connection, Conversion, and Customer Reliability</p>
          </div>
        </section>

        <section className="sector-content bg-light">
          <div className="container">
            <div className="about-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '50px', alignItems: 'center' }}>
              <div className="about-visuals reveal-right">
                <img src="/esafe_clients.png" alt="Engage Sector" style={{ width: '100%', borderRadius: '12px', boxShadow: '0 20px 40px rgba(0,0,0,0.1)' }} />
              </div>
              <div className="about-content">
                <h2 className="section-title">Driving Growth Through <span className="text-teal">Connection</span></h2>
                <p className="section-desc">
                  <strong className="e-bold">E</strong>ngage is our dedicated Sales and Call Center sector. We emphasize human-centric communication, outbound sales excellence, and customer support reliability. We build the bridges that turn prospects into loyal clients.
                </p>
              </div>
            </div>

            <div className="offerings-grid">
              <div className="offering-card">
                <h3 className="offering-title">Outbound Sales Excellence</h3>
                <p>Proactive, targeted outreach campaigns to generate qualified leads and drive revenue growth for your business.</p>
              </div>
              <div className="offering-card">
                <h3 className="offering-title">Customer Support Reliability</h3>
                <p>Empathetic, responsive, and always-on customer support to resolve issues quickly and keep your audience satisfied.</p>
              </div>
              <div className="offering-card">
                <h3 className="offering-title">Human-Centric Communication</h3>
                <p>Building genuine relationships through personalized communication strategies that resonate with your target demographic.</p>
              </div>
              <div className="offering-card">
                <h3 className="offering-title">Conversion Optimization</h3>
                <p>Analyzing customer interactions to continually refine pitches, overcome objections, and improve closing rates.</p>
              </div>
            </div>

            <div className="text-center" style={{ marginTop: '60px' }}>
              <Link to="/#contact" className="btn btn-primary">Start Engaging &rarr;</Link>
            </div>
          </div>
        </section>
      </div>
    </MainLayout>
  );
};

export default Engage;
