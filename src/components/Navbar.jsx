import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import SearchModal from './SearchModal';

const Navbar = () => {
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [openAccordion, setOpenAccordion] = useState(null);

  const toggleMobileNav = () => {
    setIsMobileOpen(prev => !prev);
    setOpenAccordion(null);
  };

  const closeMobileNav = () => {
    setIsMobileOpen(false);
    setOpenAccordion(null);
  };

  const toggleAccordion = (key) => {
    setOpenAccordion(prev => prev === key ? null : key);
  };



  // Lock body scroll when mobile nav is open
  useEffect(() => {
    if (isMobileOpen) {
      document.body.style.overflow = 'hidden';
      document.body.classList.add('mobile-menu-open');
    } else {
      document.body.style.overflow = '';
      document.body.classList.remove('mobile-menu-open');
    }
    return () => {
      document.body.style.overflow = '';
      document.body.classList.remove('mobile-menu-open');
    };
  }, [isMobileOpen]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsSearchOpen(true);
      }
      if (e.key === 'Escape') {
        setIsSearchOpen(false);
        setIsMobileOpen(false);
        setOpenAccordion(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Mobile accordion data
  const mobileMenuSections = [
    {
      key: 'who',
      title: 'Who We Are',
      link: '/who-we-are',
      children: [
        { label: 'About Us', to: '/about' },
        { label: 'Contact Us', to: '/contact' },
        { label: 'Leadership & Experts', to: '/about#team' },
        { label: 'Core Values', to: '/about#values' },
        { label: 'Careers', to: '/careers' },
        { label: 'Community', to: '/community' },
        { label: 'Blog', to: '/blog' },
        { label: 'Clients & Partners', to: '/clients' },
      ]
    },
    {
      key: 'what',
      title: 'What We Do',
      link: '/#services',
      children: [
        { label: 'Business Labs — Strategy & Research', to: '/strategy' },
        { label: 'Evolve — Technology Solutions', to: '/technology' },
        { label: 'Envision — Marketing & Design', to: '/envision' },
        { label: 'Elevate — HR Management', to: '/hr' },
        { label: 'Ensure — Finance Solutions', to: '/finance' },
        { label: 'Engage — Sales & Call Center', to: '/engage' },
      ]
    },
    {
      key: 'solutions',
      title: 'Our Solutions',
      link: '/solutions',
      children: [
        { label: 'All Products', to: '/products' },
{ label: 'Distribution Manager', to: '/distribution-manager' },
{ label: 'Project Manager & Planning', to: '/project-manager' },
{ label: 'CashFlow & Finance', to: '/cashflow-finance' },
{ label: 'MBCI', to: '/mbci' },
{ label: 'Enterprise ERP', to: '/erp' },
        { label: 'POS Solutions', to: 'https://pos.esafe.lk' },
        { label: 'LMS Platform', to: '/lms' },
        { label: 'School Management', to: '/school-management' },
        { label: 'Masjidh Insight', to: '/masjidh-insight' },
      ]
    },
    {
      key: 'connect',
      title: 'Connect',
      link: '/contact',
      children: [
        { label: 'Contact Us', to: '/contact' },
        { label: 'Clients & Partners', to: '/clients' },
        { label: 'Careers', to: '/careers' },
        { label: 'Community', to: '/community' },
        { label: 'Blog & Insights', to: '/blog' },
      ]
    },
  ];

  return (
    <>
      <header id="header" className={isScrolled ? 'scrolled' : ''}>
        <nav className="container nav-container" aria-label="Main navigation">
          <Link to="/" className="logo">
            <img src="/logo-horizontal-dark.png" alt="ESafe Solutions" className="logo-img" id="navLogo" />
          </Link>
          <ul className="nav-links">
            <li className="dropdown mega-dropdown">
              <Link to="/who-we-are" className="nav-link dropdown-toggle">
                Who We Are 
                <svg className="dropdown-caret" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="m6 9 6 6 6-6"/>
                </svg>
              </Link>
              <div className="mega-menu" style={{ minHeight: '250px' }}>
                <div className="mega-menu-content">
                  <div className="mega-menu-column">
                    <div className="mega-menu-col-title">Company Profile</div>
                    <div className="mega-menu-group">
                      <Link to="/about" className="mega-menu-group-title">About Us</Link>
                      <p style={{ fontSize: '0.8rem', margin: '4px 0 0 0', color: 'var(--text-muted)', lineHeight: '1.4', fontWeight: '400' }}>Our history, vision, and operational strategy.</p>
                    </div>
                    <div className="mega-menu-group">
                      <Link to="/about#team" className="mega-menu-group-title">Leadership &amp; Experts</Link>
                      <p style={{ fontSize: '0.8rem', margin: '4px 0 0 0', color: 'var(--text-muted)', lineHeight: '1.4', fontWeight: '400' }}>Meet the team driving ESafe's technology and solutions.</p>
                    </div>
                    <div className="mega-menu-group">
                      <Link to="/about#values" className="mega-menu-group-title">Core Values</Link>
                      <p style={{ fontSize: '0.8rem', margin: '4px 0 0 0', color: 'var(--text-muted)', lineHeight: '1.4', fontWeight: '400' }}>Our standards for security, innovation, and client centricity.</p>
                    </div>
                  </div>
                  <div className="mega-menu-column">
                    <div className="mega-menu-col-title">Culture &amp; Impact</div>
                    <div className="mega-menu-group">
                      <Link to="/careers" className="mega-menu-group-title">Careers</Link>
                      <p style={{ fontSize: '0.8rem', margin: '4px 0 0 0', color: 'var(--text-muted)', lineHeight: '1.4', fontWeight: '400' }}>Explore open opportunities and join our rapid-delivery teams.</p>
                    </div>
                    <div className="mega-menu-group">
                      <Link to="/community" className="mega-menu-group-title">Community</Link>
                      <p style={{ fontSize: '0.8rem', margin: '4px 0 0 0', color: 'var(--text-muted)', lineHeight: '1.4', fontWeight: '400' }}>Developer forums, open-source projects, and support threads.</p>
                    </div>
                    <div className="mega-menu-group">
                      <Link to="/about#csr" className="mega-menu-group-title">Social Responsibility</Link>
                      <p style={{ fontSize: '0.8rem', margin: '4px 0 0 0', color: 'var(--text-muted)', lineHeight: '1.4', fontWeight: '400' }}>Nurturing tech talent and supporting schools in Sri Lanka.</p>
                    </div>
                    <div className="mega-menu-group">
                      <Link to="/blog" className="mega-menu-group-title">Blog</Link>
                      <p style={{ fontSize: '0.8rem', margin: '4px 0 0 0', color: 'var(--text-muted)', lineHeight: '1.4', fontWeight: '400' }}>Read our latest insights, case studies, and technology updates.</p>
                    </div>
                  </div>
                  <div className="mega-menu-column">
                    <div className="mega-menu-col-title">Trust &amp; Relations</div>
                    <div className="mega-menu-group">
                      <Link to="/clients" className="mega-menu-group-title">Clients &amp; Partners</Link>
                      <p style={{ fontSize: '0.8rem', margin: '4px 0 0 0', color: 'var(--text-muted)', lineHeight: '1.4', fontWeight: '400' }}>Our global network, partnerships, and customer success stories.</p>
                    </div>
                    <div className="mega-menu-group">
                      <Link to="/about#sustainability" className="mega-menu-group-title">Sustainability &amp; Ethics</Link>
                      <p style={{ fontSize: '0.8rem', margin: '4px 0 0 0', color: 'var(--text-muted)', lineHeight: '1.4', fontWeight: '400' }}>Green cloud hosting environments and ethical business standards.</p>
                    </div>
                  </div>
                </div>
              </div>
            </li>
            
            <li className="dropdown mega-dropdown">
              <Link to="/#services" className="nav-link dropdown-toggle">
                What We Do 
                <svg className="dropdown-caret" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="m6 9 6 6 6-6"/>
                </svg>
              </Link>
              <div className="mega-menu">
                <div className="mega-menu-content">
                  <div className="mega-menu-column">
                    <div className="mega-menu-col-title">Strategy &amp; Growth</div>
                    <div className="mega-menu-group">
                      <Link to="/strategy" className="mega-menu-group-title">Business Labs - Strategy &amp; Research</Link>
                      <ul className="mega-menu-list tree-branch">
                        <li><Link to="/strategy#blueprint">Business Blueprint</Link></li>
                        <li><Link to="/strategy#bpmn">BPMN &amp; KPIs</Link></li>
                        <li><Link to="/strategy#market">Market Analysis</Link></li>
                        <li><Link to="/strategy#growth">Growth Strategy</Link></li>
                      </ul>
                    </div>
                    <div className="mega-menu-group">
                      <Link to="/hr" className="mega-menu-group-title"><strong className="e-bold">E</strong>levate - HR Management</Link>
                      <ul className="mega-menu-list tree-branch">
                        <li><Link to="/hr#recruitment">Recruitment &amp; Contracting</Link></li>
                        <li><Link to="/hr#training">Corporate Training</Link></li>
                        <li><Link to="/hr#management">Management Solutions</Link></li>
                        <li><Link to="/hr#internships">Internship Programs</Link></li>
                      </ul>
                    </div>
                  </div>
                  <div className="mega-menu-column">
                    <div className="mega-menu-col-title">Technology &amp; Finance</div>
                    <div className="mega-menu-group">
                      <Link to="/technology" className="mega-menu-group-title"><strong className="e-bold">E</strong>volve - Technology Solutions</Link>
                      <ul className="mega-menu-list tree-branch">
                        <li><Link to="/technology#systems">ERP &amp; POS Systems</Link></li>
                        <li><Link to="/technology#web">Web &amp; E-Commerce</Link></li>
                        <li><Link to="/technology#mobile">Mobile Applications</Link></li>
                        <li><Link to="/technology#ai">Automation &amp; AI</Link></li>
                      </ul>
                    </div>
                    <div className="mega-menu-group">
                      <Link to="/finance" className="mega-menu-group-title"><strong className="e-bold">E</strong>nsure - Finance Solutions</Link>
                      <ul className="mega-menu-list tree-branch">
                        <li><Link to="/finance#accounting">Accounting &amp; Auditing</Link></li>
                        <li><Link to="/finance#tax">Taxation Advice</Link></li>
                        <li><Link to="/finance#investment">Investment Management</Link></li>
                        <li><Link to="/finance#cashflow">Cash Flow Control</Link></li>
                      </ul>
                    </div>
                  </div>
                  <div className="mega-menu-column">
                    <div className="mega-menu-col-title">Creative &amp; Engagement</div>
                    <div className="mega-menu-group">
                      <Link to="/envision" className="mega-menu-group-title"><strong className="e-bold">E</strong>nvision - Marketing &amp; Design</Link>
                      <ul className="mega-menu-list tree-branch">
                        <li><Link to="/envision#branding">Creative Identity &amp; Branding</Link></li>
                        <li><Link to="/envision#uiux">UI/UX Design</Link></li>
                        <li><Link to="/envision#video">Video Production</Link></li>
                        <li><Link to="/envision#social">Social Media Strategy</Link></li>
                      </ul>
                    </div>
                    <div className="mega-menu-group">
                      <Link to="/engage" className="mega-menu-group-title"><strong className="e-bold">E</strong>ngage - Sales &amp; Call Center</Link>
                      <ul className="mega-menu-list tree-branch">
                        <li><Link to="/engage#sales">Outbound Sales Excellence</Link></li>
                        <li><Link to="/engage#support">Customer Support Reliability</Link></li>
                        <li><Link to="/engage#communication">Human-Centric Communication</Link></li>
                        <li><Link to="/engage#conversion">Conversion Optimization</Link></li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </li>

            <li className="dropdown mega-dropdown">
              <Link to="/solutions" className="nav-link dropdown-toggle">
                Our Solutions 
                <svg className="dropdown-caret" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="m6 9 6 6 6-6"/>
                </svg>
              </Link>
              <div className="mega-menu">
                <div className="mega-menu-content">
                  <div className="mega-menu-column">
                    <div className="mega-menu-col-title">Enterprise Operations</div>
                    <div className="mega-menu-group">
                      <Link to="/erp" className="mega-menu-group-title">Enterprise ERP</Link>
                      <ul className="mega-menu-list tree-branch">
                        <li><Link to="/erp">Financial Control</Link></li>
                        <li><Link to="/erp">Inventory Management</Link></li>
                        <li><Link to="/erp">Supply Chain Tracking</Link></li>
                      </ul>
                    </div>
                    <div className="mega-menu-group">
                      <Link to="https://pos.esafe.lk" className="mega-menu-group-title">POS Solutions</Link>
                      <ul className="mega-menu-list tree-branch">
                        <li><Link to="https://pos.esafe.lk">Billing &amp; Invoicing</Link></li>
                        <li><Link to="https://pos.esafe.lk">Sales Reporting</Link></li>
                        <li><Link to="https://pos.esafe.lk">Customer Loyalty</Link></li>
                      </ul>
                    </div>
                  </div>
                  <div className="mega-menu-column">
                    <div className="mega-menu-col-title">Business &amp; Planning</div>
<div className="mega-menu-group"><Link to="/products" className="mega-menu-group-title">All Products</Link></div>
<div className="mega-menu-group"><Link to="/distribution-manager" className="mega-menu-group-title">Distribution Manager</Link></div>
<div className="mega-menu-group"><Link to="/project-manager" className="mega-menu-group-title">Project Manager &amp; Planning</Link></div>
<div className="mega-menu-group"><Link to="/cashflow-finance" className="mega-menu-group-title">CashFlow &amp; Finance</Link></div>
<div className="mega-menu-group"><Link to="/mbci" className="mega-menu-group-title">MBCI</Link></div>
                    <div className="mega-menu-group">
                      <Link to="/lms" className="mega-menu-group-title">LMS Platform</Link>
                      <ul className="mega-menu-list tree-branch">
                        <li><Link to="/lms">Course Creation</Link></li>
                        <li><Link to="/lms">Student Progress</Link></li>
                        <li><Link to="/lms">Quiz &amp; Grading</Link></li>
                      </ul>
                    </div>
                  </div>
                  <div className="mega-menu-column">
                    <div className="mega-menu-col-title">Specialized Management</div>
                    <div className="mega-menu-group">
                      <Link to="/school-management" className="mega-menu-group-title">School Management</Link>
                      <ul className="mega-menu-list tree-branch">
                        <li><Link to="/school-management">Admissions Portal</Link></li>
                        <li><Link to="/school-management">Grading &amp; Reports</Link></li>
                        <li><Link to="/school-management">Fee Collections</Link></li>
                      </ul>
                    </div>
                    <div className="mega-menu-group">
                      <Link to="/masjidh-insight" className="mega-menu-group-title">Masjidh Insight</Link>
                      <ul className="mega-menu-list tree-branch">
                        <li><Link to="/masjidh-insight">Member Directory</Link></li>
                        <li><Link to="/masjidh-insight">Donation Tracker</Link></li>
                        <li><Link to="/masjidh-insight">Program Planner</Link></li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </li>

            <li className="dropdown has-dropdown">
              <Link to="/contact" className="nav-link dropdown-toggle">
                Connect 
                <svg className="dropdown-caret nav-caret" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="m6 9 6 6 6-6"/>
                </svg>
              </Link>
              <ul className="dropdown-menu">
                <li>
                  <Link to="/contact" className="dropdown-link">
                    <span className="dropdown-link-title">Contact Us</span>
                    <span className="dropdown-link-desc">Get in touch with our solutions team</span>
                  </Link>
                </li>
                <li>
                  <Link to="/clients" className="dropdown-link">
                    <span className="dropdown-link-title">Clients &amp; Partners</span>
                    <span className="dropdown-link-desc">Our global network &amp; success stories</span>
                  </Link>
                </li>
                <li>
                  <Link to="/careers" className="dropdown-link">
                    <span className="dropdown-link-title">Careers</span>
                    <span className="dropdown-link-desc">Explore open roles &amp; join our team</span>
                  </Link>
                </li>
                <li>
                  <Link to="/community" className="dropdown-link">
                    <span className="dropdown-link-title">Community</span>
                    <span className="dropdown-link-desc">Developer hub &amp; tech initiatives</span>
                  </Link>
                </li>
                <li>
                  <Link to="/blog" className="dropdown-link">
                    <span className="dropdown-link-title">Blog &amp; Insights</span>
                    <span className="dropdown-link-desc">Latest enterprise tech articles &amp; news</span>
                  </Link>
                </li>
              </ul>
            </li>
          </ul>

          <div className="nav-right">
            <button className="search-trigger" aria-label="Search" onClick={() => setIsSearchOpen(true)}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
              <span>Search...</span>
              <kbd>⌘K</kbd>
            </button>
            <Link to="/#contact" className="btn btn-primary btn-nav hide-on-mobile">Book a Consultation &rarr;</Link>
            <button className={`hamburger ${isMobileOpen ? 'active' : ''}`} aria-label={isMobileOpen ? 'Close menu' : 'Open menu'} aria-expanded={isMobileOpen} aria-controls="mobile-navigation" onClick={toggleMobileNav}>
              <span className="line line-1"></span>
              <span className="line line-2"></span>
              <span className="line line-3"></span>
            </button>
          </div>
        </nav>
      </header>

      {/* Professional Mobile Nav Overlay */}
      <div id="mobile-navigation" className={`mobile-nav-overlay ${isMobileOpen ? 'active' : ''}`} aria-hidden={!isMobileOpen}>
        <div className="mobile-nav-inner">
          {/* Accordion sections */}
          <div className="mobile-nav-sections">
            {mobileMenuSections.map((section, sIdx) => (
              <div key={section.key} className={`mobile-nav-section ${openAccordion === section.key ? 'open' : ''}`} style={{ animationDelay: `${0.05 * (sIdx + 1)}s` }}>
                <button className="mobile-nav-section-header" aria-expanded={openAccordion === section.key} aria-controls={`mobile-nav-section-${section.key}`} onClick={() => toggleAccordion(section.key)}>
                  <span className="mobile-nav-section-title">{section.title}</span>
                  <svg className="mobile-nav-chevron" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="m6 9 6 6 6-6"/>
                  </svg>
                </button>
                <div id={`mobile-nav-section-${section.key}`} className="mobile-nav-section-body">
                  <div className="mobile-nav-section-links">
                    {section.children.map((child, cIdx) => (
                      <Link key={cIdx} to={child.to} className="mobile-nav-sublink" onClick={closeMobileNav}>
                        {child.label}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            ))}

            {/* Direct links */}
            <div className="mobile-nav-direct-links">
              <Link to="/clients" className="mobile-nav-direct-link" onClick={closeMobileNav}>
                Clients & Partners
              </Link>
              <Link to="/careers" className="mobile-nav-direct-link" onClick={closeMobileNav}>
                Careers
              </Link>
              <Link to="/community" className="mobile-nav-direct-link" onClick={closeMobileNav}>
                Community
              </Link>
            </div>
          </div>

          {/* Bottom CTA */}
          <div className="mobile-nav-cta">
            <Link to="/#contact" className="mobile-nav-cta-btn" onClick={closeMobileNav}>
              Book a Consultation →
            </Link>
          </div>
        </div>
      </div>
      {isSearchOpen && <SearchModal isOpen onClose={() => setIsSearchOpen(false)} />}
    </>
  );
};

export default Navbar;
