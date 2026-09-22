import React, { useState } from 'react';

const FrappeLeadForm = ({ title, subtitle, className = '', style = {} }) => {
  const [isLoading, setIsLoading] = useState(true);

  const formUrl = 'https://esafe.frappe.cloud/crm-form/website-form?embed=1';
  const directUrl = 'https://esafe.frappe.cloud/crm-form/website-form';

  return (
    <div
      className={`frappe-lead-form-container ${className}`}
      style={{
        background: '#FFFFFF',
        border: '1px solid rgba(15, 31, 92, 0.10)',
        borderRadius: '16px',
        boxShadow: '0 8px 32px rgba(15, 31, 92, 0.05)',
        padding: '32px 28px 24px',
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        ...style
      }}
    >
      {/* Header if provided */}
      {title && (
        <div style={{ marginBottom: '20px' }}>
          <h3
            style={{
              fontSize: '1.4rem',
              fontWeight: '700',
              color: 'var(--navy)',
              margin: '0 0 6px',
              fontFamily: 'var(--font-heading)'
            }}
          >
            {title}
          </h3>
          {subtitle && (
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', margin: 0, lineHeight: '1.5' }}>
              {subtitle}
            </p>
          )}
        </div>
      )}

      {/* Frame wrapper */}
      <div style={{ position: 'relative', width: '100%', minHeight: '540px', flex: '1 1 auto' }}>
        {/* Loading Spinner */}
        {isLoading && (
          <div
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              background: '#FFFFFF',
              zIndex: 2,
              borderRadius: '12px',
              gap: '14px'
            }}
          >
            <div
              style={{
                width: '38px',
                height: '38px',
                border: '3px solid rgba(37, 99, 235, 0.15)',
                borderTopColor: '#2563EB',
                borderRadius: '50%',
                animation: 'spin 0.8s linear infinite'
              }}
            />
            <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: '500' }}>
              Connecting to ESafe CRM...
            </span>
          </div>
        )}

        {/* Embedded Frappe CRM Form */}
        <iframe
          src={formUrl}
          title="ESafe Lead Capture Form"
          onLoad={() => setIsLoading(false)}
          style={{
            width: '100%',
            height: '100%',
            minHeight: '540px',
            border: 'none',
            outline: 'none',
            display: 'block',
            background: 'transparent'
          }}
          loading="lazy"
        />
      </div>

      {/* Trust & fallback footer */}
      <div
        style={{
          marginTop: '16px',
          paddingTop: '14px',
          borderTop: '1px solid rgba(15, 31, 92, 0.08)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '8px',
          fontSize: '0.78rem',
          color: 'var(--text-muted)'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <span style={{ color: '#10B981', fontSize: '0.9rem' }}>🔒</span>
          <span>Encrypted CRM Lead Capture • 256-bit SSL</span>
        </div>
        <a
          href={directUrl}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            color: '#2563EB',
            textDecoration: 'none',
            fontWeight: '500'
          }}
          onMouseEnter={(e) => (e.currentTarget.style.textDecoration = 'underline')}
          onMouseLeave={(e) => (e.currentTarget.style.textDecoration = 'none')}
        >
          Open standalone form &nearr;
        </a>
      </div>

      <style>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};

export default FrappeLeadForm;
