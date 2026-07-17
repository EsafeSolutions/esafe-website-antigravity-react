import React from 'react';
import MainLayout from '../components/MainLayout';
import { Link } from 'react-router-dom';
import { 
  ShoppingCart, UtensilsCrossed, Store, BrainCircuit, Activity, LineChart, 
  Coffee, Scissors, Pill, Box, Smartphone, Tablet, Monitor, CreditCard, 
  Users, BarChart3, Package, Settings, Check
} from 'lucide-react';
import posVideo from '../assets/POS/Esafe Pos VIdeo.webm';

const PosSystem = () => {
  return (
    <MainLayout>
      <div className="pos-page" style={{ background: '#FFFFFF', paddingTop: '100px' }}>
        
        {/* 1. Hero Section */}
        <section style={{ padding: '100px 0', background: '#EEF5FB' }}>
          <div className="container">
            <div style={{ display: 'flex', alignItems: 'center', gap: '60px', flexWrap: 'wrap' }}>
              
              {/* Left Content */}
              <div style={{ flex: '1 1 500px', maxWidth: '600px' }}>
                <h1 style={{ 
                  fontSize: '3.5rem', fontWeight: '900', color: '#1D4ED8', 
                  marginBottom: '24px', lineHeight: '1.2', fontFamily: 'var(--font-heading)' 
                }}>
                  Point of Sale and Inventory Management Software
                </h1>
                <p style={{ 
                  fontSize: '1.15rem', color: '#4A4A4A', 
                  marginBottom: '40px', lineHeight: '1.7' 
                }}>
                  Transform your smartphone or tablet into a user friendly Point of Sale system. Efficiently manage your sales, inventory, and employees to run your business smoothly.
                </p>
                
                <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                  <span style={{ fontSize: '1rem', fontWeight: '700', color: '#1A1A1A' }}>Works in all:</span>
                  <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
                    <svg viewBox="0 0 88 88" style={{ width: '24px', height: '24px' }} title="Windows">
                      <path fill="#0078D4" d="M0 12.402l35.687-4.86v34.424H0zM39.638 6.444L88 0v39.967H39.638zM39.638 43.967H88v39.967l-48.362-6.444zM0 43.967h35.687v34.424l-35.687-4.86z"/>
                    </svg>
                    <img src="https://upload.wikimedia.org/wikipedia/commons/3/31/Apple_logo_white.svg" alt="Apple" style={{ width: '20px', filter: 'invert(1)' }} title="Apple / iOS" />
                    <img src="https://upload.wikimedia.org/wikipedia/commons/d/d7/Android_robot.svg" alt="Android" style={{ width: '24px' }} title="Android" />
                  </div>
                </div>
              </div>
              
              {/* Right Media (Video) */}
              <div style={{ flex: '1 1 500px', display: 'flex', justifyContent: 'center' }}>
                <video 
                  src={posVideo} 
                  autoPlay 
                  loop 
                  muted 
                  playsInline
                  style={{ 
                    width: '100%', 
                    maxWidth: '650px', 
                    borderRadius: '16px',
                    boxShadow: '0 20px 40px rgba(0,0,0,0.1)'
                  }} 
                />
              </div>

            </div>
          </div>
        </section>

        {/* 2. Core Features Section */}
        <section style={{ padding: '100px 0', background: '#FFFFFF' }}>
          <div className="container">
            <div style={{ textAlign: 'center', marginBottom: '60px' }}>
              <h2 style={{ fontSize: '2.5rem', fontWeight: '800', color: 'var(--navy)', fontFamily: 'var(--font-heading)' }}>
                Everything You Need to Run Your Business
              </h2>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '40px' }}>
              
              <div style={{ padding: '40px', background: '#F8FAFC', borderRadius: '16px', border: '1px solid #E2E8F0' }}>
                <ShoppingCart size={40} color="#2563EB" style={{ marginBottom: '20px' }} />
                <h3 style={{ fontSize: '1.5rem', fontWeight: '800', color: 'var(--navy)', marginBottom: '16px' }}>Seamless Sales</h3>
                <p style={{ color: 'var(--text-secondary)', lineHeight: '1.6' }}>Process transactions quickly, manage discounts, and issue digital or printed receipts. Works flawlessly even when offline, syncing instantly when connection returns.</p>
              </div>

              <div style={{ padding: '40px', background: '#F8FAFC', borderRadius: '16px', border: '1px solid #E2E8F0' }}>
                <Package size={40} color="#2563EB" style={{ marginBottom: '20px' }} />
                <h3 style={{ fontSize: '1.5rem', fontWeight: '800', color: 'var(--navy)', marginBottom: '16px' }}>Inventory Management</h3>
                <p style={{ color: 'var(--text-secondary)', lineHeight: '1.6' }}>Track stock levels in real-time across multiple locations. Get low-stock alerts, manage variants, and handle purchase orders automatically.</p>
              </div>

              <div style={{ padding: '40px', background: '#F8FAFC', borderRadius: '16px', border: '1px solid #E2E8F0' }}>
                <Users size={40} color="#2563EB" style={{ marginBottom: '20px' }} />
                <h3 style={{ fontSize: '1.5rem', fontWeight: '800', color: 'var(--navy)', marginBottom: '16px' }}>Employee Management</h3>
                <p style={{ color: 'var(--text-secondary)', lineHeight: '1.6' }}>Track employee shifts, set custom permission levels for different roles, and analyze individual staff performance through built-in reporting.</p>
              </div>

              <div style={{ padding: '40px', background: '#F8FAFC', borderRadius: '16px', border: '1px solid #E2E8F0' }}>
                <BarChart3 size={40} color="#2563EB" style={{ marginBottom: '20px' }} />
                <h3 style={{ fontSize: '1.5rem', fontWeight: '800', color: 'var(--navy)', marginBottom: '16px' }}>Advanced Reporting</h3>
                <p style={{ color: 'var(--text-secondary)', lineHeight: '1.6' }}>Access your back-office dashboard from anywhere. View sales trends, profit margins, and top-selling items to make data-driven decisions.</p>
              </div>

            </div>
          </div>
        </section>


        {/* 4. POS Types Section */}
        <section style={{ padding: '100px 0', background: '#F4F6FB' }}>
          <div className="container">
            <div style={{ textAlign: 'center', marginBottom: '60px' }}>
              <h2 style={{ fontSize: '2.5rem', fontWeight: '800', color: 'var(--navy)', fontFamily: 'var(--font-heading)' }}>
                Tailored for Your Industry
              </h2>
              <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', maxWidth: '600px', margin: '16px auto 0 auto' }}>
                We provide specialized point-of-sale setups tailored exactly to the nuances of your business.
              </p>
            </div>

            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
              gap: '30px'
            }}>
              {[
                { icon: <Store size={32} color="#2563EB" />, title: 'Retail & Supermarket', desc: 'High-speed barcode scanning, multi-register support, and deep inventory tracking.' },
                { icon: <UtensilsCrossed size={32} color="#2563EB" />, title: 'Restaurant & Cafe', desc: 'Table management, Kitchen Display System (KDS) integration, and split billing.' },
                { icon: <Pill size={32} color="#2563EB" />, title: 'Pharmacy', desc: 'Expiry date tracking, batch number management, and prescription handling.' },
                { icon: <Scissors size={32} color="#2563EB" />, title: 'Salon & Spa', desc: 'Appointment scheduling, service commissions, and package membership tracking.' }
              ].map((type, idx) => (
                <div key={idx} style={{
                  background: '#FFFFFF',
                  padding: '40px',
                  borderRadius: '16px',
                  border: '1px solid rgba(15,31,92,0.06)',
                  boxShadow: '0 10px 30px rgba(15,31,92,0.04)',
                  textAlign: 'center',
                  transition: 'transform 0.3s ease'
                }} className="hover-lift">
                  <div style={{ marginBottom: '24px', display: 'inline-block', padding: '20px', background: '#EEF2FF', borderRadius: '50%' }}>
                    {type.icon}
                  </div>
                  <h3 style={{ fontSize: '1.4rem', fontWeight: '800', color: 'var(--navy)', marginBottom: '16px' }}>{type.title}</h3>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '1rem', lineHeight: '1.6' }}>{type.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 5. ESafe AI Engine (Unique Advantage) */}
        <section style={{ padding: '100px 0', background: '#FFFFFF' }}>
          <div className="container">
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(400px, 100%), 1fr))', gap: '80px', alignItems: 'center' }}>
              <div>
                <span style={{ 
                  display: 'inline-block', padding: '6px 14px', background: '#FCE7F3', 
                  color: '#BE185D', borderRadius: '30px', fontSize: '0.8rem', 
                  fontWeight: '800', marginBottom: '20px', letterSpacing: '0.05em' 
                }}>
                  EXCLUSIVE
                </span>
                <h2 style={{ fontSize: '2.5rem', fontWeight: '800', color: 'var(--navy)', marginBottom: '24px', fontFamily: 'var(--font-heading)' }}>
                  Integrated AI for Easy Business Analysis
                </h2>
                <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', lineHeight: '1.7', marginBottom: '30px' }}>
                  Your POS system is no longer just a cash register. It's an intelligent partner. The ESafe AI Engine analyzes your transaction data to uncover hidden trends, optimize staffing, and automate inventory procurement.
                </p>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    <Activity size={28} color="#2563EB" />
                    <span style={{ fontWeight: '800', color: 'var(--navy)', fontSize: '1.1rem' }}>Trend Detection</span>
                    <span style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: '1.5' }}>Automatically identify fast-moving products before they run out.</span>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    <LineChart size={28} color="#2563EB" />
                    <span style={{ fontWeight: '800', color: 'var(--navy)', fontSize: '1.1rem' }}>Smart Reporting</span>
                    <span style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: '1.5' }}>Ask your POS questions in plain English and get visual reports instantly.</span>
                  </div>
                </div>
              </div>

              {/* AI Mockup Card */}
              <div style={{
                background: 'var(--navy)',
                borderRadius: '24px',
                padding: '40px',
                boxShadow: '0 20px 50px rgba(15,31,92,0.2)'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '30px' }}>
                  <BrainCircuit size={48} color="#38BDF8" />
                  <span style={{ fontSize: '1.4rem', fontWeight: '800', color: '#FFFFFF', letterSpacing: '0.05em' }}>ESAFE AI ENGINE</span>
                </div>
                <div style={{ background: 'rgba(255,255,255,0.06)', borderRadius: '16px', padding: '30px', border: '1px solid rgba(255,255,255,0.1)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid rgba(255,255,255,0.08)', paddingBottom: '16px', marginBottom: '24px' }}>
                    <span style={{ fontWeight: '800', fontSize: '1rem', color: '#FFFFFF' }}>Predictive Sales Insight</span>
                  </div>
                  <div style={{ color: '#E0F2FE', fontSize: '1.05rem', lineHeight: '1.7', marginBottom: '24px' }}>
                    "Based on historical weather patterns and local events, expect a <strong>32% surge</strong> in cold beverage sales this weekend. Recommended stock order generated."
                  </div>
                  <div style={{ display: 'flex', gap: '12px' }}>
                    <span style={{ padding: '8px 16px', background: '#0EA5E9', borderRadius: '6px', fontSize: '0.85rem', fontWeight: '700', color: '#FFFFFF' }}>APPROVE ORDER</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>


      </div>
    </MainLayout>
  );
};

export default PosSystem;
