import React, { useState } from 'react';
import { BarChart3, Laptop, Palette, Users, TrendingUp, Headphones, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const divisions = [
  { id: 'strategy', name: 'Strategy', division: 'Business Labs', description: 'Comprehensive business blueprints, SWOT analysis, and lead generation to build a solid foundation for growth.', tags: ['Business Blueprint', 'Market Analysis', 'KPIs'], icon: BarChart3, link: '/strategy' },
  { id: 'technology', name: 'Technology', division: 'Evolve', description: 'Custom POS systems, robust ERPs, web development, and mobile apps tailored to your scale.', tags: ['Web Dev', 'POS', 'ERP', 'Mobile Apps'], icon: Laptop, link: '/technology' },
  { id: 'marketing', name: 'Marketing', division: 'Envision', description: 'Data-driven social media marketing, compelling video production, and unique brand identities.', tags: ['Social Media', 'Branding', 'Video Ads'], icon: Palette, link: '/envision' },
  { id: 'hr', name: 'HR', division: 'Elevate', description: 'Streamlined recruitment, corporate training, and modern HR management frameworks.', tags: ['Recruitment', 'Training', 'Contracting'], icon: Users, link: '/hr' },
  { id: 'finance', name: 'Finance', division: 'Ensure', description: 'Reliable bookkeeping, taxation advice, auditing, and strategic cash flow management.', tags: ['Accounting', 'Taxation', 'Auditing'], icon: TrendingUp, link: '/finance' },
  { id: 'sales', name: 'Sales', division: 'Engage', description: 'Empathetic customer support and proactive outbound sales to drive conversion.', tags: ['Outbound Sales', 'Call Center', 'Support'], icon: Headphones, link: '/engage' },
];

function ServiceConstellation() {
  const [activeId, setActiveId] = useState('technology');
  const activeDivision = divisions.find(({ id }) => id === activeId) ?? divisions[0];
  const ActiveIcon = activeDivision.icon;

  return (
    <section id="services" className="division-section" aria-labelledby="division-title">
      <div className="container">
        <div className="division-heading">
          <p className="home-eyebrow">Our Expertise</p>
          <h2 id="division-title">Everything Under <span>One Roof</span></h2>
          <p>Six expert divisions working together to power every aspect of your business growth.</p>
        </div>

        <div className="division-layout">
          <div className="division-list" role="tablist" aria-label="Explore ESafe divisions" aria-orientation="vertical">
            {divisions.map(({ id, name, division, description, icon: Icon }, index) => (
              <button
                key={id}
                className={`division-option${id === activeId ? ' is-active' : ''}`}
                id={`division-tab-${id}`}
                type="button"
                role="tab"
                aria-selected={id === activeId}
                aria-controls="division-panel"
                onClick={() => setActiveId(id)}
                onKeyDown={(event) => {
                  if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
                  event.preventDefault();
                  const current = divisions.findIndex((item) => item.id === id);
                  const next = event.key === 'ArrowDown'
                    ? (current + 1) % divisions.length
                    : (current - 1 + divisions.length) % divisions.length;
                  setActiveId(divisions[next].id);
                  document.getElementById(`division-tab-${divisions[next].id}`)?.focus();
                }}
              >
                <span className="division-option-index">0{index + 1}</span>
                <Icon size={20} aria-hidden="true" />
                <span className="division-option-copy"><strong>{division}</strong><span>{name}</span></span>
                <ArrowRight className="division-option-arrow" size={18} aria-hidden="true" />
                <span className="division-option-description">{description}</span>
              </button>
            ))}
          </div>

          <div className="division-detail" id="division-panel" role="tabpanel" aria-labelledby={`division-tab-${activeDivision.id}`}>
            <img src="/esafe_tech.png" alt="Connected business systems and technology" className="division-detail-image" />
            <div className="division-detail-content">
              <span className="division-detail-icon"><ActiveIcon size={22} aria-hidden="true" /></span>
              <p className="division-detail-label">{activeDivision.division}</p>
              <h3>{activeDivision.name}</h3>
              <p className="division-detail-description">{activeDivision.description}</p>
              <ul className="division-tags" aria-label={`${activeDivision.name} services`}>
                {activeDivision.tags.map((tag) => <li key={tag}>{tag}</li>)}
              </ul>
              <Link className="division-detail-link" to={activeDivision.link}>Explore {activeDivision.division} <ArrowRight size={17} aria-hidden="true" /></Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ServiceConstellation;
