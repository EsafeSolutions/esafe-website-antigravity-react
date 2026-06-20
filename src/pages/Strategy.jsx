import React from 'react';
import MainLayout from '../components/MainLayout';
import './Strategy.css';
import { Link } from 'react-router-dom';

const Strategy = () => {
  return (
    <MainLayout>
      <div className="strategy-page">
        <section className="sector-header">
          <div className="container sector-header-content">
            <div className="sector-icon">
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"
                strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 18h6" />
                <path d="M10 22h4" />
                <path
                  d="M15.09 14c.18-.98.65-1.74 1.41-2.5A4.65 4.65 0 0 0 18 8 6 6 0 0 0 6 8c0 1.55.9 3.06 1.5 3.5.76.76 1.23 1.52 1.41 2.5" />
              </svg>
            </div>
            <h1 className="sector-title">Business Labs - Strategy & Research</h1>
            <p className="sector-subtitle">Business Research & Development Solutions</p>
          </div>
        </section>

        <section className="sector-content bg-light">
          <div className="container">
            <div className="about-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '50px', alignItems: 'center' }}>
              <div className="about-visuals reveal-right">
                <img src="/esafe_strategy.png" alt="Sector Image" style={{ width: '100%', borderRadius: '12px', boxShadow: '0 20px 40px rgba(0,0,0,0.1)' }} />
              </div>
              <div className="about-content">
                <h2 className="section-title">Strategic intelligence <span className="text-teal">engine</span></h2>
                <p className="section-desc">
                  Business Labs - Strategy & Research is ESafe's strategic intelligence engine. It helps businesses understand their market,
                  define their path, and build the operational foundations needed for growth. From SWOT
                  analysis to KPI frameworks, Business Labs - Strategy & Research turns uncertainty into clarity.
                </p>
              </div>
            </div>

            <div className="offerings-grid">
              <div className="offering-card">
                <h3 className="offering-title">Business Blueprint</h3>
                <p>Comprehensive business planning, including actionable SWOT analyses and strategic roadmaps to
                  guide your growth.</p>
              </div>
              <div className="offering-card">
                <h3 className="offering-title">BPMN & KPIs</h3>
                <p>Business Process Model and Notation (BPMN) mapping alongside robust Key Performance
                  Indicators (KPIs) to measure success.</p>
              </div>
              <div className="offering-card">
                <h3 className="offering-title">Market Analysis</h3>
                <p>In-depth competitor and market analysis to identify opportunities, threats, and your unique
                  market positioning.</p>
              </div>
              <div className="offering-card">
                <h3 className="offering-title">Growth Strategy</h3>
                <p>Expert consultation on pricing, distribution strategies, and lead generation approaches to
                  scale effectively.</p>
              </div>
            </div>

            <div className="text-center" style={{ marginTop: '60px' }}>
              <Link to="/#contact" className="btn btn-primary">Discuss Your Strategy &rarr;</Link>
            </div>
          </div>
        </section>
      </div>
    </MainLayout>
  );
};

export default Strategy;
