import React from 'react';
import MainLayout from '../components/MainLayout';
import { Link } from 'react-router-dom';
import { BookOpen, Video, Users, FileCheck } from 'lucide-react';

const LmsPlatform = () => {
  return (
    <MainLayout>
      <div className="lms-page" style={{ background: '#FFFFFF', paddingTop: '100px' }}>
        <section style={{ padding: '80px 0', textAlign: 'center', background: '#F8FAFC' }}>
          <div className="container">
            <BookOpen size={48} color="#2563EB" style={{ margin: '0 auto 20px auto' }} />
            <h1 style={{ fontSize: '3rem', fontWeight: '800', color: 'var(--navy)', marginBottom: '20px' }}>
              LMS Academy Platform
            </h1>
            <p style={{ fontSize: '1.15rem', color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto 30px auto' }}>
              A powerful eLearning ecosystem for structured online classrooms, comprehensive student progress tracking, and automated certification.
            </p>
            <Link to="/#contact" className="btn-cta-navy-solid" style={{ background: 'var(--navy)', color: '#FFFFFF', padding: '14px 28px', borderRadius: '8px', textDecoration: 'none' }}>
              Start Teaching Online
            </Link>
          </div>
        </section>

        <section style={{ padding: '80px 0' }}>
          <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '40px' }}>
            <div style={{ padding: '30px', border: '1px solid #E2E8F0', borderRadius: '12px' }}>
              <Video size={32} color="#2563EB" style={{ marginBottom: '16px' }} />
              <h3 style={{ fontSize: '1.5rem', fontWeight: '800', marginBottom: '12px' }}>Course Creation</h3>
              <p style={{ color: 'var(--text-secondary)' }}>Easily drag-and-drop video modules, PDFs, and rich-text assignments to build engaging curricula.</p>
            </div>
            <div style={{ padding: '30px', border: '1px solid #E2E8F0', borderRadius: '12px' }}>
              <Users size={32} color="#2563EB" style={{ marginBottom: '16px' }} />
              <h3 style={{ fontSize: '1.5rem', fontWeight: '800', marginBottom: '12px' }}>Student Progress</h3>
              <p style={{ color: 'var(--text-secondary)' }}>Monitor engagement metrics, track module completion rates, and identify students who need additional help.</p>
            </div>
            <div style={{ padding: '30px', border: '1px solid #E2E8F0', borderRadius: '12px' }}>
              <FileCheck size={32} color="#2563EB" style={{ marginBottom: '16px' }} />
              <h3 style={{ fontSize: '1.5rem', fontWeight: '800', marginBottom: '12px' }}>Quiz & Grading</h3>
              <p style={{ color: 'var(--text-secondary)' }}>Create dynamic quizzes with automated grading, and issue verifiable digital certificates upon course completion.</p>
            </div>
          </div>
        </section>
      </div>
    </MainLayout>
  );
};

export default LmsPlatform;
