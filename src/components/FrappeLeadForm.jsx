import React, { useState, useRef } from 'react';
import { CheckCircle, Send, Sparkles, Building2, Mail, Phone, User, Briefcase, ExternalLink } from 'lucide-react';

const FrappeLeadForm = ({ title = "Book a Consultation", subtitle = "Fill in your details below. Your request will be directly piped into our Frappe CRM for a rapid response.", className = '', style = {} }) => {
  const [formData, setFormData] = useState({
    first_name: '',
    last_name: '',
    email: '',
    phone: '',
    organization: '',
    industry: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const formRef = useRef(null);
  const dataInputRef = useRef(null);

  const directUrl = 'https://esafe.frappe.cloud/crm-form/website-form';
  const endpoint = 'https://esafe.frappe.cloud/api/method/frappe.website.doctype.web_form.web_form.accept';

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errorMessage) setErrorMessage('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.first_name.trim()) {
      setErrorMessage('Please enter your first name.');
      return;
    }

    if (!formData.email.trim() && !formData.phone.trim()) {
      setErrorMessage('Please provide either an email address or phone number so we can reach you.');
      return;
    }

    setIsSubmitting(true);
    setErrorMessage('');

    // Prepare JSON payload matching Frappe CRM Web Form structure
    const payload = {
      first_name: formData.first_name.trim(),
      last_name: formData.last_name.trim(),
      email: formData.email.trim(),
      phone: formData.phone.trim(),
      organization: formData.organization.trim(),
      industry: formData.industry
    };

    // Inject JSON stringified data into hidden input before native form submit
    if (dataInputRef.current) {
      dataInputRef.current.value = JSON.stringify(payload);
    }

    // Submit form targeting hidden iframe (cross-origin form POST avoids CORS & X-Frame-Options)
    if (formRef.current) {
      formRef.current.submit();
    }

    // Smooth transition to success state
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 1200);
  };

  const handleReset = () => {
    setFormData({
      first_name: '',
      last_name: '',
      email: '',
      phone: '',
      organization: '',
      industry: ''
    });
    setIsSubmitted(false);
    setIsSubmitting(false);
    setErrorMessage('');
  };

  return (
    <div
      className={`frappe-lead-form-wrapper ${className}`}
      style={{
        background: '#FFFFFF',
        border: '1px solid rgba(15, 31, 92, 0.10)',
        borderRadius: '16px',
        boxShadow: '0 10px 36px rgba(15, 31, 92, 0.06)',
        padding: '36px 32px 28px',
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        ...style
      }}
    >
      {/* Hidden iframe destination for silent background POST */}
      <iframe
        name="frappe_crm_sink_frame"
        id="frappe_crm_sink_frame"
        title="frappe_crm_sink"
        style={{ display: 'none', width: 0, height: 0, border: 'none' }}
      />

      {/* Hidden form for browser-native cross-origin submission to Frappe CRM */}
      <form
        ref={formRef}
        action={endpoint}
        method="POST"
        target="frappe_crm_sink_frame"
        style={{ display: 'none' }}
      >
        <input type="hidden" name="web_form" value="website-form" />
        <input type="hidden" name="data" ref={dataInputRef} value="" />
      </form>

      {/* Header */}
      <div style={{ marginBottom: '24px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
          <span
            style={{
              fontSize: '0.75rem',
              fontWeight: '700',
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
              background: '#EEF2FF',
              color: '#2563EB',
              padding: '4px 10px',
              borderRadius: '20px',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '4px'
            }}
          >
            <Sparkles size={13} />
            Direct CRM Pipeline
          </span>
        </div>
        <h3
          style={{
            fontSize: '1.5rem',
            fontWeight: '800',
            color: 'var(--navy)',
            margin: '0 0 8px',
            fontFamily: 'var(--font-heading)',
            lineHeight: '1.2'
          }}
        >
          {title}
        </h3>
        {subtitle && (
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', margin: 0, lineHeight: '1.6' }}>
            {subtitle}
          </p>
        )}
      </div>

      {isSubmitted ? (
        /* Success State */
        <div
          style={{
            padding: '40px 20px',
            textAlign: 'center',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            animation: 'fadeIn 0.4s ease-out'
          }}
        >
          <div
            style={{
              width: '64px',
              height: '64px',
              borderRadius: '50%',
              background: '#DCFCE7',
              color: '#16A34A',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: '20px'
            }}
          >
            <CheckCircle size={36} strokeWidth={2.5} />
          </div>
          <h4
            style={{
              fontSize: '1.4rem',
              fontWeight: '800',
              color: 'var(--navy)',
              margin: '0 0 10px',
              fontFamily: 'var(--font-heading)'
            }}
          >
            Thank You! Response Recorded
          </h4>
          <p
            style={{
              color: 'var(--text-secondary)',
              fontSize: '0.95rem',
              lineHeight: '1.6',
              maxWidth: '440px',
              marginBottom: '28px'
            }}
          >
            Your inquiry has been successfully captured directly into our Frappe CRM system. Our business advisory team will review your requirements and reach out within 24 hours.
          </p>
          <button
            onClick={handleReset}
            style={{
              background: '#EEF2FF',
              color: '#2563EB',
              border: 'none',
              padding: '10px 22px',
              borderRadius: '8px',
              fontSize: '0.9rem',
              fontWeight: '600',
              cursor: 'pointer',
              transition: 'background 0.2s'
            }}
            onMouseEnter={(e) => (e.currentTarget.style.background = '#E0E7FF')}
            onMouseLeave={(e) => (e.currentTarget.style.background = '#EEF2FF')}
          >
            Submit Another Inquiry
          </button>
        </div>
      ) : (
        /* Interactive Native Lead Capture Form */
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
          {errorMessage && (
            <div
              style={{
                background: '#FEF2F2',
                border: '1px solid #FCA5A5',
                color: '#B91C1C',
                padding: '12px 14px',
                borderRadius: '8px',
                fontSize: '0.85rem',
                lineHeight: '1.4'
              }}
            >
              {errorMessage}
            </div>
          )}

          {/* 2-Column Name row */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(200px, 100%), 1fr))',
              gap: '16px'
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <label
                htmlFor="frappe_first_name"
                style={{ fontSize: '0.85rem', fontWeight: '600', color: 'var(--navy)' }}
              >
                First Name <span style={{ color: '#EF4444' }}>*</span>
              </label>
              <input
                type="text"
                id="frappe_first_name"
                name="first_name"
                placeholder="e.g. John"
                required
                value={formData.first_name}
                onChange={handleChange}
                style={inputStyle}
                onFocus={(e) => (e.target.style.borderColor = '#2563EB')}
                onBlur={(e) => (e.target.style.borderColor = 'rgba(15, 31, 92, 0.15)')}
              />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <label
                htmlFor="frappe_last_name"
                style={{ fontSize: '0.85rem', fontWeight: '600', color: 'var(--navy)' }}
              >
                Last Name
              </label>
              <input
                type="text"
                id="frappe_last_name"
                name="last_name"
                placeholder="e.g. Doe"
                value={formData.last_name}
                onChange={handleChange}
                style={inputStyle}
                onFocus={(e) => (e.target.style.borderColor = '#2563EB')}
                onBlur={(e) => (e.target.style.borderColor = 'rgba(15, 31, 92, 0.15)')}
              />
            </div>
          </div>

          {/* 2-Column Contact row */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(200px, 100%), 1fr))',
              gap: '16px'
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <label
                htmlFor="frappe_email"
                style={{ fontSize: '0.85rem', fontWeight: '600', color: 'var(--navy)' }}
              >
                Email Address
              </label>
              <input
                type="email"
                id="frappe_email"
                name="email"
                placeholder="john@company.com"
                value={formData.email}
                onChange={handleChange}
                style={inputStyle}
                onFocus={(e) => (e.target.style.borderColor = '#2563EB')}
                onBlur={(e) => (e.target.style.borderColor = 'rgba(15, 31, 92, 0.15)')}
              />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <label
                htmlFor="frappe_phone"
                style={{ fontSize: '0.85rem', fontWeight: '600', color: 'var(--navy)' }}
              >
                Phone Number
              </label>
              <input
                type="tel"
                id="frappe_phone"
                name="phone"
                placeholder="+94 7X XXX XXXX"
                value={formData.phone}
                onChange={handleChange}
                style={inputStyle}
                onFocus={(e) => (e.target.style.borderColor = '#2563EB')}
                onBlur={(e) => (e.target.style.borderColor = 'rgba(15, 31, 92, 0.15)')}
              />
            </div>
          </div>

          {/* 2-Column Company & Industry row */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(200px, 100%), 1fr))',
              gap: '16px'
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <label
                htmlFor="frappe_organization"
                style={{ fontSize: '0.85rem', fontWeight: '600', color: 'var(--navy)' }}
              >
                Organization / Company
              </label>
              <input
                type="text"
                id="frappe_organization"
                name="organization"
                placeholder="Company Name"
                value={formData.organization}
                onChange={handleChange}
                style={inputStyle}
                onFocus={(e) => (e.target.style.borderColor = '#2563EB')}
                onBlur={(e) => (e.target.style.borderColor = 'rgba(15, 31, 92, 0.15)')}
              />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <label
                htmlFor="frappe_industry"
                style={{ fontSize: '0.85rem', fontWeight: '600', color: 'var(--navy)' }}
              >
                Industry
              </label>
              <select
                id="frappe_industry"
                name="industry"
                value={formData.industry}
                onChange={handleChange}
                style={{
                  ...inputStyle,
                  cursor: 'pointer',
                  appearance: 'none',
                  backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%230F1F5C' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'/%3E%3C/svg%3E")`,
                  backgroundRepeat: 'no-repeat',
                  backgroundPosition: 'right 12px center',
                  paddingRight: '36px'
                }}
                onFocus={(e) => (e.target.style.borderColor = '#2563EB')}
                onBlur={(e) => (e.target.style.borderColor = 'rgba(15, 31, 92, 0.15)')}
              >
                <option value="">Select Industry...</option>
                <option value="Technology">Technology &amp; Software</option>
                <option value="Retail">Retail &amp; POS</option>
                <option value="Wholesale">Wholesale &amp; Distribution</option>
                <option value="Finance">Financial Services</option>
                <option value="Consulting">Consulting &amp; Strategy</option>
                <option value="Education">Education &amp; Academic</option>
                <option value="Healthcare">Healthcare &amp; Wellness</option>
                <option value="Hospitality">Hospitality &amp; Food Service</option>
                <option value="Manufacturing">Manufacturing &amp; Logistics</option>
                <option value="Other">Other Industry</option>
              </select>
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isSubmitting}
            style={{
              marginTop: '8px',
              background: 'var(--navy)',
              color: '#FFFFFF',
              padding: '14px 24px',
              borderRadius: '10px',
              fontWeight: '700',
              fontSize: '1rem',
              border: 'none',
              cursor: isSubmitting ? 'not-allowed' : 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '10px',
              transition: 'background 0.25s, transform 0.1s',
              opacity: isSubmitting ? 0.75 : 1
            }}
            onMouseEnter={(e) => {
              if (!isSubmitting) e.currentTarget.style.background = '#2563EB';
            }}
            onMouseLeave={(e) => {
              if (!isSubmitting) e.currentTarget.style.background = 'var(--navy)';
            }}
          >
            {isSubmitting ? (
              <>
                <div
                  style={{
                    width: '18px',
                    height: '18px',
                    border: '2px solid rgba(255,255,255,0.3)',
                    borderTopColor: '#FFFFFF',
                    borderRadius: '50%',
                    animation: 'spin 0.8s linear infinite'
                  }}
                />
                <span>Submitting to Frappe CRM...</span>
              </>
            ) : (
              <>
                <span>Submit to Frappe CRM</span>
                <Send size={16} />
              </>
            )}
          </button>
        </form>
      )}

      {/* Trust & fallback footer */}
      <div
        style={{
          marginTop: '20px',
          paddingTop: '16px',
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
          <span>Frappe CRM Web Form • 256-bit SSL</span>
        </div>
        <a
          href={directUrl}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            color: '#2563EB',
            textDecoration: 'none',
            fontWeight: '500',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '4px'
          }}
          onMouseEnter={(e) => (e.currentTarget.style.textDecoration = 'underline')}
          onMouseLeave={(e) => (e.currentTarget.style.textDecoration = 'none')}
        >
          <span>Open hosted form</span>
          <ExternalLink size={12} />
        </a>
      </div>

      <style>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(6px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
};

const inputStyle = {
  padding: '12px 14px',
  borderRadius: '8px',
  border: '1px solid rgba(15, 31, 92, 0.15)',
  background: '#FFFFFF',
  color: '#0F1F5C',
  fontSize: '0.92rem',
  outline: 'none',
  transition: 'border-color 0.2s, box-shadow 0.2s',
  width: '100%',
  boxSizing: 'border-box'
};

export default FrappeLeadForm;
