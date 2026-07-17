import React from 'react';
import MainLayout from '../components/MainLayout';
import { Link } from 'react-router-dom';
import { Landmark, Users, HeartHandshake, CalendarClock } from 'lucide-react';

const MasjidhInsight = () => {
  return (
    <MainLayout>
      <div className="masjidh-page" style={{ background: '#FFFFFF', paddingTop: '100px' }}>
        <section style={{ padding: '80px 0', textAlign: 'center', background: '#F8FAFC' }}>
          <div className="container">
            <Landmark size={48} color="#2563EB" style={{ margin: '0 auto 20px auto' }} />
            <h1 style={{ fontSize: '3rem', fontWeight: '800', color: 'var(--navy)', marginBottom: '20px' }}>
              Masjidh Insight Portal
            </h1>
            <p style={{ fontSize: '1.15rem', color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto 30px auto' }}>
              Specialized community registry designed to manage memberships, transparently audit donations, and organize community events.
            </p>
            <Link to="/#contact" className="btn-cta-navy-solid" style={{ background: 'var(--navy)', color: '#FFFFFF', padding: '14px 28px', borderRadius: '8px', textDecoration: 'none' }}>
              Empower Your Community
            </Link>
          </div>
        </section>

        <section style={{ padding: '80px 0' }}>
          <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '40px' }}>
            <div style={{ padding: '30px', border: '1px solid #E2E8F0', borderRadius: '12px' }}>
              <Users size={32} color="#2563EB" style={{ marginBottom: '16px' }} />
              <h3 style={{ fontSize: '1.5rem', fontWeight: '800', marginBottom: '12px' }}>Member Directory</h3>
              <p style={{ color: 'var(--text-secondary)' }}>Maintain a secure, centralized database of community members, facilitating better communication and outreach.</p>
            </div>
            <div style={{ padding: '30px', border: '1px solid #E2E8F0', borderRadius: '12px' }}>
              <HeartHandshake size={32} color="#2563EB" style={{ marginBottom: '16px' }} />
              <h3 style={{ fontSize: '1.5rem', fontWeight: '800', marginBottom: '12px' }}>Donation Tracker</h3>
              <p style={{ color: 'var(--text-secondary)' }}>Provide complete transparency with digital contribution tracking, automated receipts, and fund allocation reports.</p>
            </div>
            <div style={{ padding: '30px', border: '1px solid #E2E8F0', borderRadius: '12px' }}>
              <CalendarClock size={32} color="#2563EB" style={{ marginBottom: '16px' }} />
              <h3 style={{ fontSize: '1.5rem', fontWeight: '800', marginBottom: '12px' }}>Program Planner</h3>
              <p style={{ color: 'var(--text-secondary)' }}>Schedule classes, manage event registrations, and broadcast important announcements to the congregation instantly.</p>
            </div>
          </div>
        </section>
      </div>
    </MainLayout>
  );
};

export default MasjidhInsight;
