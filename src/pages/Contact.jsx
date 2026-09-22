import React from 'react';
import MainLayout from '../components/MainLayout';
import FrappeLeadForm from '../components/FrappeLeadForm';
import { Mail, Phone, MapPin, Clock, MessageSquare, ShieldCheck, CheckCircle2 } from 'lucide-react';

const Contact = () => {
  return (
    <MainLayout>
      <div className="contact-page" style={{ background: '#FFFFFF', paddingTop: '100px' }}>
        {/* Section Header */}
        <section style={{ padding: '80px 0 40px 0', background: 'radial-gradient(circle at top center, #EEF2FF 0%, #FFFFFF 100%)' }}>
          <div className="container">
            <span
              style={{
                fontFamily: 'var(--font-body)',
                fontWeight: '600',
                fontSize: '0.85rem',
                letterSpacing: '0.08em',
                color: '#2563EB',
                textTransform: 'uppercase',
                display: 'block',
                marginBottom: '12px'
              }}
            >
              GET IN TOUCH
            </span>
            <h1
              style={{
                fontSize: 'clamp(2.5rem, 4vw, 3.8rem)',
                fontWeight: '800',
                color: 'var(--navy)',
                fontFamily: 'var(--font-heading)',
                lineHeight: '1.1',
                marginBottom: '20px',
                maxWidth: '820px'
              }}
            >
              Let's Connect &amp; <span style={{ color: '#2563EB' }}>Safely Scale</span> Your Business
            </h1>
            <p
              style={{
                fontSize: '1.15rem',
                color: 'var(--text-secondary)',
                lineHeight: '1.7',
                maxWidth: '740px',
                margin: 0
              }}
            >
              Ready to elevate your operational efficiency? Reach out through our official CRM lead portal below and our consultants will connect with you within 24 hours.
            </p>
          </div>
        </section>

        {/* Main Content: Contact Details + Embedded CRM Form */}
        <section style={{ padding: '60px 0 100px 0' }}>
          <div className="container">
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(min(340px, 100%), 1fr))',
                gap: '50px',
                alignItems: 'start'
              }}
            >
              {/* Left Column: Direct Contact Info & Value Props */}
              <div>
                <h2
                  style={{
                    fontSize: '1.8rem',
                    fontWeight: '800',
                    color: 'var(--navy)',
                    marginBottom: '16px',
                    fontFamily: 'var(--font-heading)'
                  }}
                >
                  We are here to support your growth
                </h2>
                <p
                  style={{
                    fontSize: '1rem',
                    color: 'var(--text-secondary)',
                    lineHeight: '1.7',
                    marginBottom: '36px'
                  }}
                >
                  Have questions about our enterprise ERP, POS, AI chatbots, digital marketing, or financial management solutions? Speak directly to our advisory specialists.
                </p>

                {/* Contact Cards */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', marginBottom: '40px' }}>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: '16px',
                      padding: '18px 20px',
                      borderRadius: '12px',
                      background: 'var(--bg-light)',
                      border: '1px solid rgba(15, 31, 92, 0.08)'
                    }}
                  >
                    <div
                      style={{
                        width: '42px',
                        height: '42px',
                        borderRadius: '10px',
                        background: '#EEF2FF',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: '#2563EB',
                        flexShrink: 0
                      }}
                    >
                      <Phone size={20} />
                    </div>
                    <div>
                      <div style={{ fontSize: '0.82rem', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '2px' }}>
                        Phone / WhatsApp
                      </div>
                      <a
                        href="tel:+94754654255"
                        style={{ fontSize: '1rem', fontWeight: '700', color: 'var(--navy)', textDecoration: 'none' }}
                      >
                        +94 75 465 4255
                      </a>
                    </div>
                  </div>

                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: '16px',
                      padding: '18px 20px',
                      borderRadius: '12px',
                      background: 'var(--bg-light)',
                      border: '1px solid rgba(15, 31, 92, 0.08)'
                    }}
                  >
                    <div
                      style={{
                        width: '42px',
                        height: '42px',
                        borderRadius: '10px',
                        background: '#EEF2FF',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: '#2563EB',
                        flexShrink: 0
                      }}
                    >
                      <Mail size={20} />
                    </div>
                    <div>
                      <div style={{ fontSize: '0.82rem', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '2px' }}>
                        Email Inquiries
                      </div>
                      <a
                        href="mailto:info@esafesolutions.co"
                        style={{ fontSize: '1rem', fontWeight: '700', color: 'var(--navy)', textDecoration: 'none' }}
                      >
                        info@esafesolutions.co
                      </a>
                    </div>
                  </div>

                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: '16px',
                      padding: '18px 20px',
                      borderRadius: '12px',
                      background: 'var(--bg-light)',
                      border: '1px solid rgba(15, 31, 92, 0.08)'
                    }}
                  >
                    <div
                      style={{
                        width: '42px',
                        height: '42px',
                        borderRadius: '10px',
                        background: '#EEF2FF',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: '#2563EB',
                        flexShrink: 0
                      }}
                    >
                      <MapPin size={20} />
                    </div>
                    <div>
                      <div style={{ fontSize: '0.82rem', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '2px' }}>
                        Headquarters
                      </div>
                      <div style={{ fontSize: '0.95rem', fontWeight: '600', color: 'var(--navy)', lineHeight: '1.5' }}>
                        Colombo, Sri Lanka
                      </div>
                    </div>
                  </div>
                </div>

                {/* Trust Badges */}
                <div style={{ borderTop: '1px solid rgba(15, 31, 92, 0.1)', paddingTop: '24px' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--navy)', fontSize: '0.95rem', fontWeight: '600' }}>
                      <CheckCircle2 size={18} color="#2563EB" />
                      <span>Dedicated Account Consultant</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--navy)', fontSize: '0.95rem', fontWeight: '600' }}>
                      <CheckCircle2 size={18} color="#2563EB" />
                      <span>Guaranteed 24-Hour Follow Up</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--navy)', fontSize: '0.95rem', fontWeight: '600' }}>
                      <CheckCircle2 size={18} color="#2563EB" />
                      <span>Comprehensive Needs Assessment</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column: Frappe CRM Lead Form */}
              <div>
                <FrappeLeadForm
                  title="Lead Capture & Inquiry Form"
                  subtitle="Please fill out your requirements. All submissions are directly recorded in our secure CRM."
                />
              </div>
            </div>
          </div>
        </section>

        {/* Process Steps */}
        <section style={{ padding: '80px 0', background: 'var(--bg-light)', borderTop: '1px solid rgba(15, 31, 92, 0.08)' }}>
          <div className="container">
            <div style={{ textAlign: 'center', maxWidth: '640px', margin: '0 auto 50px' }}>
              <span style={{ fontSize: '0.85rem', fontWeight: '700', color: '#2563EB', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                HOW IT WORKS
              </span>
              <h2 style={{ fontSize: '2rem', fontWeight: '800', color: 'var(--navy)', marginTop: '8px' }}>
                What Happens Next?
              </h2>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '28px' }}>
              <div
                style={{
                  background: '#FFFFFF',
                  padding: '32px 26px',
                  borderRadius: '16px',
                  border: '1px solid rgba(15, 31, 92, 0.08)',
                  boxShadow: '0 4px 20px rgba(15, 31, 92, 0.04)'
                }}
              >
                <div style={{ fontSize: '1.8rem', fontWeight: '800', color: '#2563EB', marginBottom: '14px' }}>01</div>
                <h4 style={{ fontSize: '1.15rem', fontWeight: '700', color: 'var(--navy)', marginBottom: '8px' }}>Inquiry Registered</h4>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: '1.6', margin: 0 }}>
                  Your details flow immediately into our Frappe CRM lead pipeline without third-party delay.
                </p>
              </div>

              <div
                style={{
                  background: '#FFFFFF',
                  padding: '32px 26px',
                  borderRadius: '16px',
                  border: '1px solid rgba(15, 31, 92, 0.08)',
                  boxShadow: '0 4px 20px rgba(15, 31, 92, 0.04)'
                }}
              >
                <div style={{ fontSize: '1.8rem', fontWeight: '800', color: '#2563EB', marginBottom: '14px' }}>02</div>
                <h4 style={{ fontSize: '1.15rem', fontWeight: '700', color: 'var(--navy)', marginBottom: '8px' }}>Consultant Assigned</h4>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: '1.6', margin: 0 }}>
                  A specialized consultant matching your industry and technical requirements is assigned to your case.
                </p>
              </div>

              <div
                style={{
                  background: '#FFFFFF',
                  padding: '32px 26px',
                  borderRadius: '16px',
                  border: '1px solid rgba(15, 31, 92, 0.08)',
                  boxShadow: '0 4px 20px rgba(15, 31, 92, 0.04)'
                }}
              >
                <div style={{ fontSize: '1.8rem', fontWeight: '800', color: '#2563EB', marginBottom: '14px' }}>03</div>
                <h4 style={{ fontSize: '1.15rem', fontWeight: '700', color: 'var(--navy)', marginBottom: '8px' }}>Discovery &amp; Roadmap</h4>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: '1.6', margin: 0 }}>
                  We schedule a free 30-minute scoping call to understand your needs and present tailored solution options.
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </MainLayout>
  );
};

export default Contact;
