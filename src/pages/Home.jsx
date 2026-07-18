import React, { useState } from 'react';
import MainLayout from '../components/MainLayout';
import { Link } from 'react-router-dom';
import { Compass, ShieldCheck, Zap, Handshake, Globe, Lightbulb, Building2, CalendarDays, Check } from 'lucide-react';
import ServiceConstellation from '../components/ServiceConstellation';
import vepayLogo from '../assets/ClientsLogo/vepay logo.png';
import cbtLogo from '../assets/ClientsLogo/CBT logo.png';
import imgStrategy from '../assets/Services images/Business Consultation.jpg';
import imgPos from '../assets/Services images/happy-waiter-talking-female-customer-writing-her-order-digital-tablet-bar.jpg';
import imgMarketing from '../assets/Services images/marketing_design_human.png';
import imgChatbot from '../assets/Services images/ai_chatbot_human.png';
import imgSchool from '../assets/Services images/school_mgmt_bg.png';
import imgMasjid from '../assets/Services images/masjid_system_human.png';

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
        overflowX: 'clip'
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
          <div className="hero-grid-split" style={{ display: 'flex', flexWrap: 'wrap', gap: '60px', alignItems: 'center' }}>
            {/* Left Column (60% width) */}
            <div className="hero-left-col" style={{ flex: '1 1 min(540px, 100%)' }}>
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
                fontSize: 'clamp(1rem, 1.3vw, 1.3rem)',
                color: 'var(--text-secondary)',
                marginBottom: '36px',
                lineHeight: '1.5',
                fontWeight: '400',
                fontFamily: 'var(--font-body)',
                maxWidth: '540px',
                width: '100%'
              }}>
                End-to-end business solutions under one roof.
              </p>

              <div className="hero-cta-buttons-strip">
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

            </div>

            {/* Right Column (Interactive Visual) */}
            <div className="hero-right-col" style={{
              flex: '1 1 400px',
              display: 'flex',
              flexDirection: 'column',
              position: 'relative',
              height: '420px',
              justifyContent: 'center',
              alignItems: 'center'
            }}>
              {/* Decorative background glow behind panels */}
              <div style={{
                position: 'absolute',
                width: '280px',
                height: '280px',
                background: 'radial-gradient(circle, rgba(37, 99, 235, 0.12) 0%, transparent 70%)',
                filter: 'blur(50px)',
                zIndex: 0,
                pointerEvents: 'none'
              }} />

              {/* Floating Panel 1 (Strategy & Growth) */}
              <div className="float-panel-1" style={{
                position: 'absolute',
                top: '20px',
                left: '20px',
                background: 'rgba(255, 255, 255, 0.85)',
                backdropFilter: 'blur(16px)',
                border: '1px solid rgba(15, 31, 92, 0.08)',
                borderRadius: '16px',
                padding: '24px',
                width: '280px',
                zIndex: 2,
                transition: 'all 0.3s'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-5px) scale(1.02) rotate(4deg)';
                e.currentTarget.style.boxShadow = '0 20px 40px rgba(15, 31, 92, 0.18)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'none';
                e.currentTarget.style.boxShadow = '';
              }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                  <span style={{ fontSize: '0.75rem', fontWeight: '700', color: '#2563EB', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Enterprise Growth</span>
                  <span style={{ width: '8px', height: '8px', background: '#10B981', borderRadius: '50%' }} />
                </div>
                <div style={{ fontSize: '1.8rem', fontWeight: '800', color: 'var(--navy)', marginBottom: '4px' }}>+148%</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: '500' }}>Sales Conversion Increase</div>
                
                {/* Mini chart visual */}
                <div style={{ display: 'flex', alignItems: 'flex-end', gap: '6px', height: '60px', marginTop: '16px' }}>
                  <div style={{ height: '30%', width: '100%', background: 'rgba(37,99,235,0.1)', borderRadius: '4px' }} />
                  <div style={{ height: '45%', width: '100%', background: 'rgba(37,99,235,0.2)', borderRadius: '4px' }} />
                  <div style={{ height: '35%', width: '100%', background: 'rgba(37,99,235,0.15)', borderRadius: '4px' }} />
                  <div style={{ height: '60%', width: '100%', background: 'rgba(37,99,235,0.4)', borderRadius: '4px' }} />
                  <div style={{ height: '50%', width: '100%', background: 'rgba(37,99,235,0.3)', borderRadius: '4px' }} />
                  <div style={{ height: '85%', width: '100%', background: 'var(--electric-blue)', borderRadius: '4px' }} />
                </div>
              </div>

              {/* Floating Panel 2 (Security & Performance) */}
              <div className="float-panel-2" style={{
                position: 'absolute',
                bottom: '40px',
                right: '20px',
                background: 'var(--navy)',
                color: 'white',
                borderRadius: '16px',
                padding: '24px',
                width: '280px',
                zIndex: 3,
                transition: 'all 0.3s'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-5px) scale(1.02) rotate(-3deg)';
                e.currentTarget.style.boxShadow = '0 20px 40px rgba(0,0,0,0.3)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'none';
                e.currentTarget.style.boxShadow = '';
              }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
                  <div style={{ background: 'rgba(255,255,255,0.1)', width: '32px', height: '32px', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <ShieldCheck size={18} color="#38BDF8" />
                  </div>
                  <div>
                    <div style={{ fontSize: '0.85rem', fontWeight: '700' }}>Cloud Security</div>
                    <div style={{ fontSize: '0.65rem', color: 'rgba(255,255,255,0.5)' }}>ISO certified framework</div>
                  </div>
                </div>
                
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.8rem', padding: '8px 0', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
                  <span style={{ color: 'rgba(255,255,255,0.6)' }}>Uptime Guarantee</span>
                  <span style={{ fontWeight: '700', color: '#38BDF8' }}>99.99%</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.8rem', padding: '8px 0' }}>
                  <span style={{ color: 'rgba(255,255,255,0.6)' }}>SSL Encryption</span>
                  <span style={{ fontWeight: '700', color: '#10B981' }}>Active</span>
                </div>
              </div>
            </div>
          </div>

          {/* Client Logo Strip DIRECTLY below Grid */}
          <div className="hero-client-strip" style={{
            marginTop: '60px',
            borderTop: '1px solid rgba(15, 31, 92, 0.08)',
            paddingTop: '28px'
          }}>
            <div style={{
              fontSize: '0.75rem',
              fontWeight: '700',
              letterSpacing: '0.08em',
              color: 'var(--text-secondary)',
              marginBottom: '16px',
              textTransform: 'uppercase',
              textAlign: 'center'
            }}>
              Trusted By
            </div>
            <div className="logo-marquee-wrapper">
              <div className="logo-marquee-content">
                {/* First set of logos */}
                {[
                  { name: 'Vepay.io', src: vepayLogo, color: '#2563EB' },
                  { name: 'CBT.lk', src: cbtLogo, color: '#10B981' },
                  { name: 'Hadramout Premium', color: '#D97706' },
                  { name: 'OSaka City', color: '#EF4444' },
                  { name: 'Aayidhiya Bakers', color: '#F59E0B' },
                  { name: 'Zony Spices', color: '#DC2626' },
                  { name: 'iKing Clothings', color: '#8B5CF6' }
                ].map((client, i) => (
                  client.src ? (
                    <img key={`logo-1-${i}`} src={client.src} alt={client.name} className="marquee-logo-img" title={client.name} />
                  ) : (
                    <span key={`text-1-${i}`} className="marquee-logo-item" style={{ fontSize: '1.05rem', fontWeight: '800', color: 'rgba(15,31,92,0.4)', transition: 'color 0.3s', cursor: 'pointer', whiteSpace: 'nowrap' }} onMouseEnter={(e) => e.currentTarget.style.color = client.color} onMouseLeave={(e) => e.currentTarget.style.color = 'rgba(15,31,92,0.4)'}>{client.name}</span>
                  )
                ))}
                {/* Second duplicated set of logos for infinite scroll */}
                {[
                  { name: 'Vepay.io', src: vepayLogo, color: '#2563EB' },
                  { name: 'CBT.lk', src: cbtLogo, color: '#10B981' },
                  { name: 'Hadramout Premium', color: '#D97706' },
                  { name: 'OSaka City', color: '#EF4444' },
                  { name: 'Aayidhiya Bakers', color: '#F59E0B' },
                  { name: 'Zony Spices', color: '#DC2626' },
                  { name: 'iKing Clothings', color: '#8B5CF6' }
                ].map((client, i) => (
                  client.src ? (
                    <img key={`logo-2-${i}`} src={client.src} alt={client.name} className="marquee-logo-img" title={client.name} />
                  ) : (
                    <span key={`text-2-${i}`} className="marquee-logo-item" style={{ fontSize: '1.05rem', fontWeight: '800', color: 'rgba(15,31,92,0.4)', transition: 'color 0.3s', cursor: 'pointer', whiteSpace: 'nowrap' }} onMouseEnter={(e) => e.currentTarget.style.color = client.color} onMouseLeave={(e) => e.currentTarget.style.color = 'rgba(15,31,92,0.4)'}>{client.name}</span>
                  )
                ))}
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
              <Building2 size={18} color="#2563EB" />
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
              <CalendarDays size={18} color="#2563EB" />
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
              <Globe size={18} color="#2563EB" />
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
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(300px, 100%), 1fr))',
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
                { icon: <Compass size={36} strokeWidth={1.5} />, label: 'Exploration' },
                { icon: <ShieldCheck size={36} strokeWidth={1.5} />, label: 'Safety' },
                { icon: <Zap size={36} strokeWidth={1.5} />, label: 'Empowerment' },
                { icon: <Handshake size={36} strokeWidth={1.5} />, label: 'Reliability' },
                { icon: <Globe size={36} strokeWidth={1.5} />, label: 'Inclusivity' },
                { icon: <Lightbulb size={36} strokeWidth={1.5} />, label: 'Innovation' }
              ].map((value, idx) => (
                <div key={idx} className="core-value-tile" style={{
                  background: '#FFFFFF',
                  padding: '20px',
                  borderRadius: '12px',
                  textAlign: 'center',
                  boxShadow: '0 2px 8px rgba(15,31,92,0.03)',
                  border: '1px solid rgba(15,31,92,0.05)',
                  cursor: 'pointer',
                  transition: 'background 0.3s, color 0.3s',
                  color: 'var(--navy)'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = '#2563EB';
                  e.currentTarget.style.color = '#FFFFFF';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = '#FFFFFF';
                  e.currentTarget.style.color = 'var(--navy)';
                }}
                >
                  <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '12px', color: 'inherit' }}>
                    {value.icon}
                  </div>
                  <div style={{ fontWeight: '700', fontSize: '0.95rem' }}>{value.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. SERVICES — Interactive Constellation */}
      <ServiceConstellation />

      {/* 4. PRODUCTS & SOLUTIONS — VeFund Flip Cards */}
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

          <div className="vefund-grid">
            {[
              {
                title: 'Smart POS System',
                brand: 'ESafe POS',
                desc: 'All-in-one terminal and inventory management for retail and restaurants.',
                features: ['Offline transaction syncing', 'Real-time inventory deduction', 'Employee shift tracking', 'Works on iOS, Android & Windows'],
                type: 'STOREFRONT',
                image: imgPos,
                isImageCard: true
              },
              {
                title: 'Enterprise ERP',
                brand: 'ESafe Core',
                desc: 'Consolidate supply chain, accounting, and inventory into a single dashboard.',
                features: ['Multi-branch inventory control', 'Automated financial audits', 'Supply chain tracking', 'Payroll integration'],
                type: 'BACK OFFICE',
                image: imgStrategy,
                isImageCard: true
              },
              {
                title: 'Marketing & Design',
                brand: 'Envision',
                desc: 'Data-driven campaigns and stunning visuals to elevate your brand presence.',
                features: ['Social media management', 'Brand identity creation', 'Video production', 'Lead generation campaigns'],
                type: 'GROWTH',
                image: imgMarketing,
                isImageCard: true
              },
              {
                title: 'AI Chatbot Agent',
                brand: 'ESafe AI',
                desc: 'Automate 24/7 customer support and lead qualification across WhatsApp and Web.',
                features: ['Natural language processing', 'WhatsApp API integration', 'Automated ticket creation', 'Seamless human handoff'],
                type: 'AUTOMATION',
                image: imgChatbot,
                isImageCard: true
              },
              {
                title: 'School Management',
                brand: 'EduLink',
                desc: 'Digital campus operations linking teachers, parents, and administrative staff.',
                features: ['Fee management system', 'Attendance & grading portals', 'Time-table optimizer', 'Parent-teacher chat'],
                type: 'SAAS',
                image: imgSchool,
                isImageCard: true
              },
              {
                title: 'Masjidh System',
                brand: 'Community Core',
                desc: 'Modern community management linking administration with donation tracking.',
                features: ['Donation & accounting auditing', 'Community announcement boards', 'Membership analytics', 'Event scheduling'],
                type: 'SAAS',
                image: imgMasjid,
                isImageCard: true
              }
            ].map((product, idx) => (
              <div key={idx} className="vefund-card-container">
                <div className="vefund-card-inner">
                  
                  {/* FRONT OF CARD */}
                  <div className={`vefund-card-front ${product.isImageCard ? 'has-image' : ''}`} style={!product.isImageCard ? { background: '#FFFFFF', border: '1px solid rgba(15,31,92,0.1)' } : {}}>
                    {product.isImageCard && (
                      <img src={product.image} alt={product.title} className="vefund-bg-img" />
                    )}
                    <div className="vefund-card-content">
                      {product.isImageCard ? (
                        <div className="vefund-pill">
                          <div className="vefund-pill-dot"></div>
                          {product.type}
                        </div>
                      ) : (
                        <div className="vefund-pill light">
                          <div className="vefund-pill-dot"></div>
                          {product.type}
                        </div>
                      )}
                      <h3 className="vefund-title" style={!product.isImageCard ? { color: 'var(--navy)' } : {}}>
                        {product.title}
                      </h3>
                      <div className="vefund-subtitle">
                        {product.brand}
                      </div>
                      <p className="vefund-desc" style={!product.isImageCard ? { color: 'var(--text-secondary)' } : {}}>
                        {product.desc}
                      </p>
                    </div>
                  </div>

                  {/* BACK OF CARD (CRITERIA & DETAILS) */}
                  <div className="vefund-card-back">
                    <div className="vefund-back-header">
                      CRITERIA & DETAILS
                    </div>
                    <div className="vefund-checklist">
                      {product.features.map((feature, fIdx) => (
                        <div key={fIdx} className="vefund-check-item">
                          <div className="vefund-check-icon">
                            <Check size={12} strokeWidth={3} />
                          </div>
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>
                    <Link to="/contact" className="vefund-btn">
                      LEARN MORE
                    </Link>
                  </div>

                </div>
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
            <h2 style={{ fontSize: '2.5rem', fontWeight: '800', color: 'var(--navy)', fontFamily: 'var(--font-heading)' }}>
              Trusted by Sri Lanka's Most Ambitious Brands
            </h2>
            <p style={{ color: 'var(--text-secondary)', maxWidth: '600px', margin: '16px auto 0 auto', fontSize: '1.05rem' }}>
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
            background: '#FFFFFF',
            padding: '40px',
            borderRadius: '16px',
            border: '1px solid rgba(15, 31, 92, 0.06)',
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
                color: 'rgba(15, 31, 92, 0.4)',
                cursor: 'pointer',
                transition: 'color 0.3s, transform 0.3s'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = logo.hoverColor;
                e.currentTarget.style.transform = 'scale(1.08)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = 'rgba(15, 31, 92, 0.4)';
                e.currentTarget.style.transform = 'none';
              }}
              >
                {logo.name}
              </span>
            ))}
          </div>

          {/* Testimonial cards */}
          <div className="testimonials-grid">
            <div className="glass-card" style={{ padding: '38px 32px' }}>
              <div style={{ color: '#F59E0B', marginBottom: '16px', fontSize: '1rem' }}>★★★★★</div>
              <p style={{ fontSize: '0.95rem', lineHeight: '1.7', color: 'var(--text-secondary)', marginBottom: '24px', fontStyle: 'italic' }}>
                "They crafted the Business Blueprint that guides our operations. The custom technology stack and marketing campaign gave us an incredible launchpad."
              </p>
              <div style={{ borderTop: '1px solid rgba(15, 31, 92, 0.1)', paddingTop: '16px' }}>
                <h4 style={{ margin: 0, fontSize: '1rem', fontWeight: '700', color: 'var(--navy)' }}>M. Ikram</h4>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Co-Founder, CBT.lk</span>
              </div>
            </div>

            <div className="glass-card" style={{ padding: '38px 32px' }}>
              <div style={{ color: '#F59E0B', marginBottom: '16px', fontSize: '1rem' }}>★★★★★</div>
              <p style={{ fontSize: '0.95rem', lineHeight: '1.7', color: 'var(--text-secondary)', marginBottom: '24px', fontStyle: 'italic' }}>
                "Deep research and technical infrastructure essential for our global success. ESafe built our web gateways and payment APIs with maximum reliability."
              </p>
              <div style={{ borderTop: '1px solid rgba(15, 31, 92, 0.1)', paddingTop: '16px' }}>
                <h4 style={{ margin: 0, fontSize: '1rem', fontWeight: '700', color: 'var(--navy)' }}>Mafaz Jaufer</h4>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>VP of Engineering, Vepay Inc (USA)</span>
              </div>
            </div>

            <div className="glass-card" style={{ padding: '38px 32px' }}>
              <div style={{ color: '#F59E0B', marginBottom: '16px', fontSize: '1rem' }}>★★★★★</div>
              <p style={{ fontSize: '0.95rem', lineHeight: '1.7', color: 'var(--text-secondary)', marginBottom: '24px', fontStyle: 'italic' }}>
                "Strategy and finance accounting under one roof saved us enormous time and resources. They are the most professional operators in Sri Lanka."
              </p>
              <div style={{ borderTop: '1px solid rgba(15, 31, 92, 0.1)', paddingTop: '16px' }}>
                <h4 style={{ margin: 0, fontSize: '1rem', fontWeight: '700', color: 'var(--navy)' }}>Mohamed Farhan</h4>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Managing Director, Services Co.</span>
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
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(320px, 100%), 1fr))',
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
