import React from 'react';
import MainLayout from '../components/MainLayout';
import './Clients.css';
import { Link } from 'react-router-dom';

const Clients = () => {
  return (
    <MainLayout>
      <main>
        <section className="sector-header">
          <div className="container sector-header-content">
            <div className="sector-icon">
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"
                strokeLinecap="round" strokeLinejoin="round">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                <circle cx="9" cy="7" r="4"></circle>
                <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
              </svg>
            </div>
            <h1 className="sector-title">Clients &amp; Partners</h1>
            <p className="sector-subtitle">Empowering growing enterprises and established brands with trusted solutions.</p>
          </div>
        </section>

        <section className="about-section bg-light" style={{ padding: '100px 0 0' }}>
          <div className="container about-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '50px', alignItems: 'center' }}>
            <div className="about-visuals reveal-left">
              <img src="/esafe_clients.png" alt="Business Partnership" style={{ width: '100%', borderRadius: '12px', boxShadow: '0 20px 40px rgba(0,0,0,0.1)' }} />
            </div>
            <div className="about-content reveal-right">
              <h2 className="section-title">Relationships Built on <span className="text-teal">Trust</span></h2>
              <p className="section-desc">Our clients are at the heart of everything we do. We form long-term partnerships, treating your business with the same dedication and strategic foresight as our own.</p>
            </div>
          </div>
        </section>

        <section className="products-section bg-light" style={{ padding: '100px 0' }}>
          <div className="container">
            <div className="section-header reveal">
              <span className="section-label">OUR NETWORK</span>
              <h2 className="section-title">Trusted by <span className="text-teal">Industry Leaders</span></h2>
              <p className="section-header-desc">We are proud to partner with these exceptional businesses to drive innovation and growth across diverse sectors.</p>
            </div>

            <div className="perks-grid mt-4">
              <div className="perk-card reveal" style={{ transitionDelay: '0.1s' }}>
                <h3 className="perk-title" style={{ fontSize: '1.5rem', marginBottom: '5px' }}>Vepay.io</h3>
                <a href="https://vepay.io" target="_blank" rel="noreferrer" className="text-teal" style={{ textDecoration: 'none', fontWeight: 500 }}>vepay.io &rarr;</a>
              </div>

              <div className="perk-card reveal" style={{ transitionDelay: '0.2s' }}>
                <h3 className="perk-title" style={{ fontSize: '1.5rem', marginBottom: '5px' }}>Ceylon Best Tools</h3>
                <a href="https://cbt.lk" target="_blank" rel="noreferrer" className="text-teal" style={{ textDecoration: 'none', fontWeight: 500 }}>cbt.lk &rarr;</a>
              </div>

              <div className="perk-card reveal" style={{ transitionDelay: '0.3s' }}>
                <h3 className="perk-title" style={{ fontSize: '1.4rem', marginBottom: '5px' }}>Hadramout Premium</h3>
                <p className="perk-desc" style={{ marginTop: '5px' }}>Restaurant</p>
              </div>

              <div className="perk-card reveal" style={{ transitionDelay: '0.4s' }}>
                <h3 className="perk-title" style={{ fontSize: '1.5rem', marginBottom: '5px' }}>OSaka City</h3>
                <p className="perk-desc" style={{ marginTop: '5px' }}>Business Partner</p>
              </div>

              <div className="perk-card reveal" style={{ transitionDelay: '0.5s' }}>
                <h3 className="perk-title" style={{ fontSize: '1.4rem', marginBottom: '5px' }}>Aayidhiya Bakers</h3>
                <p className="perk-desc" style={{ marginTop: '5px' }}>&amp; Restaurant</p>
              </div>

              <div className="perk-card reveal" style={{ transitionDelay: '0.6s' }}>
                <h3 className="perk-title" style={{ fontSize: '1.5rem', marginBottom: '5px' }}>Zony Spices</h3>
                <p className="perk-desc" style={{ marginTop: '5px' }}>Enterprise Client</p>
              </div>

              <div className="perk-card reveal" style={{ transitionDelay: '0.7s' }}>
                <h3 className="perk-title" style={{ fontSize: '1.5rem', marginBottom: '5px' }}>iKing Clothings</h3>
                <p className="perk-desc" style={{ marginTop: '5px' }}>Retail Client</p>
              </div>
            </div>
          </div>
        </section>

        <section className="testimonials-section bg-light">
          <div className="container">
            <div className="section-header reveal">
              <span className="section-label">CLIENT SUCCESS</span>
              <h2 className="section-title">What Our Clients Say</h2>
              <p className="section-header-desc">Don't just take our word for it. Hear from businesses that have grown safely
                with us.</p>
            </div>

            <div className="testimonials-grid">
              <div className="testimonial-card reveal" style={{ transitionDelay: '0.1s' }}>
                <div className="stars">&#9733;&#9733;&#9733;&#9733;&#9733;</div>
                <div className="quote-mark">&ldquo;</div>
                <p className="quote-text">
                  "The team at esafesolutions.co did far more than just design our website; they crafted the very Business
                  Blueprint that guides our operations today. From a complete Full Branding overhaul through Business Labs - Strategy &amp; Research to the
                  technical launch of cbt.lk and our integrated ERP system, they provided the strategic clarity and
                  technical power we needed to scale. They are the architects of our digital success.".</p>
                <div className="author-row">
                  <div className="author-avatar">CBT</div>
                  <div className="author-info">
                    <h5 className="author-name">Ikram</h5>
                    <span className="author-role">Founder &amp; CEO</span>
                  </div>
                </div>
              </div>

              <div className="testimonial-card reveal" style={{ transitionDelay: '0.2s' }}>
                <div className="stars">&#9733;&#9733;&#9733;&#9733;&#9733;</div>
                <div className="quote-mark">&ldquo;</div>
                <p className="quote-text">Working with esafesolutions.co was a game-changer; their expertise in Business Labs - Strategy &amp; Research and Evolve - Technology Solutions
                  provided VePay with the deep research and technical infrastructure essential for our global success.</p>
                <div className="author-row">
                  <div className="author-avatar">A</div>
                  <div className="author-info">
                    <h5 className="author-name">Mafaz Jaufer (USA)</h5>
                    <span className="author-role">Funding CEO of Vepay Inc </span>
                  </div>

                </div>
              </div>

              <div className="testimonial-card reveal" style={{ transitionDelay: '0.3s' }}>
                <div className="stars">&#9733;&#9733;&#9733;&#9733;&#9733;</div>
                <div className="quote-mark">&ldquo;</div>
                <p className="quote-text">Having Business Labs - Strategy &amp; Research strategy and Ensure - Finance Solutions accounting under one roof saved us enormous time.
                  ESafe truly is the one-stop partner they promise to be.</p>
                <div className="author-row">
                  <div className="author-avatar">M</div>
                  <div className="author-info">
                    <h5 className="author-name">Mohamed Farhan</h5>
                    <span className="author-role">Director Services Company, Mawanella</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="cta-banner">
          <div className="cta-glow"></div>
          <div className="container cta-content reveal">
            <h2 className="cta-title">Join Our <span className="text-teal">Growing Network</span></h2>
            <p className="cta-desc">Ready to elevate your business operations? Contact us to discuss how ESafe Solutions can partner with you.</p>
            <div className="cta-buttons">
              <a href="/#contact" className="btn btn-primary">Partner with Us &rarr;</a>
            </div>
          </div>
        </section>
      </main>
    </MainLayout>
  );
};

export default Clients;
