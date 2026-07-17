import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { BarChart3, Laptop, Palette, Users, TrendingUp, Headphones, ArrowRight } from 'lucide-react';

const divisions = [
  {
    id: 'strategy',
    label: 'Strategy',
    fullTitle: 'Business Labs',
    desc: 'Comprehensive business blueprints, SWOT analysis, and lead generation to build a solid foundation.',
    link: '/strategy',
    tags: ['Business Blueprint', 'Market Analysis', 'KPIs'],
    icon: BarChart3,
    color: '#6366F1',    // Indigo
    angle: 0,
  },
  {
    id: 'tech',
    label: 'Technology',
    fullTitle: 'Evolve',
    desc: 'Custom POS systems, robust ERPs, Web Development, and Mobile apps tailored to your scale.',
    link: '/technology',
    tags: ['Web Dev', 'POS', 'ERP', 'Mobile Apps'],
    icon: Laptop,
    color: '#2563EB',    // Blue
    angle: 60,
  },
  {
    id: 'marketing',
    label: 'Marketing',
    fullTitle: 'Envision',
    desc: 'Data-driven social media marketing, compelling video production, and unique brand identities.',
    link: '/envision',
    tags: ['Social Media', 'Branding', 'Video Ads'],
    icon: Palette,
    color: '#0EA5E9',    // Sky
    angle: 120,
  },
  {
    id: 'hr',
    label: 'HR',
    fullTitle: 'Elevate',
    desc: 'Streamlined recruitment, corporate training, and modern HR management frameworks.',
    link: '/hr',
    tags: ['Recruitment', 'Training', 'Contracting'],
    icon: Users,
    color: '#10B981',    // Emerald
    angle: 180,
  },
  {
    id: 'finance',
    label: 'Finance',
    fullTitle: 'Ensure',
    desc: 'Reliable bookkeeping, taxation advice, auditing, and strategic cash flow management.',
    link: '/finance',
    tags: ['Accounting', 'Taxation', 'Auditing'],
    icon: TrendingUp,
    color: '#F59E0B',    // Amber
    angle: 240,
  },
  {
    id: 'sales',
    label: 'Sales',
    fullTitle: 'Engage',
    desc: 'Empathetic customer support and proactive outbound sales to drive conversion.',
    link: '/engage',
    tags: ['Outbound Sales', 'Call Center', 'Support'],
    icon: Headphones,
    color: '#EF4444',    // Red
    angle: 300,
  },
];

const ServiceConstellation = () => {
  const [active, setActive] = useState(null);

  // Responsive orbit radius
  const orbitRadius = 220;
  const centerX = 320;
  const centerY = 320;
  const viewBox = 640;

  const getNodePos = (angleDeg) => {
    const rad = (angleDeg - 90) * (Math.PI / 180);
    return {
      x: centerX + orbitRadius * Math.cos(rad),
      y: centerY + orbitRadius * Math.sin(rad),
    };
  };

  const activeDivision = active !== null ? divisions[active] : null;

  return (
    <section id="services" className="constellation-section">
      <div className="container">
        {/* Section Header */}
        <div className="constellation-header">
          <span className="constellation-eyebrow">OUR EXPERTISE</span>
          <h2 className="constellation-title">
            Everything Under One Roof
          </h2>
          <p className="constellation-subtitle">
            Six expert divisions working together to power every aspect of your business growth.
          </p>
        </div>

        <div className="constellation-layout">
          {/* LEFT: Interactive SVG Constellation */}
          <div className="constellation-visual">
            <svg
              viewBox={`0 0 ${viewBox} ${viewBox}`}
              className="constellation-svg"
            >
              <defs>
                {divisions.map((d, i) => (
                  <radialGradient key={`grad-${i}`} id={`glow-${d.id}`} cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor={d.color} stopOpacity="0.4" />
                    <stop offset="100%" stopColor={d.color} stopOpacity="0" />
                  </radialGradient>
                ))}
                <radialGradient id="center-glow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#2563EB" stopOpacity="0.15" />
                  <stop offset="100%" stopColor="#2563EB" stopOpacity="0" />
                </radialGradient>
              </defs>

              {/* Orbit ring */}
              <circle
                cx={centerX} cy={centerY} r={orbitRadius}
                fill="none"
                stroke="rgba(255, 255, 255, 0.08)"
                strokeWidth="1.5"
                strokeDasharray="6 6"
              />

              {/* Connection lines from center to each node */}
              {divisions.map((d, i) => {
                const pos = getNodePos(d.angle);
                const isActive = active === i;
                return (
                  <line
                    key={`line-${i}`}
                    x1={centerX} y1={centerY}
                    x2={pos.x} y2={pos.y}
                    stroke={isActive ? d.color : 'rgba(255, 255, 255, 0.1)'}
                    strokeWidth={isActive ? 2 : 1}
                    style={{ transition: 'stroke 0.4s, stroke-width 0.4s' }}
                  />
                );
              })}

              {/* Center hub */}
              <circle cx={centerX} cy={centerY} r="80" fill="url(#center-glow)" />
              <circle
                cx={centerX} cy={centerY} r="52"
                fill="var(--navy, #0F1F5C)"
                stroke="rgba(37, 99, 235, 0.3)"
                strokeWidth="2"
              />
              <text
                x={centerX} y={centerY - 8}
                textAnchor="middle"
                fill="white"
                fontFamily="'Plus Jakarta Sans', sans-serif"
                fontWeight="800"
                fontSize="18"
              >
                ESafe
              </text>
              <text
                x={centerX} y={centerY + 14}
                textAnchor="middle"
                fill="rgba(255,255,255,0.6)"
                fontFamily="'Inter', sans-serif"
                fontWeight="500"
                fontSize="10"
              >
                6 Divisions
              </text>

              {/* Orbital nodes */}
              {divisions.map((d, i) => {
                const pos = getNodePos(d.angle);
                const isActive = active === i;
                const IconComp = d.icon;
                const nodeRadius = isActive ? 44 : 36;

                return (
                  <g
                    key={`node-${i}`}
                    style={{ cursor: 'pointer', transition: 'transform 0.4s' }}
                    onMouseEnter={() => setActive(i)}
                    onMouseLeave={() => setActive(null)}
                  >
                    {/* Glow behind node */}
                    {isActive && (
                      <circle
                        cx={pos.x} cy={pos.y} r={nodeRadius + 24}
                        fill={`url(#glow-${d.id})`}
                        style={{ transition: 'r 0.3s' }}
                      />
                    )}

                    {/* Node bg circle */}
                    <circle
                      cx={pos.x} cy={pos.y} r={nodeRadius}
                      fill={isActive ? d.color : 'white'}
                      stroke={isActive ? d.color : 'rgba(15,31,92,0.1)'}
                      strokeWidth={isActive ? 2.5 : 1.5}
                      style={{
                        transition: 'fill 0.35s, stroke 0.35s, r 0.35s',
                        filter: isActive ? `drop-shadow(0 4px 20px ${d.color}50)` : 'none'
                      }}
                    />

                    {/* Icon — use foreignObject for React icons */}
                    <foreignObject
                      x={pos.x - 20} y={pos.y - 20}
                      width="40" height="40"
                      style={{ pointerEvents: 'none' }}
                    >
                      <div xmlns="http://www.w3.org/1999/xhtml" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '100%', height: '100%' }}>
                        <IconComp size={24} color={isActive ? 'white' : d.color} strokeWidth={2} />
                      </div>
                    </foreignObject>

                    {/* Label below node */}
                    <text
                      x={pos.x}
                      y={pos.y + nodeRadius + 18}
                      textAnchor="middle"
                      fill={isActive ? d.color : '#94A3B8'}
                      fontFamily="'Plus Jakarta Sans', sans-serif"
                      fontWeight="700"
                      fontSize="12"
                      style={{ transition: 'fill 0.3s', pointerEvents: 'none' }}
                    >
                      {d.label}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* RIGHT: Detail Panel */}
          <div className="constellation-detail-panel">
            {activeDivision ? (
              <div
                className="constellation-detail-card active"
                key={activeDivision.id}
                style={{ '--accent': activeDivision.color }}
              >
                <div className="detail-accent-bar" style={{ background: activeDivision.color }} />
                <div className="detail-icon-wrap" style={{ background: `${activeDivision.color}15` }}>
                  <activeDivision.icon size={28} color={activeDivision.color} strokeWidth={2} />
                </div>
                <span className="detail-eyebrow" style={{ color: activeDivision.color }}>
                  {activeDivision.fullTitle}
                </span>
                <h3 className="detail-title">{activeDivision.label}</h3>
                <p className="detail-desc">{activeDivision.desc}</p>
                <div className="detail-tags">
                  {activeDivision.tags.map((tag, ti) => (
                    <span key={ti} className="detail-tag" style={{
                      background: `${activeDivision.color}10`,
                      color: activeDivision.color,
                      borderColor: `${activeDivision.color}30`
                    }}>
                      {tag}
                    </span>
                  ))}
                </div>
                <Link to={activeDivision.link} className="detail-cta" style={{ background: activeDivision.color }}>
                  Explore Division <ArrowRight size={16} />
                </Link>
              </div>
            ) : (
              <div className="constellation-detail-card idle">
                <div className="idle-icon">
                  <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
                    <circle cx="24" cy="24" r="23" stroke="rgba(37,99,235,0.15)" strokeWidth="2" strokeDasharray="4 4" />
                    <path d="M18 24h12M24 18v12" stroke="rgba(37,99,235,0.3)" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                </div>
                <h3 className="idle-title">Hover a Division</h3>
                <p className="idle-desc">
                  Explore each of our six expert divisions by hovering over a node on the constellation.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* MOBILE FALLBACK — stacked cards */}
        <div className="constellation-mobile-cards">
          {divisions.map((d, i) => {
            const IconComp = d.icon;
            return (
              <div key={i} className="mobile-division-card" style={{ '--accent': d.color }}>
                <div className="mobile-card-accent" style={{ background: d.color }} />
                <div className="mobile-card-icon" style={{ background: `${d.color}15` }}>
                  <IconComp size={22} color={d.color} strokeWidth={2} />
                </div>
                <div className="mobile-card-body">
                  <span className="mobile-card-eyebrow" style={{ color: d.color }}>{d.fullTitle}</span>
                  <h4 className="mobile-card-title">{d.label}</h4>
                  <p className="mobile-card-desc">{d.desc}</p>
                  <div className="mobile-card-tags">
                    {d.tags.map((tag, ti) => (
                      <span key={ti} style={{
                        background: `${d.color}10`,
                        color: d.color,
                        borderColor: `${d.color}30`
                      }}>
                        {tag}
                      </span>
                    ))}
                  </div>
                  <Link to={d.link} className="mobile-card-cta" style={{ color: d.color }}>
                    Explore <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ServiceConstellation;
