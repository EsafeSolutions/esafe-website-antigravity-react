import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { BarChart3, Laptop, Palette, Users, TrendingUp, Headphones, ArrowRight, Sparkles } from 'lucide-react';

const divisions = [
  {
    id: 'strategy',
    label: 'Strategy',
    fullTitle: 'Business Labs',
    desc: 'Comprehensive business blueprints, SWOT analysis, and lead generation to build a solid foundation for growth.',
    link: '/strategy',
    tags: ['Business Blueprint', 'Market Analysis', 'KPIs'],
    icon: BarChart3,
    color: '#6366F1',
    gradient: 'linear-gradient(135deg, #6366F1 0%, #818CF8 100%)',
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
    color: '#2563EB',
    gradient: 'linear-gradient(135deg, #2563EB 0%, #3B82F6 100%)',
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
    color: '#0EA5E9',
    gradient: 'linear-gradient(135deg, #0EA5E9 0%, #38BDF8 100%)',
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
    color: '#10B981',
    gradient: 'linear-gradient(135deg, #10B981 0%, #34D399 100%)',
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
    color: '#F59E0B',
    gradient: 'linear-gradient(135deg, #F59E0B 0%, #FBBF24 100%)',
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
    color: '#EF4444',
    gradient: 'linear-gradient(135deg, #EF4444 0%, #F87171 100%)',
    angle: 300,
  },
];

// Pre-computed particles for floating constellation background
const staticParticles = [
  { id: 0, size: 2.4, x: 12, y: 18, duration: 18, delay: 1.2, opacity: 0.25 },
  { id: 1, size: 1.8, x: 45, y: 72, duration: 22, delay: 3.5, opacity: 0.18 },
  { id: 2, size: 3.2, x: 88, y: 34, duration: 16, delay: 0.5, opacity: 0.35 },
  { id: 3, size: 1.5, x: 28, y: 85, duration: 24, delay: 4.1, opacity: 0.15 },
  { id: 4, size: 2.9, x: 67, y: 15, duration: 19, delay: 2.8, opacity: 0.3 },
  { id: 5, size: 2.1, x: 92, y: 62, duration: 21, delay: 5.2, opacity: 0.22 },
  { id: 6, size: 3.5, x: 38, y: 44, duration: 17, delay: 1.9, opacity: 0.38 },
  { id: 7, size: 1.6, x: 74, y: 88, duration: 23, delay: 6.4, opacity: 0.19 },
  { id: 8, size: 2.7, x: 15, y: 55, duration: 20, delay: 3.1, opacity: 0.28 },
  { id: 9, size: 2.0, x: 52, y: 28, duration: 25, delay: 0.8, opacity: 0.2 },
  { id: 10, size: 3.0, x: 81, y: 77, duration: 16, delay: 4.7, opacity: 0.32 },
  { id: 11, size: 1.7, x: 22, y: 92, duration: 22, delay: 2.3, opacity: 0.16 },
  { id: 12, size: 2.5, x: 61, y: 48, duration: 18, delay: 5.8, opacity: 0.27 },
  { id: 13, size: 3.3, x: 34, y: 12, duration: 19, delay: 1.5, opacity: 0.34 },
  { id: 14, size: 1.9, x: 95, y: 22, duration: 24, delay: 3.9, opacity: 0.21 },
  { id: 15, size: 2.8, x: 48, y: 65, duration: 17, delay: 6.0, opacity: 0.29 },
  { id: 16, size: 2.2, x: 8, y: 38, duration: 21, delay: 2.1, opacity: 0.24 },
  { id: 17, size: 3.1, x: 78, y: 5, duration: 15, delay: 4.3, opacity: 0.33 },
  { id: 18, size: 1.4, x: 42, y: 95, duration: 23, delay: 0.3, opacity: 0.14 },
  { id: 19, size: 2.6, x: 85, y: 51, duration: 20, delay: 5.0, opacity: 0.26 }
];

// Floating particles component
const FloatingParticles = () => {
  return (
    <div className="constellation-particles">
      {staticParticles.map(p => (
        <div
          key={p.id}
          className="constellation-particle"
          style={{
            width: p.size,
            height: p.size,
            left: `${p.x}%`,
            top: `${p.y}%`,
            opacity: p.opacity,
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
          }}
        />
      ))}
    </div>
  );
};

const ServiceConstellation = () => {
  const [active, setActive] = useState(null);
  const [userInteracted, setUserInteracted] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [animatedNodes, setAnimatedNodes] = useState([]);
  const sectionRef = useRef(null);
  const autoCycleRef = useRef(null);

  const orbitRadius = 200;
  const centerX = 300;
  const centerY = 300;
  const viewBox = 600;

  const getNodePos = (angleDeg) => {
    const rad = (angleDeg - 90) * (Math.PI / 180);
    return {
      x: centerX + orbitRadius * Math.cos(rad),
      y: centerY + orbitRadius * Math.sin(rad),
    };
  };

  // Intersection observer for scroll reveal
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          // Stagger node animations
          divisions.forEach((_, i) => {
            setTimeout(() => {
              setAnimatedNodes(prev => [...prev, i]);
            }, 200 + i * 120);
          });
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  // Auto-cycle through divisions when user hasn't interacted
  useEffect(() => {
    if (userInteracted) return;

    const startAutoCycle = () => {
      let index = 0;
      autoCycleRef.current = setInterval(() => {
        setActive(index);
        index = (index + 1) % divisions.length;
      }, 3000);
    };

    // Start auto-cycle after the staggered entrance completes
    const timeout = setTimeout(startAutoCycle, 2000);

    return () => {
      clearTimeout(timeout);
      if (autoCycleRef.current) clearInterval(autoCycleRef.current);
    };
  }, [userInteracted]);

  const handleNodeClick = useCallback((index) => {
    setUserInteracted(true);
    if (autoCycleRef.current) clearInterval(autoCycleRef.current);
    setActive(prev => prev === index ? null : index);
  }, []);

  const handleNodeHover = useCallback((index) => {
    setUserInteracted(true);
    if (autoCycleRef.current) clearInterval(autoCycleRef.current);
    setActive(index);
  }, []);

  const activeDivision = active !== null ? divisions[active] : null;

  return (
    <section id="services" className="constellation-section" ref={sectionRef}>
      <FloatingParticles />
      
      {/* Ambient glow effects */}
      <div className="constellation-ambient-glow glow-1" />
      <div className="constellation-ambient-glow glow-2" />

      <div className="container">
        {/* Section Header with staggered animation */}
        <div className={`constellation-header ${isVisible ? 'animate-in' : ''}`}>
          <span className="constellation-eyebrow">
            <Sparkles size={14} style={{ marginRight: 6, verticalAlign: 'middle' }} />
            OUR EXPERTISE
          </span>
          <h2 className="constellation-title">
            Everything Under <span className="title-gradient">One Roof</span>
          </h2>
          <p className="constellation-subtitle">
            Six expert divisions working together to power every aspect of your business growth.
          </p>
        </div>

        <div className="constellation-layout">
          {/* LEFT: Interactive SVG Constellation */}
          <div className={`constellation-visual ${isVisible ? 'animate-in' : ''}`}>
            <svg
              viewBox={`0 0 ${viewBox} ${viewBox}`}
              className="constellation-svg"
            >
              <defs>
                {divisions.map((d, i) => (
                  <React.Fragment key={`defs-${i}`}>
                    <radialGradient id={`glow-${d.id}`} cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor={d.color} stopOpacity="0.5" />
                      <stop offset="100%" stopColor={d.color} stopOpacity="0" />
                    </radialGradient>
                    <linearGradient id={`line-grad-${d.id}`} x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor={d.color} stopOpacity="0.6" />
                      <stop offset="100%" stopColor={d.color} stopOpacity="0.1" />
                    </linearGradient>
                  </React.Fragment>
                ))}
                <radialGradient id="center-glow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#2563EB" stopOpacity="0.2" />
                  <stop offset="100%" stopColor="#2563EB" stopOpacity="0" />
                </radialGradient>
                <filter id="glow-filter">
                  <feGaussianBlur stdDeviation="4" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {/* Animated orbit rings */}
              <circle
                cx={centerX} cy={centerY} r={orbitRadius}
                fill="none"
                stroke="rgba(255, 255, 255, 0.06)"
                strokeWidth="1"
                className="orbit-ring"
              />
              <circle
                cx={centerX} cy={centerY} r={orbitRadius}
                fill="none"
                stroke="rgba(255, 255, 255, 0.04)"
                strokeWidth="1"
                strokeDasharray="8 12"
                className="orbit-ring-dashed"
              />
              {/* Inner orbit ring */}
              <circle
                cx={centerX} cy={centerY} r={orbitRadius * 0.5}
                fill="none"
                stroke="rgba(255, 255, 255, 0.03)"
                strokeWidth="0.5"
                strokeDasharray="4 8"
                className="orbit-ring-inner"
              />

              {/* Connection lines from center to each node */}
              {divisions.map((d, i) => {
                const pos = getNodePos(d.angle);
                const isActive = active === i;
                const isAnimated = animatedNodes.includes(i);
                return (
                  <g key={`line-${i}`}>
                    {/* Glow line when active */}
                    {isActive && (
                      <line
                        x1={centerX} y1={centerY}
                        x2={pos.x} y2={pos.y}
                        stroke={d.color}
                        strokeWidth="4"
                        strokeOpacity="0.15"
                        filter="url(#glow-filter)"
                        className="connection-glow"
                      />
                    )}
                    <line
                      x1={centerX} y1={centerY}
                      x2={pos.x} y2={pos.y}
                      stroke={isActive ? d.color : 'rgba(255, 255, 255, 0.08)'}
                      strokeWidth={isActive ? 2 : 1}
                      strokeDasharray={isActive ? 'none' : '4 4'}
                      className={`connection-line ${isAnimated ? 'animated' : ''}`}
                      style={{
                        transition: 'stroke 0.5s ease, stroke-width 0.5s ease',
                      }}
                    />
                    {/* Traveling dot on active line */}
                    {isActive && (
                      <circle r="3" fill={d.color} className="traveling-dot">
                        <animateMotion
                          dur="2s"
                          repeatCount="indefinite"
                          path={`M${centerX},${centerY} L${pos.x},${pos.y}`}
                        />
                      </circle>
                    )}
                  </g>
                );
              })}

              {/* Center hub — animated pulse */}
              <circle cx={centerX} cy={centerY} r="90" fill="url(#center-glow)" className="center-pulse" />
              <circle
                cx={centerX} cy={centerY} r="56"
                fill={activeDivision ? `${activeDivision.color}15` : 'rgba(15, 31, 92, 0.8)'}
                stroke={activeDivision ? activeDivision.color : 'rgba(37, 99, 235, 0.3)'}
                strokeWidth="2"
                className="center-hub"
                style={{ transition: 'fill 0.5s ease, stroke 0.5s ease' }}
              />
              <text
                x={centerX} y={centerY - 8}
                textAnchor="middle"
                fill="white"
                fontFamily="'Plus Jakarta Sans', sans-serif"
                fontWeight="800"
                fontSize="20"
                className="center-text"
              >
                ESafe
              </text>
              <text
                x={centerX} y={centerY + 16}
                textAnchor="middle"
                fill="rgba(255,255,255,0.5)"
                fontFamily="'Inter', sans-serif"
                fontWeight="500"
                fontSize="11"
              >
                6 Divisions
              </text>

              {/* Orbital nodes */}
              {divisions.map((d, i) => {
                const pos = getNodePos(d.angle);
                const isActive = active === i;
                const isAnimated = animatedNodes.includes(i);
                const IconComp = d.icon;
                const nodeRadius = isActive ? 42 : 34;

                return (
                  <g
                    key={`node-${i}`}
                    className={`constellation-node ${isAnimated ? 'node-visible' : 'node-hidden'} ${isActive ? 'node-active' : ''}`}
                    style={{ cursor: 'pointer' }}
                    onMouseEnter={() => handleNodeHover(i)}
                    onClick={() => handleNodeClick(i)}
                  >
                    {/* Outer glow ring */}
                    <circle
                      cx={pos.x} cy={pos.y}
                      r={isActive ? nodeRadius + 30 : nodeRadius + 8}
                      fill={isActive ? `url(#glow-${d.id})` : 'transparent'}
                      style={{ transition: 'r 0.4s ease, fill 0.4s ease' }}
                    />

                    {/* Pulsing ring when active */}
                    {isActive && (
                      <circle
                        cx={pos.x} cy={pos.y}
                        r={nodeRadius + 4}
                        fill="none"
                        stroke={d.color}
                        strokeWidth="1.5"
                        strokeOpacity="0.4"
                        className="pulse-ring"
                      />
                    )}

                    {/* Node bg circle */}
                    <circle
                      cx={pos.x} cy={pos.y} r={nodeRadius}
                      fill={isActive ? d.color : 'rgba(255,255,255,0.95)'}
                      stroke={isActive ? 'rgba(255,255,255,0.3)' : 'rgba(15,31,92,0.08)'}
                      strokeWidth={isActive ? 2 : 1.5}
                      style={{
                        transition: 'fill 0.4s ease, stroke 0.4s ease, r 0.4s ease',
                        filter: isActive ? `drop-shadow(0 8px 24px ${d.color}60)` : 'drop-shadow(0 4px 12px rgba(0,0,0,0.08))'
                      }}
                    />

                    {/* Icon */}
                    <foreignObject
                      x={pos.x - 16} y={pos.y - 16}
                      width="32" height="32"
                      style={{ pointerEvents: 'none' }}
                    >
                      <div xmlns="http://www.w3.org/1999/xhtml" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '100%', height: '100%' }}>
                        <IconComp size={22} color={isActive ? 'white' : d.color} strokeWidth={2} />
                      </div>
                    </foreignObject>

                    {/* Label below node */}
                    <text
                      x={pos.x}
                      y={pos.y + nodeRadius + 20}
                      textAnchor="middle"
                      fill={isActive ? 'white' : 'rgba(255,255,255,0.5)'}
                      fontFamily="'Plus Jakarta Sans', sans-serif"
                      fontWeight={isActive ? '800' : '600'}
                      fontSize={isActive ? '13' : '11'}
                      style={{ transition: 'fill 0.3s, font-size 0.3s, font-weight 0.3s' }}
                    >
                      {d.label}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* RIGHT: Detail Panel */}
          <div className={`constellation-detail-panel ${isVisible ? 'animate-in' : ''}`}>
            {activeDivision ? (
              <div
                className="constellation-detail-card active"
                key={activeDivision.id}
                style={{ '--accent': activeDivision.color }}
              >
                {/* Gradient accent bar */}
                <div className="detail-accent-bar" style={{ background: activeDivision.gradient }} />
                
                {/* Ambient glow inside card */}
                <div className="detail-card-glow" style={{ background: `radial-gradient(circle at 20% 20%, ${activeDivision.color}15 0%, transparent 60%)` }} />
                
                <div className="detail-content">
                  <div className="detail-icon-wrap" style={{ background: `${activeDivision.color}18` }}>
                    <activeDivision.icon size={28} color={activeDivision.color} strokeWidth={2} />
                  </div>
                  <span className="detail-eyebrow" style={{ color: activeDivision.color }}>
                    {activeDivision.fullTitle}
                  </span>
                  <h3 className="detail-title">{activeDivision.label}</h3>
                  <p className="detail-desc">{activeDivision.desc}</p>
                  <div className="detail-tags">
                    {activeDivision.tags.map((tag, ti) => (
                      <span
                        key={ti}
                        className="detail-tag"
                        style={{
                          background: `${activeDivision.color}12`,
                          color: activeDivision.color,
                          borderColor: `${activeDivision.color}25`,
                          animationDelay: `${ti * 0.08}s`
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <Link to={activeDivision.link} className="detail-cta" style={{ background: activeDivision.gradient }}>
                    <span>Explore Division</span>
                    <ArrowRight size={16} className="cta-arrow" />
                  </Link>
                </div>
              </div>
            ) : (
              <div className="constellation-detail-card idle">
                <div className="idle-rings">
                  <div className="idle-ring ring-1" />
                  <div className="idle-ring ring-2" />
                  <div className="idle-ring ring-3" />
                </div>
                <div className="idle-icon">
                  <svg width="52" height="52" viewBox="0 0 52 52" fill="none">
                    <circle cx="26" cy="26" r="25" stroke="rgba(37,99,235,0.15)" strokeWidth="2" strokeDasharray="4 4" className="idle-circle-anim" />
                    <path d="M19 26h14M26 19v14" stroke="rgba(37,99,235,0.3)" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                </div>
                <h3 className="idle-title">Select a Division</h3>
                <p className="idle-desc">
                  Click or hover on any node to explore our six expert divisions.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* MOBILE FALLBACK — animated stacked cards */}
        <div className={`constellation-mobile-cards ${isVisible ? 'animate-in' : ''}`}>
          {divisions.map((d, i) => {
            const IconComp = d.icon;
            return (
              <div
                key={i}
                className="mobile-division-card"
                style={{
                  '--accent': d.color,
                  animationDelay: `${i * 0.1}s`
                }}
              >
                <div className="mobile-card-accent" style={{ background: d.gradient }} />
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
