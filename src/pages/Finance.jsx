import React from 'react';
import MainLayout from '../components/MainLayout';
import './Finance.css';
import { Link } from 'react-router-dom';

const Finance = () => {
  return (
    <MainLayout>
      <div className="finance-page">
        <section className="sector-header">
          <div className="container sector-header-content">
            <div className="sector-icon">
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"
                strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="20" x2="18" y2="10" />
                <line x1="12" y1="20" x2="12" y2="4" />
                <line x1="6" y1="20" x2="6" y2="14" />
              </svg>
            </div>
            <h1 className="sector-title"><strong className="e-bold">E</strong>nsure - Finance Solutions</h1>
            <p className="sector-subtitle">Financial clarity and compliance</p>
          </div>
        </section>

        <section className="sector-content bg-light">
          <div className="container">
            <div className="about-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '50px', alignItems: 'center' }}>
              <div className="about-visuals reveal-right">
                <img src="/esafe_finance.png" alt="Sector Image" style={{ width: '100%', borderRadius: '12px', boxShadow: '0 20px 40px rgba(0,0,0,0.1)' }} />
              </div>
              <div className="about-content">
                <h2 className="section-title">Financial clarity and <span className="text-teal">compliance</span></h2>
                <p className="section-desc">
                  Ensure - Finance Solutions provides financial clarity and compliance. From accounting and auditing to taxation
                  and investment management, Ensure - Finance Solutions gives businesses the financial backbone they need to make
                  confident decisions.
                </p>
              </div>
            </div>

            <div className="offerings-grid">
              <div className="offering-card">
                <h3 className="offering-title">Accounting & Auditing</h3>
                <p>Reliable bookkeeping and thorough auditing processes to maintain clear and accurate financial
                  records.</p>
              </div>
              <div className="offering-card">
                <h3 className="offering-title">Taxation Advice</h3>
                <p>Expert consultation on tax strategies and ensuring strict corporate tax compliance and
                  optimization.</p>
              </div>
              <div className="offering-card">
                <h3 className="offering-title">Investment Management</h3>
                <p>Strategic portfolio and investment management to enhance and secure your business's capital
                  growth.</p>
              </div>
              <div className="offering-card">
                <h3 className="offering-title">Cash Flow Control</h3>
                <p>Detailed reporting and strategic cash flow management ensuring your operational liquidity is
                  securely maintained.</p>
              </div>
            </div>

            <div className="text-center" style={{ marginTop: '60px' }}>
              <Link to="/#contact" className="btn btn-primary">Secure Your Finances &rarr;</Link>
            </div>
          </div>
        </section>
      </div>
    </MainLayout>
  );
};

export default Finance;
