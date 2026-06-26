import React from 'react';
import MainLayout from '../components/MainLayout';
import { Link } from 'react-router-dom';

const About = () => {
  return (
    <MainLayout>
      <div className="about-page" style={{ background: '#FFFFFF', paddingTop: '100px' }}>
        {/* Section Header */}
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
              WHO WE ARE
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
              Driven by <span style={{ color: '#2563EB' }}>Innovation</span> &amp; Trust
            </h1>
          </div>
        </section>

        {/* Company Story - Two Clean Columns */}
        <section style={{ padding: '40px 0 80px 0' }}>
          <div className="container">
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
              gap: '48px',
              alignItems: 'flex-start'
            }}>
              <div>
                <h3 style={{ fontSize: '1.5rem', fontWeight: '800', color: 'var(--navy)', marginBottom: '20px' }}>
                  Our Journey Since 2019
                </h3>
                <p style={{ fontSize: '1.05rem', color: 'var(--text-secondary)', lineHeight: '1.75', marginBottom: '20px' }}>
                  ESafe Solutions was founded in 2019 with a singular focus: to bridge the gap between complex enterprise operations and simple, secure technology. Over the years, we have grown into Sri Lanka's leading multidisciplinary business integrator.
                </p>
                <p style={{ fontSize: '1.05rem', color: 'var(--text-secondary)', lineHeight: '1.75' }}>
                  We believe that sustainable business growth requires a holistic approach. By bringing technology, strategy, marketing, finance, and human resource management under one professional roof, we eliminate vendor chaos and ensure seamless operational execution.
                </p>
              </div>
              <div>
                <h3 style={{ fontSize: '1.5rem', fontWeight: '800', color: 'var(--navy)', marginBottom: '20px' }}>
                  The "E" in ESafe stands for Explore
                </h3>
                <p style={{ fontSize: '1.05rem', color: 'var(--text-secondary)', lineHeight: '1.75', marginBottom: '20px' }}>
                  True innovation comes from exploring new boundaries. However, exploration must be balanced with safety and stability. We design and engineer architectures that allow businesses to explore new markets and digital opportunities securely.
                </p>
                <p style={{ fontSize: '1.05rem', color: 'var(--text-secondary)', lineHeight: '1.75' }}>
                  Whether you are a scaling startup or an established enterprise, our team of dedicated tech architects, financial strategists, and marketing specialists work in harmony to deploy solutions that drive real business conversion and long-term value.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Vision & Mission Grid */}
        <section style={{ padding: '80px 0', background: '#F4F6FB' }}>
          <div className="container">
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
              gap: '32px'
            }}>
              <div className="glass-card" style={{ padding: '50px 40px', background: '#FFFFFF' }}>
                <div style={{ width: '64px', height: '64px', borderRadius: '50%', background: '#EFF6FF', color: '#2563EB', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.8rem', marginBottom: '24px' }}>
                  👁️
                </div>
                <h2 style={{ fontSize: '1.8rem', fontWeight: '800', color: 'var(--navy)', marginBottom: '16px', fontFamily: 'var(--font-heading)' }}>
                  Our <span style={{ color: '#2563EB' }}>Vision</span>
                </h2>
                <p style={{ fontSize: '1rem', color: 'var(--text-secondary)', lineHeight: '1.7', margin: 0 }}>
                  To be the premier global catalyst for business transformation, seamlessly bridging the gap between ambitious ideas and technological reality, creating a future where every enterprise can thrive without limits.
                </p>
              </div>

              <div className="glass-card" style={{ padding: '50px 40px', background: '#FFFFFF' }}>
                <div style={{ width: '64px', height: '64px', borderRadius: '50%', background: '#EFF6FF', color: '#2563EB', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.8rem', marginBottom: '24px' }}>
                  🎯
                </div>
                <h2 style={{ fontSize: '1.8rem', fontWeight: '800', color: 'var(--navy)', marginBottom: '16px', fontFamily: 'var(--font-heading)' }}>
                  Our <span style={{ color: '#2563EB' }}>Mission</span>
                </h2>
                <p style={{ fontSize: '1rem', color: 'var(--text-secondary)', lineHeight: '1.7', margin: 0 }}>
                  To empower organizations with robust, end-to-end solutions spanning from engineering to marketing. We are committed to fostering growth, safety, and innovation by delivering unmatched expertise under one roof.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Team cards: White glass cards with avatar, name, title — navy top accent bar */}
        <section id="team" style={{ padding: '100px 0', background: '#FFFFFF' }}>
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
                OUR PEOPLE
              </span>
              <h2 style={{ fontSize: '2.5rem', fontWeight: '800', color: 'var(--navy)', fontFamily: 'var(--font-heading)' }}>
                Meet Our Team
              </h2>
              <p style={{ color: 'var(--text-secondary)', maxWidth: '600px', margin: '16px auto 0 auto', fontSize: '1.05rem' }}>
                The brilliant minds turning ambitious ideas into secure, high-performing reality.
              </p>
            </div>

            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: '32px'
            }}>
              <div className="glass-card" style={{
                padding: '40px 30px',
                textAlign: 'center',
                background: 'rgba(255,255,255,0.85)',
                borderTop: '4px solid var(--navy)',
                position: 'relative'
              }}>
                <div style={{ width: '90px', height: '90px', borderRadius: '50%', background: '#F4F6FB', color: '#2563EB', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2.2rem', margin: '0 auto 20px' }}>
                  👤
                </div>
                <h3 style={{ fontSize: '1.3rem', fontWeight: '800', color: 'var(--navy)', marginBottom: '6px' }}>M. Arshad</h3>
                <p style={{ fontSize: '0.9rem', color: '#2563EB', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.05em', margin: 0 }}>Founder &amp; CEO</p>
              </div>

              <div className="glass-card" style={{
                padding: '40px 30px',
                textAlign: 'center',
                background: 'rgba(255,255,255,0.85)',
                borderTop: '4px solid var(--navy)',
                position: 'relative'
              }}>
                <div style={{ width: '90px', height: '90px', borderRadius: '50%', background: '#F4F6FB', color: '#2563EB', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2.2rem', margin: '0 auto 20px' }}>
                  👤
                </div>
                <h3 style={{ fontSize: '1.3rem', fontWeight: '800', color: 'var(--navy)', marginBottom: '6px' }}>M. Ikram</h3>
                <p style={{ fontSize: '0.9rem', color: '#2563EB', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.05em', margin: 0 }}>Chief Operations Architect</p>
              </div>

              <div className="glass-card" style={{
                padding: '40px 30px',
                textAlign: 'center',
                background: 'rgba(255,255,255,0.85)',
                borderTop: '4px solid var(--navy)',
                position: 'relative'
              }}>
                <div style={{ width: '90px', height: '90px', borderRadius: '50%', background: '#F4F6FB', color: '#2563EB', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2.2rem', margin: '0 auto 20px' }}>
                  👤
                </div>
                <h3 style={{ fontSize: '1.3rem', fontWeight: '800', color: 'var(--navy)', marginBottom: '6px' }}>M. Mafaz</h3>
                <p style={{ fontSize: '0.9rem', color: '#2563EB', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.05em', margin: 0 }}>Head of Technology &amp; R&amp;D</p>
              </div>
            </div>
          </div>
        </section>

        {/* Core values: 6 icon tiles on cloud-grey background strip (#F4F6FB) — navy icon, electric blue on hover */}
        <section style={{ padding: '80px 0', background: '#F4F6FB' }}>
          <div className="container">
            <div style={{ textAlign: 'center', marginBottom: '50px' }}>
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
                OUR PILLARS
              </span>
              <h2 style={{ fontSize: '2.2rem', fontWeight: '800', color: 'var(--navy)', fontFamily: 'var(--font-heading)' }}>
                The Values That Drive Us
              </h2>
            </div>

            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: '24px'
            }}>
              {[
                { emoji: '🧭', title: 'Exploration', desc: 'Always searching for better, faster, and more sustainable methods to drive business growth.' },
                { emoji: '🛡️', title: 'Safety', desc: 'Ensuring absolute technical security, financial compliance, and operational stability.' },
                { emoji: '💪', title: 'Empowerment', desc: 'Giving our partners the exact insights and systems they need to run independently.' },
                { emoji: '🤝', title: 'Reliability', desc: 'A multi-disciplinary corporate partner you can count on for consistent delivery.' },
                { emoji: '🌍', title: 'Inclusivity', desc: 'Building systems that serve diverse users and support our local communities.' },
                { emoji: '💡', title: 'Innovation', desc: 'Deploying custom AI, automation, and state-of-the-art software systems.' }
              ].map((val, idx) => (
                <div key={idx} className="glass-card core-pillar-tile" style={{
                  padding: '32px',
                  background: '#FFFFFF',
                  border: '1px solid rgba(15,31,92,0.06)',
                  cursor: 'pointer',
                  transition: 'background 0.3s, color 0.3s, transform 0.3s'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = '#2563EB';
                  e.currentTarget.style.color = '#FFFFFF';
                  const desc = e.currentTarget.querySelector('.pillar-desc');
                  if (desc) desc.style.color = 'rgba(255,255,255,0.85)';
                  const icon = e.currentTarget.querySelector('.pillar-icon');
                  if (icon) icon.style.background = 'rgba(255,255,255,0.15)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = '#FFFFFF';
                  e.currentTarget.style.color = 'inherit';
                  const desc = e.currentTarget.querySelector('.pillar-desc');
                  if (desc) desc.style.color = 'var(--text-secondary)';
                  const icon = e.currentTarget.querySelector('.pillar-icon');
                  if (icon) icon.style.background = '#F4F6FB';
                }}
                >
                  <div className="pillar-icon" style={{
                    width: '50px',
                    height: '50px',
                    borderRadius: '8px',
                    background: '#F4F6FB',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '1.5rem',
                    marginBottom: '20px',
                    transition: 'background 0.3s'
                  }}>
                    {val.emoji}
                  </div>
                  <h4 style={{ fontSize: '1.2rem', fontWeight: '800', color: 'inherit', marginBottom: '10px' }}>
                    {val.title}
                  </h4>
                  <p className="pillar-desc" style={{
                    fontSize: '0.9rem',
                    color: 'var(--text-secondary)',
                    lineHeight: '1.6',
                    margin: 0,
                    transition: 'color 0.3s'
                  }}>
                    {val.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Banner */}
        <section className="cta-banner" style={{ padding: '100px 0', background: 'var(--navy)', color: '#FFFFFF', textAlign: 'center' }}>
          <div className="container">
            <h2 className="cta-title" style={{ fontSize: '2.5rem', fontWeight: '800', color: '#FFFFFF', marginBottom: '20px' }}>
              Want to Join Our Team?
            </h2>
            <p className="cta-desc" style={{ color: 'rgba(255,255,255,0.7)', maxWidth: '600px', margin: '0 auto 30px auto', fontSize: '1.05rem' }}>
              We are always looking for passionate engineers, digital designers, and operational strategists.
            </p>
            <div className="cta-buttons">
              <Link to="/careers" className="btn btn-primary" style={{ background: '#2563EB', color: '#FFFFFF', padding: '12px 24px', borderRadius: '6px', fontWeight: '600', textDecoration: 'none' }}>
                Explore Careers &rarr;
              </Link>
            </div>
          </div>
        </section>
      </div>
    </MainLayout>
  );
};

export default About;
