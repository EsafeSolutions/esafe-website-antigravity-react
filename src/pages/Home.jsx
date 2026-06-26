import React, { useState } from 'react';
import MainLayout from '../components/MainLayout';
import { Link } from 'react-router-dom';

const Home = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    division: 'Business Labs - Strategy & Research',
    message: ''
  });
  const [showToast, setShowToast] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setShowToast(true);
    setTimeout(() => {
      setShowToast(false);
      setFormData({
        name: '',
        email: '',
        company: '',
        division: 'Business Labs - Strategy & Research',
        message: ''
      });
    }, 4000);
  };

  return (
    <MainLayout>
      {/* 1. HOMEPAGE — Hero Section */}
      <section className="hero-section" style={{
        background: 'radial-gradient(circle at top center, #EEF2FF 0%, #FFFFFF 100%)',
        padding: '140px 0 100px 0',
        position: 'relative',
        overflow: 'hidden'
      }}>
        {/* Subtle geometric grid lines */}
        <div style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: 'radial-gradient(rgba(15, 31, 92, 0.03) 1px, transparent 1px), radial-gradient(rgba(15, 31, 92, 0.02) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
          backgroundPosition: '0 0, 20px 20px',
          opacity: 0.8,
          pointerEvents: 'none'
        }}></div>

        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <div className="hero-grid-split" style={{
            display: 'grid',
            gridTemplateColumns: '1.2fr 0.8fr',
            gap: '60px',
            alignItems: 'center'
          }}>
            {/* Left Column (60% width) */}
            <div className="hero-left-col">
              <div className="hero-pill-badge" style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '6px 16px',
                background: 'rgba(255, 255, 255, 0.8)',
                border: '1px solid rgba(15, 31, 92, 0.15)',
                borderRadius: '50px',
                marginBottom: '28px',
                boxShadow: '0 2px 10px rgba(15, 31, 92, 0.04)'
              }}>
                <span style={{ color: '#2563EB', fontWeight: '800', fontSize: '0.95rem' }}>✦</span>
                <span style={{
                  color: '#2563EB',
                  fontWeight: '600',
                  fontSize: '0.85rem',
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  fontFamily: 'var(--font-body)'
                }}>SaaS · ERP · POS · Strategy</span>
              </div>

              <h1 className="hero-main-headline" style={{
                fontSize: 'clamp(2.8rem, 4.5vw, 4.5rem)',
                fontWeight: '800',
                lineHeight: '1.1',
                color: 'var(--navy)',
                marginBottom: '20px',
                letterSpacing: '-0.03em',
                fontFamily: 'var(--font-heading)'
              }}>
                Explore. Build.<br />
                <span style={{
                  background: 'linear-gradient(90deg, #0F1F5C 0%, #2563EB 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent'
                }}>Scale. Safely.</span>
              </h1>

              <p className="hero-main-subtext" style={{
                fontSize: 'clamp(1.1rem, 1.3vw, 1.3rem)',
                color: 'var(--text-secondary)',
                marginBottom: '36px',
                lineHeight: '1.5',
                fontWeight: '400',
                fontFamily: 'var(--font-body)',
                maxWidth: '540px'
              }}>
                End-to-end business solutions under one roof.
              </p>

              <div className="hero-cta-buttons-strip" style={{
                display: 'flex',
                gap: '16px',
                marginBottom: '48px',
                flexWrap: 'wrap'
              }}>
                <a href="#contact" className="btn-cta-navy-solid" style={{
                  background: 'var(--navy)',
                  color: '#FFFFFF',
                  padding: '14px 28px',
                  borderRadius: '8px',
                  fontWeight: '600',
                  fontSize: '1rem',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  boxShadow: '0 4px 14px rgba(15, 31, 92, 0.15)',
                  transition: 'background 0.3s, transform 0.3s'
                }}
                onMouseEnter={(e) => e.currentTarget.style.background = '#0A1540'}
                onMouseLeave={(e) => e.currentTarget.style.background = 'var(--navy)'}
                >
                  Book a Free Demo &rarr;
                </a>
                <a href="#services" className="btn-cta-navy-ghost" style={{
                  border: '1px solid var(--navy)',
                  color: 'var(--navy)',
                  padding: '14px 28px',
                  borderRadius: '8px',
                  fontWeight: '600',
                  fontSize: '1rem',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  transition: 'background 0.3s, color 0.3s'
                }}
                onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(15, 31, 92, 0.05)' }}
                onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent' }}
                >
                  See Our Work
                </a>
              </div>

              {/* Client Logo Strip DIRECTLY below CTAs */}
              <div className="hero-client-strip" style={{
                borderTop: '1px solid rgba(15, 31, 92, 0.08)',
                paddingTop: '28px'
              }}>
                <div style={{
                  fontSize: '0.75rem',
                  fontWeight: '700',
                  letterSpacing: '0.08em',
                  color: 'var(--text-secondary)',
                  marginBottom: '16px',
                  textTransform: 'uppercase'
                }}>
                  Trusted By
                </div>
                <div className="logo-marquee-container" style={{
                  display: 'flex',
                  gap: '24px',
                  alignItems: 'center',
                  flexWrap: 'wrap'
                }}>
                  <span className="marquee-logo-item vepay" style={{ fontSize: '1.05rem', fontWeight: '800', color: 'rgba(15,31,92,0.4)', transition: 'color 0.3s', cursor: 'pointer' }} onMouseEnter={(e) => e.currentTarget.style.color = '#2563EB'} onMouseLeave={(e) => e.currentTarget.style.color = 'rgba(15,31,92,0.4)'}>Vepay.io</span>
                  <span className="marquee-logo-item cbt" style={{ fontSize: '1.05rem', fontWeight: '800', color: 'rgba(15,31,92,0.4)', transition: 'color 0.3s', cursor: 'pointer' }} onMouseEnter={(e) => e.currentTarget.style.color = '#10B981'} onMouseLeave={(e) => e.currentTarget.style.color = 'rgba(15,31,92,0.4)'}>CBT.lk</span>
                  <span className="marquee-logo-item hadramout" style={{ fontSize: '1.05rem', fontWeight: '800', color: 'rgba(15,31,92,0.4)', transition: 'color 0.3s', cursor: 'pointer' }} onMouseEnter={(e) => e.currentTarget.style.color = '#D97706'} onMouseLeave={(e) => e.currentTarget.style.color = 'rgba(15,31,92,0.4)'}>Hadramout Premium</span>
                  <span className="marquee-logo-item osaka" style={{ fontSize: '1.05rem', fontWeight: '800', color: 'rgba(15,31,92,0.4)', transition: 'color 0.3s', cursor: 'pointer' }} onMouseEnter={(e) => e.currentTarget.style.color = '#EF4444'} onMouseLeave={(e) => e.currentTarget.style.color = 'rgba(15,31,92,0.4)'}>OSaka City</span>
                  <span className="marquee-logo-item aayidhiya" style={{ fontSize: '1.05rem', fontWeight: '800', color: 'rgba(15,31,92,0.4)', transition: 'color 0.3s', cursor: 'pointer' }} onMouseEnter={(e) => e.currentTarget.style.color = '#F59E0B'} onMouseLeave={(e) => e.currentTarget.style.color = 'rgba(15,31,92,0.4)'}>Aayidhiya Bakers</span>
                  <span className="marquee-logo-item zony" style={{ fontSize: '1.05rem', fontWeight: '800', color: 'rgba(15,31,92,0.4)', transition: 'color 0.3s', cursor: 'pointer' }} onMouseEnter={(e) => e.currentTarget.style.color = '#DC2626'} onMouseLeave={(e) => e.currentTarget.style.color = 'rgba(15,31,92,0.4)'}>Zony Spices</span>
                  <span className="marquee-logo-item iking" style={{ fontSize: '1.05rem', fontWeight: '800', color: 'rgba(15,31,92,0.4)', transition: 'color 0.3s', cursor: 'pointer' }} onMouseEnter={(e) => e.currentTarget.style.color = '#8B5CF6'} onMouseLeave={(e) => e.currentTarget.style.color = 'rgba(15,31,92,0.4)'}>iKing Clothings</span>
                </div>
              </div>
            </div>

            {/* Right Column (40% width) */}
            <div className="hero-right-col" style={{
              position: 'relative',
              height: '480px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              {/* Top panel (tilted +4deg) */}
              <div className="float-panel-1" style={{
                position: 'absolute',
                top: '20px',
                width: '320px',
                background: 'rgba(255,255,255,0.85)',
                backdropFilter: 'blur(16px)',
                WebkitBackdropFilter: 'blur(16px)',
                border: '1px solid rgba(15,31,92,0.10)',
                borderRadius: '16px',
                padding: '20px',
                zIndex: 5
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px', borderBottom: '1px solid rgba(15,31,92,0.08)', paddingBottom: '10px' }}>
                  <div style={{ display: 'flex', gap: '6px' }}>
                    <span style={{ width: '8px', height: '8px', background: '#EF4444', borderRadius: '50%' }}></span>
                    <span style={{ width: '8px', height: '8px', background: '#F59E0B', borderRadius: '50%' }}></span>
                    <span style={{ width: '8px', height: '8px', background: '#10B981', borderRadius: '50%' }}></span>
                  </div>
                  <span style={{ fontSize: '0.7rem', fontWeight: '700', color: 'var(--navy)', letterSpacing: '0.05em' }}>ESAFE ERP v4.1</span>
                </div>
                <div style={{ display: 'flex', gap: '12px' }}>
                  {/* Mini Sidebar */}
                  <div style={{ width: '60px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <div style={{ height: '6px', background: 'var(--primary-accent)', borderRadius: '3px' }}></div>
                    <div style={{ height: '6px', background: 'rgba(15,31,92,0.1)', borderRadius: '3px', width: '80%' }}></div>
                    <div style={{ height: '6px', background: 'rgba(15,31,92,0.1)', borderRadius: '3px', width: '60%' }}></div>
                  </div>
                  {/* Dashboard Chart Content */}
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: '0.75rem', fontWeight: '800', color: 'var(--navy)', marginBottom: '4px' }}>Monthly Revenue</div>
                    <div style={{ fontSize: '0.65rem', color: 'var(--text-secondary)', marginBottom: '12px' }}>+18.4% from last month</div>
                    <div style={{ display: 'flex', gap: '8px', alignItems: 'flex-end', height: '60px', paddingBottom: '4px', borderBottom: '1px solid rgba(15,31,92,0.08)' }}>
                      <div style={{ width: '16px', height: '30%', background: 'rgba(37,99,235,0.2)', borderRadius: '3px 3px 0 0' }}></div>
                      <div style={{ width: '16px', height: '55%', background: 'rgba(37,99,235,0.4)', borderRadius: '3px 3px 0 0' }}></div>
                      <div style={{ width: '16px', height: '45%', background: 'rgba(37,99,235,0.3)', borderRadius: '3px 3px 0 0' }}></div>
                      <div style={{ width: '16px', height: '80%', background: 'var(--primary-accent)', borderRadius: '3px 3px 0 0' }}></div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom panel (tilted -3deg, overlapping) */}
              <div className="float-panel-2" style={{
                position: 'absolute',
                bottom: '40px',
                width: '320px',
                background: 'rgba(255,255,255,0.85)',
                backdropFilter: 'blur(16px)',
                WebkitBackdropFilter: 'blur(16px)',
                border: '1px solid rgba(15,31,92,0.10)',
                borderRadius: '16px',
                padding: '20px',
                zIndex: 4
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                  <span style={{ fontSize: '0.75rem', fontWeight: '800', color: 'var(--navy)' }}>POS Checkout</span>
                  <span style={{ fontSize: '0.65rem', padding: '2px 8px', background: '#e0f2fe', color: '#0EA5E9', borderRadius: '50px', fontWeight: '700' }}>SUCCESS</span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '0.7rem', color: 'var(--text-primary)', borderBottom: '1px solid rgba(15,31,92,0.08)', paddingBottom: '10px', marginBottom: '10px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span>Zony Spices Cardamom</span>
                    <span style={{ fontWeight: '700' }}>$12.00</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span>Hadramout Flour (1kg)</span>
                    <span style={{ fontWeight: '700' }}>$8.00</span>
                  </div>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '0.8rem', fontWeight: '800', color: 'var(--navy)' }}>Total Paid</span>
                  <span style={{ fontSize: '0.9rem', fontWeight: '800', color: '#0EA5E9' }}>$20.00</span>
                </div>
              </div>
            </div>
          </div>

          {/* Trust Microbadges (floating pills at hero bottom) */}
          <div className="hero-trust-badges-strip" style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '24px',
            marginTop: '80px',
            flexWrap: 'wrap'
          }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              background: 'rgba(255, 255, 255, 0.85)',
              backdropFilter: 'blur(16px)',
              border: '1px solid rgba(15,31,92,0.1)',
              padding: '10px 20px',
              borderRadius: '50px',
              fontSize: '0.85rem',
              fontWeight: '600',
              color: 'var(--navy)',
              boxShadow: '0 4px 16px rgba(15, 31, 92, 0.04)'
            }}>
              <span>🏢</span>
              <span>6+ Service Divisions</span>
              <span style={{ width: '6px', height: '6px', background: '#2563EB', borderRadius: '50%', display: 'inline-block' }}></span>
            </div>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              background: 'rgba(255, 255, 255, 0.85)',
              backdropFilter: 'blur(16px)',
              border: '1px solid rgba(15,31,92,0.1)',
              padding: '10px 20px',
              borderRadius: '50px',
              fontSize: '0.85rem',
              fontWeight: '600',
              color: 'var(--navy)',
              boxShadow: '0 4px 16px rgba(15, 31, 92, 0.04)'
            }}>
              <span>📅</span>
              <span>Est. 2019</span>
              <span style={{ width: '6px', height: '6px', background: '#2563EB', borderRadius: '50%', display: 'inline-block' }}></span>
            </div>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              background: 'rgba(255, 255, 255, 0.85)',
              backdropFilter: 'blur(16px)',
              border: '1px solid rgba(15,31,92,0.1)',
              padding: '10px 20px',
              borderRadius: '50px',
              fontSize: '0.85rem',
              fontWeight: '600',
              color: 'var(--navy)',
              boxShadow: '0 4px 16px rgba(15, 31, 92, 0.04)'
            }}>
              <span>🌐</span>
              <span>360° Coverage</span>
              <span style={{ width: '6px', height: '6px', background: '#2563EB', borderRadius: '50%', display: 'inline-block' }}></span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. ABOUT / WHY ESAFE */}
      <section id="about" style={{
        background: '#FFFFFF',
        padding: '120px 0'
      }}>
        <div className="container">
          <div style={{ marginBottom: '50px' }}>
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
              ABOUT / WHY ESAFE
            </span>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              gap: '40px',
              alignItems: 'flex-start'
            }}>
              <h2 style={{
                fontSize: '2.5rem',
                fontWeight: '800',
                color: 'var(--navy)',
                margin: 0,
                lineHeight: '1.2',
                fontFamily: 'var(--font-heading)'
              }}>
                Your Dedicated Business <span style={{ color: '#2563EB' }}>Growth</span> Partner
              </h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                <p style={{
                  fontSize: '1.05rem',
                  color: 'var(--text-secondary)',
                  lineHeight: '1.7',
                  margin: 0
                }}>
                  At ESafe Solutions, the "E" stands for Explore. We believe that true growth comes from exploring new strategies, technologies, and methodologies safely and reliably.
                </p>
                <p style={{
                  fontSize: '1.05rem',
                  color: 'var(--text-secondary)',
                  lineHeight: '1.7',
                  margin: 0
                }}>
                  As an end-to-end business partner, we operate six specialized services under one roof. Whether you are a startup taking your first steps or a growing SME, we provide the comprehensive tools and guidance you need without the guesswork.
                </p>
              </div>
            </div>
          </div>

          {/* Team cards */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '28px',
            margin: '60px 0'
          }}>
            <div className="glass-card" style={{
              padding: '40px 30px',
              textAlign: 'center',
              borderTop: '4px solid var(--navy)',
              position: 'relative'
            }}>
              <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: '#F4F6FB', color: '#2563EB', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2rem', margin: '0 auto 20px' }}>
                👤
              </div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: '800', color: 'var(--navy)', marginBottom: '6px' }}>M. Arshad</h3>
              <p style={{ fontSize: '0.9rem', color: '#2563EB', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Founder &amp; CEO</p>
            </div>

            <div className="glass-card" style={{
              padding: '40px 30px',
              textAlign: 'center',
              borderTop: '4px solid var(--navy)',
              position: 'relative'
            }}>
              <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: '#F4F6FB', color: '#2563EB', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2rem', margin: '0 auto 20px' }}>
                👤
              </div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: '800', color: 'var(--navy)', marginBottom: '6px' }}>M. Ikram</h3>
              <p style={{ fontSize: '0.9rem', color: '#2563EB', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Chief Operations Architect</p>
            </div>

            <div className="glass-card" style={{
              padding: '40px 30px',
              textAlign: 'center',
              borderTop: '4px solid var(--navy)',
              position: 'relative'
            }}>
              <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: '#F4F6FB', color: '#2563EB', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2rem', margin: '0 auto 20px' }}>
                👤
              </div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: '800', color: 'var(--navy)', marginBottom: '6px' }}>M. Mafaz</h3>
              <p style={{ fontSize: '0.9rem', color: '#2563EB', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Head of Technology &amp; R&amp;D</p>
            </div>
          </div>

          {/* Core values strip */}
          <div style={{
            background: '#F4F6FB',
            padding: '40px',
            borderRadius: '16px',
            border: '1px solid rgba(15,31,92,0.06)'
          }}>
            <h3 style={{ fontSize: '1.4rem', fontWeight: '800', color: 'var(--navy)', marginBottom: '24px', textAlign: 'center' }}>Our Core Pillars</h3>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
              gap: '20px'
            }}>
              {[
                { emoji: '🧭', label: 'Exploration' },
                { emoji: '🛡️', label: 'Safety' },
                { emoji: '💪', label: 'Empowerment' },
                { emoji: '🤝', label: 'Reliability' },
                { emoji: '🌍', label: 'Inclusivity' },
                { emoji: '💡', label: 'Innovation' }
              ].map((value, idx) => (
                <div key={idx} className="core-value-tile" style={{
                  background: '#FFFFFF',
                  padding: '20px',
                  borderRadius: '12px',
                  textAlign: 'center',
                  boxShadow: '0 2px 8px rgba(15,31,92,0.03)',
                  border: '1px solid rgba(15,31,92,0.05)',
                  cursor: 'pointer',
                  transition: 'background 0.3s, color 0.3s'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = '#2563EB';
                  e.currentTarget.style.color = '#FFFFFF';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = '#FFFFFF';
                  e.currentTarget.style.color = 'inherit';
                }}
                >
                  <div style={{ fontSize: '1.8rem', marginBottom: '8px' }}>{value.emoji}</div>
                  <div style={{ fontWeight: '700', fontSize: '0.95rem' }}>{value.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. SERVICES — 6 Divisions */}
      <section id="services" style={{
        background: '#F4F6FB',
        padding: '120px 0'
      }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '60px' }}>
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
              OUR EXPERTISE
            </span>
            <h2 style={{ fontSize: '2.5rem', fontWeight: '800', color: 'var(--navy)', fontFamily: 'var(--font-heading)' }}>
              Six Core Divisions. One Roof.
            </h2>
            <p style={{ color: 'var(--text-secondary)', maxWidth: '600px', margin: '16px auto 0 auto', fontSize: '1.05rem' }}>
              Everything your business needs to grow, consolidated into six expert divisions for a seamless partnership.
            </p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
            {[
              {
                num: '01',
                title: 'Business Labs - Strategy & Research',
                desc: 'Comprehensive business blueprints, SWOT analysis, and lead generation to build a solid foundation.',
                link: '/strategy',
                tags: ['Business Blueprint', 'Market Analysis', 'KPIs'],
                icon: '📊'
              },
              {
                num: '02',
                title: 'Evolve - Technology Solutions',
                desc: 'Custom POS systems, robust ERPs, Web Development, and Mobile apps tailored to your scale.',
                link: '/technology',
                tags: ['Web Dev', 'POS', 'ERP', 'Mobile Apps'],
                icon: '💻'
              },
              {
                num: '03',
                title: 'Envision - Marketing & Design',
                desc: 'Data-driven social media marketing, compelling video production, and unique brand identities.',
                link: '/envision',
                tags: ['Social Media', 'Branding', 'Video Ads'],
                icon: '🎨'
              },
              {
                num: '04',
                title: 'Elevate - HR Management',
                desc: 'Streamlined recruitment, corporate training, and modern HR management frameworks.',
                link: '/hr',
                tags: ['Recruitment', 'Training', 'Contracting'],
                icon: '👥'
              },
              {
                num: '05',
                title: 'Ensure - Finance Solutions',
                desc: 'Reliable bookkeeping, taxation advice, auditing, and strategic cash flow management.',
                link: '/finance',
                tags: ['Accounting', 'Taxation', 'Auditing'],
                icon: '📈'
              },
              {
                num: '06',
                title: 'Engage - Sales & Call Center',
                desc: 'Empathetic customer support and proactive outbound sales to drive conversion.',
                link: '/engage',
                tags: ['Outbound Sales', 'Call Center', 'Support'],
                icon: '📞'
              }
            ].map((service, idx) => (
              <div key={idx} className="service-card" style={{
                background: '#FFFFFF',
                borderRadius: '16px',
                padding: '32px 40px',
                border: '1px solid rgba(15,31,92,0.08)',
                borderLeft: '4px solid var(--primary-accent)',
                boxShadow: '0 4px 20px rgba(15,31,92,0.03)',
                position: 'relative',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '24px',
                flexWrap: 'wrap',
                cursor: 'pointer',
                transition: 'transform 0.3s, box-shadow 0.3s'
              }}>
                {/* Large Background number */}
                <span style={{
                  position: 'absolute',
                  right: '40px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  fontSize: '100px',
                  fontWeight: '900',
                  color: 'rgba(15, 31, 92, 0.04)',
                  zIndex: 0,
                  pointerEvents: 'none',
                  fontFamily: 'var(--font-heading)'
                }}>
                  {service.num}
                </span>

                <div style={{ display: 'flex', gap: '24px', alignItems: 'center', zIndex: 1 }}>
                  <div style={{ fontSize: '2.5rem' }}>{service.icon}</div>
                  <div>
                    <h3 style={{ fontSize: '1.4rem', fontWeight: '800', color: 'var(--navy)', marginBottom: '8px' }}>
                      {service.title}
                    </h3>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', margin: '0 0 12px 0', maxWidth: '600px' }}>
                      {service.desc}
                    </p>
                    <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                      {service.tags.map((t, i) => (
                        <span key={i} style={{ background: '#F4F6FB', color: '#2563EB', padding: '4px 10px', borderRadius: '4px', fontSize: '0.75rem', fontWeight: '600' }}>
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div style={{ zIndex: 1 }}>
                  <Link to={service.link} style={{
                    color: '#2563EB',
                    fontWeight: '700',
                    fontSize: '0.95rem',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '4px',
                    textDecoration: 'none'
                  }}>
                    Explore Division &rarr;
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. PRODUCTS — POS, ERP, SaaS */}
      <section id="products" style={{
        background: '#FFFFFF',
        padding: '120px 0'
      }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '60px' }}>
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
            <h2 style={{ fontSize: '2.5rem', fontWeight: '800', color: 'var(--navy)', fontFamily: 'var(--font-heading)' }}>
              Built to Optimize. Scaled to Perform.
            </h2>
            <p style={{ color: 'var(--text-secondary)', maxWidth: '600px', margin: '16px auto 0 auto', fontSize: '1.05rem' }}>
              Explore our core operating products engineered to streamline your front-end and back-end business systems.
            </p>
          </div>

          {/* 3x3 Products grid */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
            gap: '28px'
          }}>
            {[
              {
                title: 'Enterprise ERP',
                desc: 'Consolidate supply chain, accounting, and inventory into a single light-mode dashboard.',
                features: ['Multi-branch inventory control', 'Automated financial audits', 'Supply chain tracking'],
                type: 'ERP'
              },
              {
                title: 'Retail POS Systems',
                desc: 'Sleek checkout experiences engineered for hardware independence and lightning fast sync.',
                features: ['Real-time offline sync', 'Comprehensive tax invoicing', 'Customer loyalty engine'],
                type: 'POS'
              },
              {
                title: 'AI Customer Chatbot',
                desc: '24/7 client engagement automation with direct lead generation and multi-platform sync.',
                features: ['Natural language processing', 'Direct CRM lead push', 'WhatsApp/Web integration'],
                type: 'AI'
              },
              {
                title: 'LMS Academy Platform',
                desc: 'Empower corporate training with structured course creation and student progress modules.',
                features: ['Interactive quiz builder', 'Detailed analytics reports', 'Certification manager'],
                type: 'SaaS'
              },
              {
                title: 'School Management',
                desc: 'Digital campus operations linking teachers, parents, and administrative staff.',
                features: ['Fee management system', 'Attendance & grading portals', 'Time-table optimizer'],
                type: 'SaaS'
              },
              {
                title: 'Masjidh Insight Portal',
                desc: 'Modern community management linking masjid administration with donation tracking.',
                features: ['Donation & accounting auditing', 'Community announcement boards', 'Membership analytics'],
                type: 'SaaS'
              }
            ].map((product, idx) => (
              <div key={idx} className="glass-card" style={{
                padding: '36px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between'
              }}>
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                    <span style={{ fontSize: '0.75rem', fontWeight: '700', letterSpacing: '0.08em', color: '#2563EB', textTransform: 'uppercase' }}>
                      {product.type}
                    </span>
                    <span style={{ fontSize: '1.5rem' }}>
                      {product.type === 'ERP' ? '🏢' : product.type === 'POS' ? '🛒' : product.type === 'AI' ? '🤖' : '💻'}
                    </span>
                  </div>
                  <h3 style={{ fontSize: '1.35rem', fontWeight: '800', color: 'var(--navy)', marginBottom: '12px' }}>
                    {product.title}
                  </h3>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '20px', lineHeight: '1.6' }}>
                    {product.desc}
                  </p>
                  <ul style={{ padding: 0, margin: '0 0 24px 0', listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    {product.features.map((f, i) => (
                      <li key={i} style={{ fontSize: '0.85rem', color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <span style={{ color: '#10B981', fontWeight: '800' }}>✓</span>
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a href="#contact" className="btn-request-demo" style={{
                  background: 'var(--navy)',
                  color: '#FFFFFF',
                  padding: '10px 16px',
                  borderRadius: '6px',
                  fontWeight: '600',
                  fontSize: '0.85rem',
                  textAlign: 'center',
                  display: 'block',
                  textDecoration: 'none',
                  transition: 'background 0.3s'
                }}
                onMouseEnter={(e) => e.currentTarget.style.background = '#0A1540'}
                onMouseLeave={(e) => e.currentTarget.style.background = 'var(--navy)'}
                >
                  Request Demo
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. CLIENT / TESTIMONIALS SECTION */}
      <section id="testimonials" className="testimonials-section">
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
              Trusted by Sri Lanka's Most Ambitious Brands
            </h2>
            <p style={{ color: 'rgba(255,255,255,0.7)', maxWidth: '600px', margin: '16px auto 0 auto', fontSize: '1.05rem' }}>
              See how we've helped our partners transition into scalable, digital-first operations.
            </p>
          </div>

          {/* Client Logos Grid */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
            gap: '20px',
            alignItems: 'center',
            justifyItems: 'center',
            background: 'rgba(255, 255, 255, 0.03)',
            padding: '40px',
            borderRadius: '16px',
            border: '1px solid rgba(255, 255, 255, 0.08)',
            marginBottom: '60px'
          }}>
            {[
              { name: 'Vepay.io', hoverColor: '#2563EB' },
              { name: 'CBT.lk', hoverColor: '#10B981' },
              { name: 'Hadramout Premium', hoverColor: '#D97706' },
              { name: 'OSaka City', hoverColor: '#EF4444' },
              { name: 'Aayidhiya Bakers', hoverColor: '#F59E0B' },
              { name: 'Zony Spices', hoverColor: '#DC2626' },
              { name: 'iKing Clothings', hoverColor: '#8B5CF6' }
            ].map((logo, idx) => (
              <span key={idx} style={{
                fontSize: '1.2rem',
                fontWeight: '800',
                color: 'rgba(255, 255, 255, 0.4)',
                cursor: 'pointer',
                transition: 'color 0.3s, transform 0.3s'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = logo.hoverColor;
                e.currentTarget.style.transform = 'scale(1.08)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = 'rgba(255, 255, 255, 0.4)';
                e.currentTarget.style.transform = 'none';
              }}
              >
                {logo.name}
              </span>
            ))}
          </div>

          {/* Testimonial cards */}
          <div className="testimonials-grid">
            <div className="testimonial-card">
              <div style={{ color: '#F59E0B', marginBottom: '16px', fontSize: '1rem' }}>★★★★★</div>
              <p style={{ fontSize: '0.95rem', lineHeight: '1.7', opacity: 0.9, marginBottom: '24px', fontStyle: 'italic' }}>
                "They crafted the Business Blueprint that guides our operations. The custom technology stack and marketing campaign gave us an incredible launchpad."
              </p>
              <div style={{ borderTop: '1px solid rgba(255, 255, 255, 0.1)', paddingTop: '16px' }}>
                <h4 style={{ margin: 0, fontSize: '1rem', fontWeight: '700', color: 'var(--white)' }}>M. Ikram</h4>
                <span style={{ fontSize: '0.8rem', opacity: 0.6 }}>Co-Founder, CBT.lk</span>
              </div>
            </div>

            <div className="testimonial-card">
              <div style={{ color: '#F59E0B', marginBottom: '16px', fontSize: '1rem' }}>★★★★★</div>
              <p style={{ fontSize: '0.95rem', lineHeight: '1.7', opacity: 0.9, marginBottom: '24px', fontStyle: 'italic' }}>
                "Deep research and technical infrastructure essential for our global success. ESafe built our web gateways and payment APIs with maximum reliability."
              </p>
              <div style={{ borderTop: '1px solid rgba(255, 255, 255, 0.1)', paddingTop: '16px' }}>
                <h4 style={{ margin: 0, fontSize: '1rem', fontWeight: '700', color: 'var(--white)' }}>Mafaz Jaufer</h4>
                <span style={{ fontSize: '0.8rem', opacity: 0.6 }}>VP of Engineering, Vepay Inc (USA)</span>
              </div>
            </div>

            <div className="testimonial-card">
              <div style={{ color: '#F59E0B', marginBottom: '16px', fontSize: '1rem' }}>★★★★★</div>
              <p style={{ fontSize: '0.95rem', lineHeight: '1.7', opacity: 0.9, marginBottom: '24px', fontStyle: 'italic' }}>
                "Strategy and finance accounting under one roof saved us enormous time and resources. They are the most professional operators in Sri Lanka."
              </p>
              <div style={{ borderTop: '1px solid rgba(255, 255, 255, 0.1)', paddingTop: '16px' }}>
                <h4 style={{ margin: 0, fontSize: '1rem', fontWeight: '700', color: 'var(--white)' }}>Mohamed Farhan</h4>
                <span style={{ fontSize: '0.8rem', opacity: 0.6 }}>Managing Director, Services Co.</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. LEAD FORM + FRAPPE APPOINTMENT */}
      <section id="contact" style={{
        background: 'var(--bg-light)',
        padding: '120px 0'
      }}>
        <div className="container">
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '60px',
            alignItems: 'start'
          }}>
            {/* Left Column */}
            <div>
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
                CONNECT WITH US
              </span>
              <h2 style={{
                fontSize: '2.5rem',
                fontWeight: '800',
                color: 'var(--navy)',
                marginBottom: '20px',
                fontFamily: 'var(--font-heading)',
                lineHeight: '1.2'
              }}>
                Let's Start Your Journey
              </h2>
              <p style={{
                color: 'var(--text-secondary)',
                fontSize: '1.05rem',
                lineHeight: '1.7',
                marginBottom: '36px'
              }}>
                Ready to safely transform and grow your business? Reach out to us for a free consultation.
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '0.95rem', fontWeight: '600', color: 'var(--navy)' }}>
                  <span style={{ color: '#0EA5E9', fontWeight: '800' }}>✓</span>
                  <span>Free Consultation</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '0.95rem', fontWeight: '600', color: 'var(--navy)' }}>
                  <span style={{ color: '#0EA5E9', fontWeight: '800' }}>✓</span>
                  <span>24hr Expert Response</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '0.95rem', fontWeight: '600', color: 'var(--navy)' }}>
                  <span style={{ color: '#0EA5E9', fontWeight: '800' }}>✓</span>
                  <span>No Initial Lock-in Contract</span>
                </div>
              </div>
            </div>

            {/* Right Column: Frappe Lead Form */}
            <div className="glass-card" style={{
              padding: '40px',
              background: '#FFFFFF',
              border: '1px solid rgba(15, 31, 92, 0.10)',
              borderRadius: '12px',
              boxShadow: '0 8px 32px rgba(15, 31, 92, 0.05)'
            }}>
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  <label htmlFor="fname" style={{ fontSize: '0.85rem', fontWeight: '600', color: 'var(--navy)' }}>First Name</label>
                  <input
                    type="text"
                    id="fname"
                    placeholder="John"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    style={{
                      padding: '12px 16px',
                      borderRadius: '12px',
                      border: '1px solid rgba(15, 31, 92, 0.15)',
                      background: '#FFFFFF',
                      fontSize: '0.95rem',
                      outline: 'none',
                      transition: 'border-color 0.3s'
                    }}
                    onFocus={(e) => e.target.style.borderColor = '#2563EB'}
                    onBlur={(e) => e.target.style.borderColor = 'rgba(15, 31, 92, 0.15)'}
                  />
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  <label htmlFor="email" style={{ fontSize: '0.85rem', fontWeight: '600', color: 'var(--navy)' }}>Email Address</label>
                  <input
                    type="email"
                    id="email"
                    placeholder="john@company.com"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    style={{
                      padding: '12px 16px',
                      borderRadius: '12px',
                      border: '1px solid rgba(15, 31, 92, 0.15)',
                      background: '#FFFFFF',
                      fontSize: '0.95rem',
                      outline: 'none',
                      transition: 'border-color 0.3s'
                    }}
                    onFocus={(e) => e.target.style.borderColor = '#2563EB'}
                    onBlur={(e) => e.target.style.borderColor = 'rgba(15, 31, 92, 0.15)'}
                  />
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  <label htmlFor="company" style={{ fontSize: '0.85rem', fontWeight: '600', color: 'var(--navy)' }}>Company Name</label>
                  <input
                    type="text"
                    id="company"
                    placeholder="Your Business"
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    style={{
                      padding: '12px 16px',
                      borderRadius: '12px',
                      border: '1px solid rgba(15, 31, 92, 0.15)',
                      background: '#FFFFFF',
                      fontSize: '0.95rem',
                      outline: 'none',
                      transition: 'border-color 0.3s'
                    }}
                    onFocus={(e) => e.target.style.borderColor = '#2563EB'}
                    onBlur={(e) => e.target.style.borderColor = 'rgba(15, 31, 92, 0.15)'}
                  />
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  <label htmlFor="service" style={{ fontSize: '0.85rem', fontWeight: '600', color: 'var(--navy)' }}>Service Division</label>
                  <select
                    id="service"
                    value={formData.division}
                    onChange={(e) => setFormData({ ...formData, division: e.target.value })}
                    style={{
                      padding: '12px 16px',
                      borderRadius: '12px',
                      border: '1px solid rgba(15, 31, 92, 0.15)',
                      background: '#FFFFFF',
                      fontSize: '0.95rem',
                      outline: 'none',
                      cursor: 'pointer'
                    }}
                  >
                    <option>Business Labs - Strategy &amp; Research</option>
                    <option>Evolve - Technology Solutions</option>
                    <option>Envision - Marketing &amp; Design</option>
                    <option>Elevate - HR Management</option>
                    <option>Ensure - Finance Solutions</option>
                    <option>Engage - Sales &amp; Call Center</option>
                  </select>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  <label htmlFor="message" style={{ fontSize: '0.85rem', fontWeight: '600', color: 'var(--navy)' }}>Message</label>
                  <textarea
                    id="message"
                    placeholder="Tell us about your project..."
                    required
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    style={{
                      padding: '12px 16px',
                      borderRadius: '12px',
                      border: '1px solid rgba(15, 31, 92, 0.15)',
                      background: '#FFFFFF',
                      fontSize: '0.95rem',
                      outline: 'none',
                      resize: 'none',
                      transition: 'border-color 0.3s'
                    }}
                    onFocus={(e) => e.target.style.borderColor = '#2563EB'}
                    onBlur={(e) => e.target.style.borderColor = 'rgba(15, 31, 92, 0.15)'}
                  ></textarea>
                </div>

                <button type="submit" style={{
                  background: 'var(--navy)',
                  color: '#FFFFFF',
                  padding: '14px',
                  borderRadius: '12px',
                  fontWeight: '700',
                  fontSize: '1rem',
                  border: 'none',
                  cursor: 'pointer',
                  transition: 'background 0.3s'
                }}
                onMouseEnter={(e) => e.currentTarget.style.background = '#2563EB'}
                onMouseLeave={(e) => e.currentTarget.style.background = 'var(--navy)'}
                >
                  Send Message &rarr;
                </button>
              </form>

              {/* Success Toast */}
              {showToast && (
                <div style={{
                  marginTop: '20px',
                  padding: '12px 20px',
                  background: '#FFFFFF',
                  border: '1px solid rgba(15, 31, 92, 0.1)',
                  borderRadius: '50px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  boxShadow: '0 4px 16px rgba(15, 31, 92, 0.08)',
                  justifyContent: 'center'
                }}>
                  <span style={{ color: '#0ea5e9', fontWeight: '800' }}>✓</span>
                  <span style={{ fontSize: '0.9rem', color: 'var(--navy)', fontWeight: '600' }}>We'll reach you within 24 hours</span>
                </div>
              )}
            </div>
          </div>

          {/* Frappe Appointment Embed Wrapper */}
          <div className="frappe-appointment-wrapper" style={{
            marginTop: '80px',
            background: '#FFFFFF',
            borderRadius: '16px',
            border: '1px solid rgba(15,31,92,0.10)',
            padding: '40px',
            boxShadow: '0 4px 24px rgba(15,31,92,0.04)',
            textAlign: 'center'
          }}>
            <h3 style={{ fontSize: '1.5rem', fontWeight: '800', color: 'var(--navy)', marginBottom: '12px' }}>
              Prefer a Scheduled Call?
            </h3>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '30px', fontSize: '0.95rem' }}>
              Select a convenient slot directly in our team calendar below.
            </p>
            {/* Styled Calendar Container Mockup */}
            <div style={{
              border: '1px solid rgba(15, 31, 92, 0.08)',
              borderRadius: '12px',
              padding: '24px',
              background: '#F4F6FB',
              maxWidth: '640px',
              margin: '0 auto'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px', borderBottom: '1px solid rgba(15,31,92,0.08)', paddingBottom: '10px' }}>
                <span style={{ fontWeight: '700', color: 'var(--navy)', fontSize: '0.9rem' }}>June 2026</span>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <button style={{ padding: '4px 8px', background: '#FFFFFF', border: '1px solid rgba(15,31,92,0.1)', borderRadius: '4px', fontSize: '0.8rem' }}>&larr;</button>
                  <button style={{ padding: '4px 8px', background: '#FFFFFF', border: '1px solid rgba(15,31,92,0.1)', borderRadius: '4px', fontSize: '0.8rem' }}>&rarr;</button>
                </div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '8px', fontSize: '0.8rem', fontWeight: '600', color: 'var(--text-secondary)' }}>
                <span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span>
                {[...Array(30)].map((_, idx) => (
                  <span key={idx} style={{
                    padding: '8px',
                    background: idx === 25 ? '#2563EB' : '#FFFFFF',
                    color: idx === 25 ? '#FFFFFF' : 'var(--text-primary)',
                    borderRadius: '6px',
                    fontWeight: idx === 25 ? '700' : '500',
                    border: '1px solid rgba(15,31,92,0.04)',
                    cursor: 'pointer'
                  }}
                  onMouseEnter={(e) => { if (idx !== 25) e.currentTarget.style.background = '#EEF2FF' }}
                  onMouseLeave={(e) => { if (idx !== 25) e.currentTarget.style.background = '#FFFFFF' }}
                  onClick={() => alert(`Slot selected for June ${idx + 1}, 2026. Our consultant will contact you via email.`)}
                  >
                    {idx + 1}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </MainLayout>
  );
};

export default Home;
