import React from 'react';
import MainLayout from '../components/MainLayout';
import { Link } from 'react-router-dom';

const WhoWeAre = () => {
  return (
    <MainLayout>
      <div className="who-we-are-page" style={{ background: '#FFFFFF', paddingTop: '100px' }}>
        {/* Header Section */}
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
              WHO WE ARE
            </span>
            <h1 style={{
              fontSize: 'clamp(2.5rem, 4.5vw, 3.8rem)',
              fontWeight: '800',
              color: 'var(--navy)',
              fontFamily: 'var(--font-heading)',
              lineHeight: '1.1',
              marginBottom: '20px',
              maxWidth: '800px',
              margin: '0 auto'
            }}>
              Multidisciplinary <span style={{ color: '#2563EB' }}>Business Integrators</span>
            </h1>
            <p style={{
              fontSize: '1.15rem',
              color: 'var(--text-secondary)',
              maxWidth: '600px',
              lineHeight: '1.6',
              margin: '20px auto 0 auto'
            }}>
              Bringing together software engineering, strategic operations management, corporate finance, and brand design under a single professional roof.
            </p>
          </div>
        </section>

        {/* Portal Directory Grid */}
        <section style={{ padding: '40px 0 100px 0', background: '#F4F6FB' }}>
          <div className="container">
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
              gap: '28px'
            }}>
              {[
                {
                  title: 'Company Profile',
                  desc: 'Discover the history of ESafe Solutions, our growth as Sri Lanka\'s leading integrator, and our vision to empower modern companies.',
                  link: '/about',
                  btn: 'Read Our Story',
                  icon: '🏢'
                },
                {
                  title: 'Our Leadership',
                  desc: 'Meet the management group, tech architects, and strategic consultants leading our multidisciplinary engineering teams.',
                  link: '/about#team',
                  btn: 'Meet the Leadership',
                  icon: '👥'
                },
                {
                  title: 'Core Values',
                  desc: 'Read about the operating principles that dictate our engineering architectures, system security, and client relations.',
                  link: '/about#values',
                  btn: 'Explore Our Values',
                  icon: '🧭'
                },
                {
                  title: 'Careers & Culture',
                  desc: 'Explore open jobs, intern programs, corporate coaching options, and what it takes to join our rapid-delivery teams.',
                  link: '/careers',
                  btn: 'Join Our Team',
                  icon: '💼'
                },
                {
                  title: 'Community & Forums',
                  desc: 'Explore ESafe Forums, meetups, open-source code sharing, and tech support threads hosted by our developer community.',
                  link: '/community',
                  btn: 'Visit Community',
                  icon: '💬'
                },
                {
                  title: 'Clients & Partners',
                  desc: 'Browse our client testimonials, strategic alliances, and success stories from companies scaled securely by ESafe.',
                  link: '/clients',
                  btn: 'View Partners',
                  icon: '🛡️'
                },
                {
                  title: 'ESafe Insights Blog',
                  desc: 'Explore ESafe\'s tech insights, security deep-dives, business strategy blogs, and engineering culture.',
                  link: '/blog',
                  btn: 'Read Insights',
                  icon: '📚'
                }
              ].map((card, idx) => (
                <div key={idx} className="glass-card" style={{
                  padding: '36px',
                  background: '#FFFFFF',
                  border: '1px solid rgba(15,31,92,0.06)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  transition: 'transform 0.3s, border-color 0.3s, box-shadow 0.3s'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = '#2563EB';
                  e.currentTarget.style.transform = 'translateY(-4px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'rgba(15,31,92,0.06)';
                  e.currentTarget.style.transform = 'none';
                }}
                >
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                      <span style={{ fontSize: '1.8rem' }}>{card.icon}</span>
                    </div>
                    <h3 style={{ fontSize: '1.35rem', fontWeight: '800', color: 'var(--navy)', marginBottom: '12px' }}>
                      {card.title}
                    </h3>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: '1.6', marginBottom: '24px' }}>
                      {card.desc}
                    </p>
                  </div>
                  <Link to={card.link} style={{
                    color: '#2563EB',
                    fontWeight: '700',
                    fontSize: '0.95rem',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    textDecoration: 'none'
                  }}>
                    {card.btn} &rarr;
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </MainLayout>
  );
};

export default WhoWeAre;
