import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const toggleMobileNav = () => setIsMobileOpen(!isMobileOpen);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <header id="header" className={isScrolled ? 'scrolled' : ''}>
        <nav className="container nav-container">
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
              <Link to="/products" className="nav-link dropdown-toggle">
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
                      <Link to="/products#erp" className="mega-menu-group-title">Enterprise ERP</Link>
                      <ul className="mega-menu-list tree-branch">
                        <li><Link to="/products#erp">Financial Control</Link></li>
                        <li><Link to="/products#erp">Inventory Management</Link></li>
                        <li><Link to="/products#erp">Supply Chain Tracking</Link></li>
                      </ul>
                    </div>
                    <div className="mega-menu-group">
                      <Link to="/products#pos" className="mega-menu-group-title">POS Solutions</Link>
                      <ul className="mega-menu-list tree-branch">
                        <li><Link to="/products#pos">Billing &amp; Invoicing</Link></li>
                        <li><Link to="/products#pos">Sales Reporting</Link></li>
                        <li><Link to="/products#pos">Customer Loyalty</Link></li>
                      </ul>
                    </div>
                  </div>
                  <div className="mega-menu-column">
                    <div className="mega-menu-col-title">Intelligence &amp; Engagement</div>
                    <div className="mega-menu-group">
                      <Link to="/products#chatbot" className="mega-menu-group-title">AI Chatbot</Link>
                      <ul className="mega-menu-list tree-branch">
                        <li><Link to="/products#chatbot">24/7 Auto Support</Link></li>
                        <li><Link to="/products#chatbot">Lead Generation</Link></li>
                        <li><Link to="/products#chatbot">Multi-platform Sync</Link></li>
                      </ul>
                    </div>
                    <div className="mega-menu-group">
                      <Link to="/products#lms" className="mega-menu-group-title">LMS Platform</Link>
                      <ul className="mega-menu-list tree-branch">
                        <li><Link to="/products#lms">Course Creation</Link></li>
                        <li><Link to="/products#lms">Student Progress</Link></li>
                        <li><Link to="/products#lms">Quiz &amp; Grading</Link></li>
                      </ul>
                    </div>
                  </div>
                  <div className="mega-menu-column">
                    <div className="mega-menu-col-title">Specialized Management</div>
                    <div className="mega-menu-group">
                      <Link to="/products#school" className="mega-menu-group-title">School Management</Link>
                      <ul className="mega-menu-list tree-branch">
                        <li><Link to="/products#school">Admissions Portal</Link></li>
                        <li><Link to="/products#school">Grading &amp; Reports</Link></li>
                        <li><Link to="/products#school">Fee Collections</Link></li>
                      </ul>
                    </div>
                    <div className="mega-menu-group">
                      <Link to="/products#masjidh" className="mega-menu-group-title">Masjidh Insight</Link>
                      <ul className="mega-menu-list tree-branch">
                        <li><Link to="/products#masjidh">Member Directory</Link></li>
                        <li><Link to="/products#masjidh">Donation Tracker</Link></li>
                        <li><Link to="/products#masjidh">Program Planner</Link></li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </li>

            <li className="nav-item has-dropdown">
              <Link to="#" className="nav-link">
                Connect 
                <svg className="nav-caret" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="m6 9 6 6 6-6"/>
                </svg>
              </Link>
              <ul className="dropdown-menu">
                <li><Link to="/clients" className="dropdown-link">Clients &amp; Partners</Link></li>
                <li><Link to="/careers" className="dropdown-link">Careers</Link></li>
                <li><Link to="/community" className="dropdown-link">Community</Link></li>
              </ul>
            </li>
          </ul>

          <div className="nav-right">
            <button className="search-trigger" aria-label="Search" onClick={() => { const q = prompt("Search ESafe Solutions:"); if(q) alert("Searching for: " + q + "\n(Global search functionality to be integrated with backend)"); }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
              <span>Search...</span>
              <kbd>⌘K</kbd>
            </button>
            <Link to="/#contact" className="btn btn-primary btn-nav hide-on-mobile">Book a Consultation &rarr;</Link>
            <button className={`hamburger ${isMobileOpen ? 'active' : ''}`} aria-label="Menu" onClick={toggleMobileNav}>
              <span className="line line-1"></span>
              <span className="line line-2"></span>
              <span className="line line-3"></span>
            </button>
          </div>
        </nav>
      </header>

      <div className={`mobile-nav-overlay ${isMobileOpen ? 'active' : ''}`}>
        <ul className="mobile-nav-links">
          <li><Link to="/who-we-are" onClick={toggleMobileNav}>Who We Are</Link></li>
          <li><Link to="/blog" onClick={toggleMobileNav}>Blog</Link></li>
          <li><Link to="/#services" onClick={toggleMobileNav}>What We Do</Link></li>
          <li><Link to="/products" onClick={toggleMobileNav}>Our Solutions</Link></li>
          <li><Link to="/clients" onClick={toggleMobileNav}>Clients &amp; Partners</Link></li>
          <li><Link to="/careers" onClick={toggleMobileNav}>Careers</Link></li>
          <li><Link to="/community" onClick={toggleMobileNav}>Community</Link></li>
        </ul>
      </div>
    </>
  );
};

export default Navbar;
