import React from 'react';
import MainLayout from '../components/MainLayout';
import './Products.css';
import { Link } from 'react-router-dom';

const Products = () => {
  return (
    <MainLayout>
      <div className="products-page">
        <section className="sector-header">
          <div className="container sector-header-content">
            <div className="sector-icon">
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"
                strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path>
                <polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline>
                <line x1="12" y1="22.08" x2="12" y2="12"></line>
              </svg>
            </div>
            <h1 className="sector-title">Products and Services</h1>
            <p className="sector-subtitle">Scalable, powerful, and built to transform your operations.</p>
          </div>
        </section>

        <section className="about-section bg-light" style={{ padding: '100px 0 0' }}>
          <div className="container about-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '50px', alignItems: 'center' }}>
            <div className="about-content reveal-left">
              <h2 className="section-title">High-performance <span className="text-teal">Software</span></h2>
              <p className="section-desc">We build enterprise-grade applications designed to handle complex workflows and massive data seamlessly. From bespoke ERPs to intuitive POS systems, our tools are built for modern demands.</p>
            </div>
            <div className="about-visuals reveal-right">
              <img src="/esafe_products.png" alt="ESafe Products Dashboard" style={{ width: '100%', borderRadius: '12px', boxShadow: '0 20px 40px rgba(0,0,0,0.1)' }} />
            </div>
          </div>
        </section>

        <section className="products-section bg-light" style={{ padding: '100px 0' }}>
          <div className="container">
            <div className="section-header reveal">
              <span className="section-label">SOLUTIONS READY TO DEPLOY</span>
              <h2 className="section-title">Built for <span className="text-teal">Scale & Impact</span></h2>
              <p className="section-header-desc">From comprehensive enterprise tools to community management solutions, our product suite is designed to optimize every aspect of your organization.</p>
            </div>

            <div className="perks-grid">
              <div className="perk-card reveal" style={{ transitionDelay: '0.1s' }}>
                <div className="perk-icon">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect>
                    <line x1="8" y1="21" x2="16" y2="21"></line>
                    <line x1="12" y1="17" x2="12" y2="21"></line>
                  </svg>
                </div>
                <h3 className="perk-title">POS Solutions</h3>
                <p className="perk-desc">Streamline your retail or restaurant operations with lightning-fast, intuitive Point of Sale systems designed for maximum efficiency.</p>
              </div>

              <div className="perk-card reveal" style={{ transitionDelay: '0.2s' }}>
                <div className="perk-icon">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="3"></circle>
                    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path>
                  </svg>
                </div>
                <h3 className="perk-title">Enterprise ERP</h3>
                <p className="perk-desc">Gain total control over your business with a centralized Enterprise Resource Planning system managing finances, inventory, and more.</p>
              </div>

              <div className="perk-card reveal" style={{ transitionDelay: '0.3s' }}>
                <div className="perk-icon">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
                  </svg>
                </div>
                <h3 className="perk-title">AI Chatbot</h3>
                <p className="perk-desc">Automate customer service, lead generation, and support instantly with intelligent conversational AI tailored to your brand.</p>
              </div>

              <div className="perk-card reveal" style={{ transitionDelay: '0.4s' }}>
                <div className="perk-icon">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path>
                    <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path>
                  </svg>
                </div>
                <h3 className="perk-title">LMS Platform</h3>
                <p className="perk-desc">Deliver powerful educational experiences with our comprehensive Learning Management System for engaging online education.</p>
              </div>

              <div className="perk-card reveal" style={{ transitionDelay: '0.5s' }}>
                <div className="perk-icon">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 10v6M2 10l10-5 10 5-10 5z"></path>
                    <path d="M6 12v5c3 3 9 3 12 0v-5"></path>
                  </svg>
                </div>
                <h3 className="perk-title">School Management</h3>
                <p className="perk-desc">Simplify administration with an all-in-one system covering admissions, grading, fee management, and parent-teacher communication.</p>
              </div>

              <div className="perk-card reveal" style={{ transitionDelay: '0.6s' }}>
                <div className="perk-icon">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                    <circle cx="9" cy="7" r="4"></circle>
                    <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                    <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                  </svg>
                </div>
                <h3 className="perk-title">Masjidh Community Insight</h3>
                <p className="perk-desc">A specialized, dedicated system to manage Masjidh administration, community programs, member records, and donation tracking effortlessly.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="cta-banner">
          <div className="cta-glow"></div>
          <div className="container cta-content reveal">
            <h2 className="cta-title">Ready to <span className="text-teal">Transform</span> Your Business?</h2>
            <p className="cta-desc">Integrate powerful solutions into your operations today. Talk to our technical experts to find the perfect fit.</p>
            <div className="cta-buttons">
              <Link to="/#contact" className="btn btn-primary">Schedule a Demo &rarr;</Link>
              <Link to="/#contact" className="btn btn-white">Contact Sales</Link>
            </div>
          </div>
        </section>
      </div>
    </MainLayout>
  );
};

export default Products;
