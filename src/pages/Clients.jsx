import React from 'react';
import MainLayout from '../components/MainLayout';
import { Link } from 'react-router-dom';

const Clients = () => {
  return (
    <MainLayout>
      <div className="clients-page" style={{ background: '#FFFFFF', paddingTop: '100px' }}>
        {/* Header Section */}
        <section style={{ padding: '80px 0 40px 0' }}>
          <div className="container">
            <span style={{
              fontFamily: 'var(--font-body)',
              fontWeight: '600',
              fontSize: '0.85rem',
              letterSpacing: '0.08em',
              color: '#2563EB',
              textTransform: 'uppercase',
              display: 'block',
              marginBottom: '12px'
            }}>
              OUR NETWORK
            </span>
            <h1 style={{
              fontSize: 'clamp(2.5rem, 4vw, 3.8rem)',
              fontWeight: '800',
              color: 'var(--navy)',
              fontFamily: 'var(--font-heading)',
              lineHeight: '1.1',
              marginBottom: '20px',
              maxWidth: '800px'
            }}>
              Relationships Built on <span style={{ color: '#2563EB' }}>Trust</span>
            </h1>
            <p style={{
              fontSize: '1.15rem',
              color: 'var(--text-secondary)',
              maxWidth: '600px',
              lineHeight: '1.6',
              margin: 0
            }}>
              We form deep, long-term partnerships with our clients, treating their business transformation with absolute strategic foresight and technical excellence.
            </p>
          </div>
        </section>

        {/* Real Client Logo Wall */}
        <section style={{ padding: '60px 0 100px 0', background: '#F4F6FB' }}>
          <div className="container">
            <div style={{ textAlign: 'center', marginBottom: '50px' }}>
              <h2 style={{ fontSize: '2rem', fontWeight: '800', color: 'var(--navy)', fontFamily: 'var(--font-heading)' }}>
                Our Client Network
              </h2>
              <p style={{ color: 'var(--text-secondary)', fontSize: '1rem', marginTop: '10px' }}>
                Hover over each brand to reveal their signature identity.
              </p>
            </div>

            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
              gap: '24px'
            }}>
              {[
                { name: 'Vepay.io', type: 'Global Payment Gateway (USA)', color: '#2563EB', desc: 'Secure web API & payment gateways.' },
                { name: 'CBT.lk', type: 'Ceylon Best Tools', color: '#10B981', desc: 'Full branding & enterprise e-commerce.' },
                { name: 'Hadramout Premium', type: 'Premium Restaurant Chain', color: '#D97706', desc: 'Custom POS & multi-branch tracking.' },
                { name: 'OSaka City', type: 'Strategic Business Partner', color: '#EF4444', desc: 'Operations strategy & BPMN modeling.' },
                { name: 'Aayidhiya Bakers', type: 'Retail & Hospitality', color: '#F59E0B', desc: 'Point of Sale & inventory system.' },
                { name: 'Zony Spices', type: 'Agricultural Enterprise', color: '#DC2626', desc: 'Supply chain tracking & custom ERP.' },
                { name: 'iKing Clothings', type: 'Retail Clothing Chain', color: '#8B5CF6', desc: 'E-Commerce storefront & POS sync.' }
              ].map((partner, idx) => (
                <div key={idx} className="glass-card partner-card" style={{
                  padding: '32px',
                  background: '#FFFFFF',
                  border: '1px solid rgba(15,31,92,0.06)',
                  cursor: 'pointer',
                  transition: 'transform 0.3s, border-color 0.3s, box-shadow 0.3s'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = partner.color;
                  e.currentTarget.style.transform = 'translateY(-4px)';
                  const title = e.currentTarget.querySelector('.partner-title');
                  if (title) title.style.color = partner.color;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'rgba(15,31,92,0.06)';
                  e.currentTarget.style.transform = 'none';
                  const title = e.currentTarget.querySelector('.partner-title');
                  if (title) title.style.color = 'var(--navy)';
                }}
                >
                  <h3 className="partner-title" style={{
                    fontSize: '1.4rem',
                    fontWeight: '800',
                    color: 'var(--navy)',
                    marginBottom: '6px',
                    transition: 'color 0.3s'
                  }}>
                    {partner.name}
                  </h3>
                  <span style={{
                    fontSize: '0.75rem',
                    fontWeight: '700',
                    color: '#2563EB',
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em',
                    display: 'block',
                    marginBottom: '12px'
                  }}>
                    {partner.type}
                  </span>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', margin: 0, lineHeight: '1.5' }}>
                    {partner.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials - Dedicated Wall (Navy background, dark glass cards) */}
        <section className="testimonials-section">
          <div className="container">
            <div style={{ textAlign: 'center', marginBottom: '60px' }}>
              <span style={{
                fontFamily: 'var(--font-body)',
                fontWeight: '600',
                fontSize: '0.85rem',
                letterSpacing: '0.08em',
                color: '#0EA5E9',
                textTransform: 'uppercase',
                display: 'block',
                marginBottom: '12px'
              }}>
                BRANDS THAT CHOSE ESAFE
              </span>
              <h2 style={{ fontSize: '2.5rem', fontWeight: '800', color: 'var(--white)', fontFamily: 'var(--font-heading)' }}>
                Stories of Real Impact
              </h2>
              <p style={{ color: 'rgba(255,255,255,0.7)', maxWidth: '600px', margin: '16px auto 0 auto', fontSize: '1.05rem' }}>
                Hear directly from the business owners and VP directors scaled by ESafe Solutions.
              </p>
            </div>

            <div className="testimonials-grid">
              <div className="testimonial-card">
                <div style={{ color: '#F59E0B', marginBottom: '16px', fontSize: '1rem' }}>★★★★★</div>
                <p style={{ fontSize: '0.95rem', lineHeight: '1.75', opacity: 0.9, marginBottom: '28px', fontStyle: 'italic' }}>
                  "The team at esafesolutions.co did far more than just design our website; they crafted the very Business Blueprint that guides our operations today. From a complete Full Branding overhaul through Business Labs to the technical launch of cbt.lk and our integrated ERP system, they provided the strategic clarity and technical power we needed to scale. They are the architects of our digital success."
                </p>
                <div style={{ borderTop: '1px solid rgba(255, 255, 255, 0.1)', paddingTop: '16px' }}>
                  <h4 style={{ margin: 0, fontSize: '1rem', fontWeight: '700', color: 'var(--white)' }}>Ikram</h4>
                  <span style={{ fontSize: '0.8rem', opacity: 0.6 }}>Co-Founder, CBT.lk</span>
                </div>
              </div>

              <div className="testimonial-card">
                <div style={{ color: '#F59E0B', marginBottom: '16px', fontSize: '1rem' }}>★★★★★</div>
                <p style={{ fontSize: '0.95rem', lineHeight: '1.75', opacity: 0.9, marginBottom: '28px', fontStyle: 'italic' }}>
                  "Working with ESafe was a game-changer for VePay. Their multidisciplinary team provided deep research, bulletproof payment API gateways, and the technical database infrastructure essential for our global transaction scaling."
                </p>
                <div style={{ borderTop: '1px solid rgba(255, 255, 255, 0.1)', paddingTop: '16px' }}>
                  <h4 style={{ margin: 0, fontSize: '1rem', fontWeight: '700', color: 'var(--white)' }}>Mafaz Jaufer</h4>
                  <span style={{ fontSize: '0.8rem', opacity: 0.6 }}>VP of Engineering, Vepay Inc (USA)</span>
                </div>
              </div>

              <div className="testimonial-card">
                <div style={{ color: '#F59E0B', marginBottom: '16px', fontSize: '1rem' }}>★★★★★</div>
                <p style={{ fontSize: '0.95rem', lineHeight: '1.75', opacity: 0.9, marginBottom: '28px', fontStyle: 'italic' }}>
                  "Having Business Labs strategy planning and Ensure accounting auditing under one roof saved us enormous operational overhead. ESafe truly is the one-stop corporate partner they promise to be."
                </p>
                <div style={{ borderTop: '1px solid rgba(255, 255, 255, 0.1)', paddingTop: '16px' }}>
                  <h4 style={{ margin: 0, fontSize: '1rem', fontWeight: '700', color: 'var(--white)' }}>Mohamed Farhan</h4>
                  <span style={{ fontSize: '0.8rem', opacity: 0.6 }}>Managing Director, Services Co. (Mawanella)</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Banner */}
        <section style={{ padding: '100px 0', background: '#F4F6FB', textAlign: 'center' }}>
          <div className="container">
            <h2 style={{ fontSize: '2.2rem', fontWeight: '800', color: 'var(--navy)', marginBottom: '20px', fontFamily: 'var(--font-heading)' }}>
              Ready to Join Our Network?
            </h2>
            <p style={{ color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto 30px auto', fontSize: '1.05rem' }}>
              Let's map out a customized strategy blueprint to accelerate your technology, marketing, and finance.
            </p>
            <div className="cta-buttons">
              <Link to="/#contact" style={{
                background: 'var(--navy)',
                color: '#FFFFFF',
                padding: '14px 28px',
                borderRadius: '8px',
                fontWeight: '600',
                fontSize: '1rem',
                textDecoration: 'none',
                boxShadow: '0 4px 12px rgba(15, 31, 92, 0.15)',
                display: 'inline-block'
              }}
              onMouseEnter={(e) => e.currentTarget.style.background = '#0A1540'}
              onMouseLeave={(e) => e.currentTarget.style.background = 'var(--navy)'}
              >
                Partner with Us &rarr;
              </Link>
            </div>
          </div>
        </section>
      </div>
    </MainLayout>
  );
};

export default Clients;
