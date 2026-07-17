import React from 'react';
import MainLayout from '../components/MainLayout';
import { Link } from 'react-router-dom';
import { Building2, ShoppingCart, Bot, BookOpen, GraduationCap, Landmark } from 'lucide-react';

const Solutions = () => {
  return (
    <MainLayout>
      <div className="products-page" style={{ background: '#FFFFFF', paddingTop: '100px' }}>
        {/* SaaS-style Product Header */}
        <section style={{ padding: '80px 0 40px 0', textAlign: 'center' }}>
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
              OUR SOLUTIONS
            </span>
            <h1 style={{
              fontSize: 'clamp(2.5rem, 4.5vw, 4rem)',
              fontWeight: '800',
              color: 'var(--navy)',
              fontFamily: 'var(--font-heading)',
              lineHeight: '1.1',
              marginBottom: '20px',
              maxWidth: '800px',
              margin: '0 auto 20px auto'
            }}>
              Bespoke Enterprise <span style={{ color: '#2563EB' }}>SaaS Platforms</span>
            </h1>
            <p style={{
              fontSize: '1.15rem',
              color: 'var(--text-secondary)',
              maxWidth: '600px',
              lineHeight: '1.6',
              margin: '0 auto'
            }}>
              Centralize, automate, and optimize your front-end customer experiences and back-end database logistics with ESafe's software suite.
            </p>
          </div>
        </section>

        {/* Major SaaS Highlights: POS & ERP Cards with mockups */}
        <section style={{ padding: '40px 0 100px 0' }}>
          <div className="container" style={{ display: 'flex', flexDirection: 'column', gap: '48px' }}>
            
            {/* POS Card: White glass, left-side mockup (light UI), right-side features */}
            <div className="glass-card" style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
              gap: '40px',
              padding: '50px',
              alignItems: 'center'
            }}>
              {/* Left Side: Mockup */}
              <div style={{
                background: '#F4F6FB',
                borderRadius: '12px',
                padding: '24px',
                border: '1px solid rgba(15,31,92,0.06)',
                boxShadow: 'inset 0 2px 8px rgba(15,31,92,0.04)'
              }}>
                <div style={{ background: '#FFFFFF', borderRadius: '8px', padding: '16px', boxShadow: '0 4px 16px rgba(15,31,92,0.05)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid rgba(15,31,92,0.08)', paddingBottom: '8px', marginBottom: '12px' }}>
                    <span style={{ fontWeight: '800', fontSize: '0.8rem', color: 'var(--navy)' }}>ESafe Retail POS</span>
                    <span style={{ fontSize: '0.7rem', color: '#10B981', fontWeight: '700' }}>ONLINE</span>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '12px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem' }}>
                      <span>Zony Spice Blend 1kg</span>
                      <span style={{ fontWeight: '700' }}>$12.00</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem' }}>
                      <span>Hadramout Rice Bag 5kg</span>
                      <span style={{ fontWeight: '700' }}>$18.00</span>
                    </div>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px solid rgba(15,31,92,0.08)', paddingTop: '8px', fontWeight: '800', fontSize: '0.85rem', color: 'var(--navy)' }}>
                    <span>Total Bill</span>
                    <span>$30.00</span>
                  </div>
                </div>
              </div>

              {/* Right Side: Content */}
              <div>
                <span style={{ fontSize: '0.75rem', fontWeight: '700', letterSpacing: '0.08em', color: '#2563EB', textTransform: 'uppercase', display: 'block', marginBottom: '8px' }}>FRONT-END RETAIL</span>
                <h2 style={{ fontSize: '2rem', fontWeight: '800', color: 'var(--navy)', marginBottom: '16px', fontFamily: 'var(--font-heading)' }}>ESafe Point of Sale (POS)</h2>
                <p style={{ color: 'var(--text-secondary)', fontSize: '1rem', lineHeight: '1.6', marginBottom: '24px' }}>
                  A lightning-fast billing interface designed for high-throughput retail stores and restaurants. Operates completely offline, auto-synchronizing sales reports to cloud databases.
                </p>
                <ul style={{ padding: 0, margin: '0 0 30px 0', listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  <li style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.95rem', fontWeight: '600', color: 'var(--navy)' }}>
                    <span style={{ color: '#10B981', fontWeight: '800' }}>✓</span>
                    <span>Real-time offline transactions billing</span>
                  </li>
                  <li style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.95rem', fontWeight: '600', color: 'var(--navy)' }}>
                    <span style={{ color: '#10B981', fontWeight: '800' }}>✓</span>
                    <span>Multi-terminal inventory auto-sync</span>
                  </li>
                  <li style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.95rem', fontWeight: '600', color: 'var(--navy)' }}>
                    <span style={{ color: '#10B981', fontWeight: '800' }}>✓</span>
                    <span>Built-in loyalty engine and tax invoicing</span>
                  </li>
                </ul>
                <a href="/#contact" style={{
                  background: 'var(--navy)',
                  color: '#FFFFFF',
                  padding: '12px 24px',
                  borderRadius: '50px',
                  fontWeight: '600',
                  fontSize: '0.9rem',
                  textDecoration: 'none',
                  display: 'inline-block',
                  transition: 'background 0.3s'
                }}
                onMouseEnter={(e) => e.currentTarget.style.background = '#0A1540'}
                onMouseLeave={(e) => e.currentTarget.style.background = 'var(--navy)'}
                >
                  Request Demo
                </a>
              </div>
            </div>

            {/* ERP Card: White glass, left-side mockup (light UI), right-side features (navy color accent) */}
            <div className="glass-card" style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
              gap: '40px',
              padding: '50px',
              alignItems: 'center'
            }}>
              {/* Left Side: Mockup */}
              <div style={{
                background: 'var(--navy)',
                borderRadius: '12px',
                padding: '24px',
                boxShadow: '0 8px 32px rgba(15,31,92,0.15)'
              }}>
                <div style={{ background: 'rgba(255,255,255,0.06)', borderRadius: '8px', padding: '16px', border: '1px solid rgba(255,255,255,0.1)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid rgba(255,255,255,0.08)', paddingBottom: '8px', marginBottom: '12px' }}>
                    <span style={{ fontWeight: '800', fontSize: '0.8rem', color: '#FFFFFF' }}>ESafe ERP Analytics</span>
                    <span style={{ fontSize: '0.7rem', color: '#0EA5E9', fontWeight: '700' }}>ACTIVE</span>
                  </div>
                  <div style={{ display: 'flex', gap: '8px', alignItems: 'flex-end', height: '60px', paddingBottom: '4px' }}>
                    <div style={{ width: '20%', height: '40%', background: 'rgba(14,165,233,0.3)', borderRadius: '3px' }}></div>
                    <div style={{ width: '20%', height: '75%', background: 'rgba(14,165,233,0.6)', borderRadius: '3px' }}></div>
                    <div style={{ width: '20%', height: '90%', background: '#0EA5E9', borderRadius: '3px' }}></div>
                    <div style={{ width: '20%', height: '50%', background: 'rgba(14,165,233,0.4)', borderRadius: '3px' }}></div>
                  </div>
                </div>
              </div>

              {/* Right Side: Content */}
              <div>
                <span style={{ fontSize: '0.75rem', fontWeight: '700', letterSpacing: '0.08em', color: '#0EA5E9', textTransform: 'uppercase', display: 'block', marginBottom: '8px' }}>BACK-END LOGISTICS</span>
                <h2 style={{ fontSize: '2rem', fontWeight: '800', color: 'var(--navy)', marginBottom: '16px', fontFamily: 'var(--font-heading)' }}>ESafe Enterprise ERP</h2>
                <p style={{ color: 'var(--text-secondary)', fontSize: '1rem', lineHeight: '1.6', marginBottom: '24px' }}>
                  A unified resource planning console connecting multi-branch stock inventory, ledger accounting bookkeeping, corporate HR contracts, and automated financial auditing.
                </p>
                <ul style={{ padding: 0, margin: '0 0 30px 0', listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  <li style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.95rem', fontWeight: '600', color: 'var(--navy)' }}>
                    <span style={{ color: '#0EA5E9', fontWeight: '800' }}>✓</span>
                    <span>Consolidated supply chain logistics</span>
                  </li>
                  <li style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.95rem', fontWeight: '600', color: 'var(--navy)' }}>
                    <span style={{ color: '#0EA5E9', fontWeight: '800' }}>✓</span>
                    <span>Real-time multi-branch cashflow tracking</span>
                  </li>
                  <li style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.95rem', fontWeight: '600', color: 'var(--navy)' }}>
                    <span style={{ color: '#0EA5E9', fontWeight: '800' }}>✓</span>
                    <span>BPMN-compliant workflow automation</span>
                  </li>
                </ul>
                <a href="/#contact" style={{
                  background: 'var(--navy)',
                  color: '#FFFFFF',
                  padding: '12px 24px',
                  borderRadius: '50px',
                  fontWeight: '600',
                  fontSize: '0.9rem',
                  textDecoration: 'none',
                  display: 'inline-block',
                  transition: 'background 0.3s'
                }}
                onMouseEnter={(e) => e.currentTarget.style.background = '#0A1540'}
                onMouseLeave={(e) => e.currentTarget.style.background = 'var(--navy)'}
                >
                  Request Demo
                </a>
              </div>
            </div>

          </div>
        </section>

        {/* Complete Products Grid */}
        <section style={{ padding: '80px 0', background: '#F4F6FB' }}>
          <div className="container">
            <div style={{ textAlign: 'center', marginBottom: '50px' }}>
              <h2 style={{ fontSize: '2.2rem', fontWeight: '800', color: 'var(--navy)', fontFamily: 'var(--font-heading)' }}>
                Our Deployable Platforms
              </h2>
              <p style={{ color: 'var(--text-secondary)', fontSize: '1rem', marginTop: '10px' }}>
                6 specialized systems built with high security and rapid performance standards.
              </p>
            </div>

            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
              gap: '28px'
            }}>
              {[
                { title: 'Enterprise ERP', desc: 'Centralized resource tracking connecting accounting, stock, and payroll.', type: 'ERP', icon: <Building2 size={32} color="#2563EB" />, link: '/erp' },
                { title: 'Retail POS System', desc: 'Hardware-independent transaction checkout with real-time sync.', type: 'POS', icon: <ShoppingCart size={32} color="#2563EB" />, link: '/pos' },
                { title: 'AI Support Chatbot', desc: '24/7 conversational automation with direct CRM lead capture.', type: 'AI', icon: <Bot size={32} color="#2563EB" />, link: '/chatbot' },
                { title: 'LMS Academy Platform', desc: 'Structured online classrooms, quiz builders, and certificates.', type: 'LMS', icon: <BookOpen size={32} color="#2563EB" />, link: '/lms' },
                { title: 'School Management', desc: 'Integrated administrative portals for admissions, fees, and grading.', type: 'School', icon: <GraduationCap size={32} color="#2563EB" />, link: '/school-management' },
                { title: 'Masjidh Insight Portal', desc: 'Specialized community registry, donation audits, and event planners.', type: 'Masjidh', icon: <Landmark size={32} color="#2563EB" />, link: '/masjidh-insight' }
              ].map((prod, idx) => (
                <div key={idx} className="glass-card" style={{
                  padding: '36px',
                  background: '#FFFFFF',
                  border: '1px solid rgba(15,31,92,0.06)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  position: 'relative'
                }}>
                  {/* Faint dashed line connector mockup indicator */}
                  <div style={{
                    position: 'absolute',
                    top: '-14px',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    height: '14px',
                    borderLeft: '1px dashed rgba(15,31,92,0.15)',
                    zIndex: 0
                  }}></div>

                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', zIndex: 1 }}>
                      <span style={{ fontSize: '0.75rem', fontWeight: '700', color: '#2563EB', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{prod.type}</span>
                      <span style={{ fontSize: '1.5rem' }}>{prod.icon}</span>
                    </div>
                    <h3 style={{ fontSize: '1.3rem', fontWeight: '800', color: 'var(--navy)', marginBottom: '12px' }}>{prod.title}</h3>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: '1.6', marginBottom: '24px' }}>{prod.desc}</p>
                  </div>
                  {prod.link.startsWith('/') && !prod.link.startsWith('/#') ? (
                    <Link to={prod.link} style={{
                      background: '#EEF2FF',
                      color: '#2563EB',
                      padding: '10px 16px',
                      borderRadius: '8px',
                      fontWeight: '700',
                      fontSize: '0.85rem',
                      textAlign: 'center',
                      textDecoration: 'none',
                      display: 'block',
                      transition: 'background 0.3s'
                    }}
                    onMouseEnter={(e) => { e.currentTarget.style.background = '#2563EB'; e.currentTarget.style.color = '#FFFFFF'; }}
                    onMouseLeave={(e) => { e.currentTarget.style.background = '#EEF2FF'; e.currentTarget.style.color = '#2563EB'; }}
                    >
                      Learn More
                    </Link>
                  ) : (
                    <a href={prod.link} style={{
                      background: 'var(--navy)',
                      color: '#FFFFFF',
                      padding: '10px 16px',
                      borderRadius: '8px',
                      fontWeight: '600',
                      fontSize: '0.85rem',
                      textAlign: 'center',
                      textDecoration: 'none',
                      display: 'block',
                      transition: 'background 0.3s'
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.background = '#0A1540'}
                    onMouseLeave={(e) => e.currentTarget.style.background = 'var(--navy)'}
                    >
                      Request Demo
                    </a>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section style={{ padding: '100px 0', background: 'var(--navy)', color: '#FFFFFF', textAlign: 'center' }}>
          <div className="container">
            <h2 style={{ fontSize: '2.5rem', fontWeight: '800', color: '#FFFFFF', marginBottom: '20px' }}>
              Have a Custom Project in Mind?
            </h2>
            <p style={{ color: 'rgba(255,255,255,0.7)', maxWidth: '600px', margin: '0 auto 30px auto', fontSize: '1.05rem' }}>
              Our expert software architects can custom-engineer solutions tailored specifically to your operational scales.
            </p>
            <div className="cta-buttons">
              <Link to="/#contact" style={{
                background: '#2563EB',
                color: '#FFFFFF',
                padding: '12px 28px',
                borderRadius: '6px',
                fontWeight: '600',
                textDecoration: 'none',
                display: 'inline-block'
              }}>
                Book a Free Consultation &rarr;
              </Link>
            </div>
          </div>
        </section>
      </div>
    </MainLayout>
  );
};

export default Solutions;
