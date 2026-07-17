import React from 'react';
import MainLayout from '../components/MainLayout';
import { Link } from 'react-router-dom';
import { GraduationCap, FileText, CreditCard, Users } from 'lucide-react';

const SchoolManagement = () => {
  return (
    <MainLayout>
      <div className="school-page" style={{ background: '#FFFFFF', paddingTop: '100px' }}>
        <section style={{ padding: '80px 0', textAlign: 'center', background: '#F8FAFC' }}>
          <div className="container">
            <GraduationCap size={48} color="#2563EB" style={{ margin: '0 auto 20px auto' }} />
            <h1 style={{ fontSize: '3rem', fontWeight: '800', color: 'var(--navy)', marginBottom: '20px' }}>
              School Management System
            </h1>
            <p style={{ fontSize: '1.15rem', color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto 30px auto' }}>
              Integrated administrative portals for streamlined admissions, digital fee collection, and comprehensive academic reporting.
            </p>
            <Link to="/#contact" className="btn-cta-navy-solid" style={{ background: 'var(--navy)', color: '#FFFFFF', padding: '14px 28px', borderRadius: '8px', textDecoration: 'none' }}>
              Digitize Your Campus
            </Link>
          </div>
        </section>

        <section style={{ padding: '80px 0' }}>
          <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '40px' }}>
            <div style={{ padding: '30px', border: '1px solid #E2E8F0', borderRadius: '12px' }}>
              <Users size={32} color="#2563EB" style={{ marginBottom: '16px' }} />
              <h3 style={{ fontSize: '1.5rem', fontWeight: '800', marginBottom: '12px' }}>Admissions Portal</h3>
              <p style={{ color: 'var(--text-secondary)' }}>Manage the entire student intake process digitally, from initial application forms to final enrollment approval.</p>
            </div>
            <div style={{ padding: '30px', border: '1px solid #E2E8F0', borderRadius: '12px' }}>
              <FileText size={32} color="#2563EB" style={{ marginBottom: '16px' }} />
              <h3 style={{ fontSize: '1.5rem', fontWeight: '800', marginBottom: '12px' }}>Grading & Reports</h3>
              <p style={{ color: 'var(--text-secondary)' }}>Allow teachers to input grades securely, and automatically generate beautifully formatted digital report cards for parents.</p>
            </div>
            <div style={{ padding: '30px', border: '1px solid #E2E8F0', borderRadius: '12px' }}>
              <CreditCard size={32} color="#2563EB" style={{ marginBottom: '16px' }} />
              <h3 style={{ fontSize: '1.5rem', fontWeight: '800', marginBottom: '12px' }}>Fee Collections</h3>
              <p style={{ color: 'var(--text-secondary)' }}>Automate fee reminders, process online payments securely, and track outstanding balances in real-time.</p>
            </div>
          </div>
        </section>
      </div>
    </MainLayout>
  );
};

export default SchoolManagement;
