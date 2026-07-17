import React from 'react';
import MainLayout from '../components/MainLayout';
import { Link } from 'react-router-dom';
import { Building2, Settings, Users, Truck, ShoppingBag, ShieldCheck } from 'lucide-react';

const ErpSystem = () => {
  return (
    <MainLayout>
      <div className="erp-page" style={{ background: '#FFFFFF', paddingTop: '100px' }}>
        {/* Hero Section */}
        <section style={{ padding: '80px 0 60px 0', textAlign: 'center', background: 'radial-gradient(circle at top center, #EEF2FF 0%, #FFFFFF 100%)' }}>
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
              ESAFE ENTERPRISE ERP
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
              Unified Control for <span style={{ color: '#2563EB' }}>Complex Operations</span>
            </h1>
            <p style={{
              fontSize: '1.15rem',
              color: 'var(--text-secondary)',
              maxWidth: '600px',
              lineHeight: '1.6',
              margin: '0 auto 32px auto'
            }}>
              A comprehensive resource planning console connecting multi-branch stock inventory, ledger accounting, corporate HR, and automated financial auditing.
            </p>
            <Link to="/#contact" className="btn-cta-navy-solid" style={{
              background: 'var(--navy)',
              color: '#FFFFFF',
              padding: '14px 28px',
              borderRadius: '8px',
              fontWeight: '600',
              fontSize: '1rem',
              display: 'inline-flex',
              textDecoration: 'none',
              boxShadow: '0 4px 14px rgba(15, 31, 92, 0.15)'
            }}>
              Request ERP Demo
            </Link>
          </div>
        </section>

        {/* Industries Section */}
        <section style={{ padding: '80px 0', background: '#F4F6FB' }}>
          <div className="container">
            <div style={{ textAlign: 'center', marginBottom: '50px' }}>
              <h2 style={{ fontSize: '2.5rem', fontWeight: '800', color: 'var(--navy)', fontFamily: 'var(--font-heading)' }}>
                Customized For Any Industry
              </h2>
              <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', maxWidth: '600px', margin: '12px auto 0 auto' }}>
                Our ERP architecture is highly modular, allowing us to perfectly map it to your specific industrial workflows.
              </p>
            </div>

            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(280px, 100%), 1fr))',
              gap: '30px'
            }}>
              {[
                { icon: <Building2 size={32} color="#2563EB" />, title: 'Manufacturing', desc: 'Track raw materials, streamline assembly line processes, and manage multi-stage quality control workflows.' },
                { icon: <ShoppingBag size={32} color="#2563EB" />, title: 'Retail & Distribution', desc: 'Centralize multi-branch inventory, automate stock replenishment, and monitor distributor performance.' },
                { icon: <ShieldCheck size={32} color="#2563EB" />, title: 'Healthcare', desc: 'Manage patient records securely, track medical inventory, and automate complex insurance billing processes.' },
                { icon: <Truck size={32} color="#2563EB" />, title: 'Logistics & Supply Chain', desc: 'Monitor fleet movements, optimize delivery routes, and track granular warehouse storage metrics.' },
                { icon: <Users size={32} color="#2563EB" />, title: 'Service & Agency', desc: 'Log billable hours, manage contractor deployments, and streamline project-based cost accounting.' },
                { icon: <Settings size={32} color="#2563EB" />, title: 'Engineering & Construction', desc: 'Track heavy equipment lifecycle, manage on-site material procurement, and monitor multi-phase project budgets.' }
              ].map((ind, idx) => (
                <div key={idx} style={{
                  background: '#FFFFFF',
                  padding: '32px',
                  borderRadius: '16px',
                  border: '1px solid rgba(15,31,92,0.06)',
                  boxShadow: '0 4px 20px rgba(15,31,92,0.03)'
                }}>
                  <div style={{ marginBottom: '20px' }}>{ind.icon}</div>
                  <h3 style={{ fontSize: '1.3rem', fontWeight: '800', color: 'var(--navy)', marginBottom: '12px' }}>{ind.title}</h3>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: '1.6' }}>{ind.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Feature Highlights */}
        <section style={{ padding: '100px 0', background: '#FFFFFF' }}>
          <div className="container">
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(400px, 100%), 1fr))', gap: '60px', alignItems: 'center' }}>
              <div>
                <h2 style={{ fontSize: '2.2rem', fontWeight: '800', color: 'var(--navy)', marginBottom: '20px', fontFamily: 'var(--font-heading)' }}>
                  Deep Financial & Operational Insight
                </h2>
                <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem', lineHeight: '1.6', marginBottom: '24px' }}>
                  Stop relying on disjointed spreadsheets. ESafe ERP brings your accounting, human resources, and supply chain into a single, unified database.
                </p>
                <ul style={{ padding: 0, margin: '0 0 30px 0', listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  <li style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '1rem', fontWeight: '600', color: 'var(--navy)' }}>
                    <span style={{ color: '#2563EB', fontWeight: '800', background: '#EEF2FF', padding: '4px 8px', borderRadius: '4px' }}>✓</span>
                    <span>Real-time Ledger Synchronization</span>
                  </li>
                  <li style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '1rem', fontWeight: '600', color: 'var(--navy)' }}>
                    <span style={{ color: '#2563EB', fontWeight: '800', background: '#EEF2FF', padding: '4px 8px', borderRadius: '4px' }}>✓</span>
                    <span>BPMN-compliant Automated Workflows</span>
                  </li>
                  <li style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '1rem', fontWeight: '600', color: 'var(--navy)' }}>
                    <span style={{ color: '#2563EB', fontWeight: '800', background: '#EEF2FF', padding: '4px 8px', borderRadius: '4px' }}>✓</span>
                    <span>Granular Role-Based Access Control</span>
                  </li>
                </ul>
              </div>
              <div style={{
                background: 'var(--navy)',
                borderRadius: '16px',
                padding: '40px',
                boxShadow: '0 12px 40px rgba(15,31,92,0.2)'
              }}>
                <div style={{ background: 'rgba(255,255,255,0.06)', borderRadius: '12px', padding: '24px', border: '1px solid rgba(255,255,255,0.1)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid rgba(255,255,255,0.08)', paddingBottom: '12px', marginBottom: '20px' }}>
                    <span style={{ fontWeight: '800', fontSize: '1rem', color: '#FFFFFF' }}>ESafe ERP Analytics</span>
                    <span style={{ fontSize: '0.8rem', color: '#0EA5E9', fontWeight: '700' }}>ACTIVE</span>
                  </div>
                  <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-end', height: '120px' }}>
                    <div style={{ flex: 1, height: '40%', background: 'rgba(14,165,233,0.3)', borderRadius: '4px' }}></div>
                    <div style={{ flex: 1, height: '75%', background: 'rgba(14,165,233,0.6)', borderRadius: '4px' }}></div>
                    <div style={{ flex: 1, height: '90%', background: '#0EA5E9', borderRadius: '4px' }}></div>
                    <div style={{ flex: 1, height: '50%', background: 'rgba(14,165,233,0.4)', borderRadius: '4px' }}></div>
                    <div style={{ flex: 1, height: '100%', background: '#38BDF8', borderRadius: '4px' }}></div>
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

export default ErpSystem;
