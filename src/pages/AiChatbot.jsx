import React from 'react';
import MainLayout from '../components/MainLayout';
import { Link } from 'react-router-dom';
import { Bot, MessageSquare, Database, Smartphone } from 'lucide-react';

const AiChatbot = () => {
  return (
    <MainLayout>
      <div className="chatbot-page" style={{ background: '#FFFFFF', paddingTop: '100px' }}>
        <section style={{ padding: '80px 0', textAlign: 'center', background: '#F8FAFC' }}>
          <div className="container">
            <Bot size={48} color="#2563EB" style={{ margin: '0 auto 20px auto' }} />
            <h1 style={{ fontSize: '3rem', fontWeight: '800', color: 'var(--navy)', marginBottom: '20px' }}>
              ESafe AI Chatbot
            </h1>
            <p style={{ fontSize: '1.15rem', color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto 30px auto' }}>
              Automate your customer support 24/7, capture high-quality leads, and sync directly with your CRM across Web, WhatsApp, and Facebook.
            </p>
            <Link to="/#contact" className="btn-cta-navy-solid" style={{ background: 'var(--navy)', color: '#FFFFFF', padding: '14px 28px', borderRadius: '8px', textDecoration: 'none' }}>
              Deploy AI Support
            </Link>
          </div>
        </section>

        <section style={{ padding: '80px 0' }}>
          <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '40px' }}>
            <div style={{ padding: '30px', border: '1px solid #E2E8F0', borderRadius: '12px' }}>
              <MessageSquare size={32} color="#2563EB" style={{ marginBottom: '16px' }} />
              <h3 style={{ fontSize: '1.5rem', fontWeight: '800', marginBottom: '12px' }}>24/7 Auto Support</h3>
              <p style={{ color: 'var(--text-secondary)' }}>Instantly answer FAQs, route complex queries to human agents, and ensure your customers never wait for a response.</p>
            </div>
            <div style={{ padding: '30px', border: '1px solid #E2E8F0', borderRadius: '12px' }}>
              <Database size={32} color="#2563EB" style={{ marginBottom: '16px' }} />
              <h3 style={{ fontSize: '1.5rem', fontWeight: '800', marginBottom: '12px' }}>Lead Generation</h3>
              <p style={{ color: 'var(--text-secondary)' }}>Intelligently qualify visitors, collect their contact information, and automatically pipe them into your sales pipeline.</p>
            </div>
            <div style={{ padding: '30px', border: '1px solid #E2E8F0', borderRadius: '12px' }}>
              <Smartphone size={32} color="#2563EB" style={{ marginBottom: '16px' }} />
              <h3 style={{ fontSize: '1.5rem', fontWeight: '800', marginBottom: '12px' }}>Multi-platform Sync</h3>
              <p style={{ color: 'var(--text-secondary)' }}>Deploy the same intelligent agent across your website widget, WhatsApp Business, and social media channels.</p>
            </div>
          </div>
        </section>
      </div>
    </MainLayout>
  );
};

export default AiChatbot;
