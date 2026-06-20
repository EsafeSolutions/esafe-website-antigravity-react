import React from 'react';
import MainLayout from '../components/MainLayout';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <MainLayout>
      <section id="hero-ecosystem" className="hero-ecosystem">
        <div className="eco-bg-glow"></div>
        <div className="eco-container">
          <div id="scene-1-problems" className="eco-scene active">
            <div className="business-owner-silhouette">
              <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
            </div>
            <div className="problem-tag p-1">Technology Issues</div>
            <div className="problem-tag p-2">HR Challenges</div>
            <div className="problem-tag p-3">Marketing Problems</div>
            <div className="problem-tag p-4">Financial Management</div>
            <div className="problem-tag p-5">Growth Strategy</div>
            <div className="problem-tag p-6">Brand Visibility</div>
          </div>
          <div id="scene-orbit" className="eco-scene">
            <canvas id="hero-canvas" className="hero-canvas" style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 1 }}></canvas>
            <div className="eco-split-container">
              <div className="eco-left-content">
                <div className="hero-badge" style={{ marginBottom: '20px' }}>
                  <span className="pulse-dot"></span>
                  <span className="badge-text">Transform Your Business with ESafe</span>
                </div>
                <h1 className="hero-headline">
                  Complete Business Solutions<br/>
                  <span className="line-2">to Scale Your Growth</span>
                </h1>
                <p className="hero-subtext">
                  We provide end-to-end expertise in Technology, Marketing, HR, Finance, and Strategy. Built specifically for business owners looking to optimize operations and expand their reach.
                </p>
                <div className="hero-cta">
                  <a href="#contact" className="btn btn-primary btn-cta">Book a Consultation &rarr;</a>
                  <a href="#services" className="btn btn-outline btn-cta">Explore Our Sectors</a>
                </div>
                <div className="hero-stats" style={{ justifyContent: 'flex-start', marginTop: '40px', gap: '30px' }}>
                  <div className="stat-item">
                    <span className="stat-number">6<span className="stat-suffix">+</span></span>
                    <span className="stat-label">Service Divisions</span>
                  </div>
                  <div className="stat-item">
                    <span className="stat-number">2019</span>
                    <span className="stat-label">Est. Year</span>
                  </div>
                  <div className="stat-item">
                    <span className="stat-number">360<span className="stat-suffix">&deg;</span></span>
                    <span className="stat-label">Business Coverage</span>
                  </div>
                </div>
              </div>
              <div className="eco-right-ecosystem">
                <div className="eco-core">
                  <img src="/logo-horizontal-dark.png" alt="ESafe Solutions" className="eco-logo" style={{ height: '50px', margin: 0 }} />
                </div>
                <div id="eco-details-panel" className="eco-details-panel">
                  <h3 id="eco-detail-title">Division</h3>
                  <ul id="eco-detail-list"></ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="about-section bg-light">
        <div className="container about-grid">
          <div className="about-visuals reveal-left">
            <div className="about-card">
              <img src="/esafe_team.png" alt="ESafe Solutions Team" className="about-card-img" />
              <div className="about-badge">
                <span className="ab-title">Est. 2019</span>
                <span className="ab-subtitle">Founded</span>
              </div>
            </div>
            <div className="values-grid">
              <div className="value-chip"><span className="emoji">🧭</span> <span className="label">Exploration</span></div>
              <div className="value-chip"><span className="emoji">🛡️</span> <span className="label">Safety</span></div>
              <div className="value-chip"><span className="emoji">💪</span> <span className="label">Empowerment</span></div>
              <div className="value-chip"><span className="emoji">🤝</span> <span className="label">Reliability</span></div>
              <div className="value-chip"><span className="emoji">🌍</span> <span className="label">Inclusivity</span></div>
              <div className="value-chip"><span className="emoji">💡</span> <span className="label">Innovation</span></div>
            </div>
          </div>
          <div className="about-content reveal-right">
            <span className="section-label">ABOUT ESAFE</span>
            <h2 className="section-title">Your Dedicated Business <span className="text-teal">Growth</span> Partner</h2>
            <p className="section-desc">
              At ESafe Solutions, the "E" stands for Explore. We believe that true growth comes from exploring new
              strategies, technologies, and methodologies safely and reliably.
            </p>
            <p className="section-desc">
              As an end-to-end business partner, we operate five specialized services under one roof. Whether you are a
              startup taking your first steps or a growing SME, we provide the comprehensive tools and guidance you need
              without the guesswork.
            </p>
            <a href="#services" className="btn btn-primary mt-4">Start Your Journey &rarr;</a>
          </div>
        </div>
      </section>

      <section id="services" className="services-section bg-light">
        <div className="container">
          <div className="section-header reveal">
            <span className="section-label">OUR EXPERTISE</span>
            <h2 className="section-title">Five Core Services. One Roof.</h2>
            <p className="section-header-desc">Everything your business needs to grow, consolidated into five expert divisions for a seamless partnership.</p>
          </div>
          <div className="services-grid">
            <div className="service-card reveal" style={{ transitionDelay: '0.1s' }}>
              <span className="service-bg-number">01</span>
              <div className="service-icon-box">📊</div>
              <h3 className="service-name"><Link to="/strategy" className="inherit-color text-decoration-none">Business Labs - Strategy &amp; Research</Link></h3>
              <p className="service-desc">Comprehensive business blueprints, SWOT analysis, and lead generation to build a solid foundation.</p>
              <div className="service-tags">
                <span className="tag">Business Blueprint</span>
                <span className="tag">Market Analysis</span>
                <span className="tag">KPIs</span>
              </div>
              <Link to="/strategy" className="learn-more-link mt-3 display-inline-block text-teal font-weight-bold">Learn More &rarr;</Link>
            </div>
            <div className="service-card reveal" style={{ transitionDelay: '0.2s' }}>
              <span className="service-bg-number">02</span>
              <div className="service-icon-box">💻</div>
              <h3 className="service-name"><Link to="/technology" className="inherit-color text-decoration-none"><strong className="e-bold">E</strong>volve - Technology Solutions</Link></h3>
              <p className="service-desc">Custom POS systems, robust ERPs, Web Development, and Mobile apps tailored to your scale.</p>
              <div className="service-tags">
                <span className="tag">Web Dev</span>
                <span className="tag">POS</span>
                <span className="tag">ERP</span>
                <span className="tag">Mobile Apps</span>
              </div>
              <Link to="/technology" className="learn-more-link mt-3 display-inline-block text-teal font-weight-bold">Learn More &rarr;</Link>
            </div>
            <div className="service-card reveal" style={{ transitionDelay: '0.3s' }}>
              <span className="service-bg-number">03</span>
              <div className="service-icon-box">🎨</div>
              <h3 className="service-name"><Link to="/envision" className="inherit-color text-decoration-none"><strong className="e-bold">E</strong>nvision - Marketing &amp; Design</Link></h3>
              <p className="service-desc">Data-driven social media marketing, compelling video production, and unique brand identities.</p>
              <div className="service-tags">
                <span className="tag">Social Media</span>
                <span className="tag">Branding</span>
                <span className="tag">Video Ads</span>
              </div>
              <Link to="/envision" className="learn-more-link mt-3 display-inline-block text-teal font-weight-bold">Learn More &rarr;</Link>
            </div>
            <div className="service-card reveal" style={{ transitionDelay: '0.4s' }}>
              <span className="service-bg-number">04</span>
              <div className="service-icon-box">👥</div>
              <h3 className="service-name"><Link to="/hr" className="inherit-color text-decoration-none"><strong className="e-bold">E</strong>levate - HR Management</Link></h3>
              <p className="service-desc">Streamlined recruitment, corporate training, and modern HR management frameworks.</p>
              <div className="service-tags">
                <span className="tag">Recruitment</span>
                <span className="tag">Training</span>
                <span className="tag">Contracting</span>
              </div>
              <Link to="/hr" className="learn-more-link mt-3 display-inline-block text-teal font-weight-bold">Learn More &rarr;</Link>
            </div>
            <div className="service-card reveal" style={{ transitionDelay: '0.5s' }}>
              <span className="service-bg-number">05</span>
              <div className="service-icon-box">📈</div>
              <h3 className="service-name"><Link to="/finance" className="inherit-color text-decoration-none"><strong className="e-bold">E</strong>nsure - Finance Solutions</Link></h3>
              <p className="service-desc">Reliable bookkeeping, taxation advice, auditing, and strategic cash flow management.</p>
              <div className="service-tags">
                <span className="tag">Accounting</span>
                <span className="tag">Taxation</span>
                <span className="tag">Auditing</span>
              </div>
              <Link to="/finance" className="learn-more-link mt-3 display-inline-block text-teal font-weight-bold">Learn More &rarr;</Link>
            </div>
            <div className="service-card reveal" style={{ transitionDelay: '0.6s' }}>
              <span className="service-bg-number">06</span>
              <div className="service-icon-box">📞</div>
              <h3 className="service-name"><Link to="/engage" className="inherit-color text-decoration-none"><strong className="e-bold">E</strong>ngage - Sales &amp; Call Center</Link></h3>
              <p className="service-desc">Empathetic customer support and proactive outbound sales to drive conversion.</p>
              <div className="service-tags">
                <span className="tag">Outbound Sales</span>
                <span className="tag">Call Center</span>
                <span className="tag">Support</span>
              </div>
              <Link to="/engage" className="learn-more-link mt-3 display-inline-block text-teal font-weight-bold">Learn More &rarr;</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="stats-strip bg-teal">
        <div className="container stats-grid">
          <div className="stat-block">
            <div className="stat-number-large" data-target="5">5<span className="stat-suffix">+</span></div>
            <div className="stat-label-large">Specialized Divisions</div>
          </div>
          <div className="stat-divider"></div>
          <div className="stat-block">
            <div className="stat-number-large" data-target="100">100<span className="stat-suffix">%</span></div>
            <div className="stat-label-large">One-Roof Solutions</div>
          </div>
          <div className="stat-divider"></div>
          <div className="stat-block">
            <div className="stat-number-large" data-target="360">360<span className="stat-suffix">&deg;</span></div>
            <div className="stat-label-large">Business Coverage</div>
          </div>
          <div className="stat-divider"></div>
          <div className="stat-block">
            <div className="stat-number-large" data-static="true">2019</div>
            <div className="stat-label-large">Established</div>
          </div>
        </div>
      </section>

      <section id="why-esafe" className="why-section">
        <div className="why-glow"></div>
        <div className="container why-grid">
          <div className="why-content reveal-left">
            <span className="section-label">THE ESAFE ADVANTAGE</span>
            <h2 className="section-title text-white">Why Businesses <span className="text-teal">Trust ESafe</span></h2>
            <p className="section-desc text-white-muted">
              We go beyond simple service delivery. We become your dedicated partners in growth, ensuring every solution
              is structurally sound, scalable, and tailored to your specific market needs.
            </p>
            <a href="#contact" className="btn btn-primary mt-4">Explore Partnership &rarr;</a>
          </div>
          <div className="why-pills">
            <div className="why-pill reveal-right" style={{ transitionDelay: '0.1s' }}>
              <div className="pill-icon">🏢</div>
              <div className="pill-text">
                <h4 className="pill-title">One-Roof Solutions</h4>
                <p className="pill-desc">All your business needs handled by one unified team, eliminating vendor chaos.</p>
              </div>
            </div>
            <div className="why-pill reveal-right" style={{ transitionDelay: '0.2s' }}>
              <div className="pill-icon">🎯</div>
              <div className="pill-text">
                <h4 className="pill-title">Personalized Approach</h4>
                <p className="pill-desc">No cookie-cutter templates. Every strategy is built around your specific goals.</p>
              </div>
            </div>
            <div className="why-pill reveal-right" style={{ transitionDelay: '0.3s' }}>
              <div className="pill-icon">🛡️</div>
              <div className="pill-text">
                <h4 className="pill-title">Safe &amp; Sustainable</h4>
                <p className="pill-desc">Solutions designed for long-term stability rather than short-term vanity metrics.</p>
              </div>
            </div>
            <div className="why-pill reveal-right" style={{ transitionDelay: '0.4s' }}>
              <div className="pill-icon">🚀</div>
              <div className="pill-text">
                <h4 className="pill-title">Execution Focus</h4>
                <p className="pill-desc">We don't just plan; we build, deploy, and manage the execution flawlessly.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="process" className="process-section">
        <div className="container">
          <div className="section-header reveal">
            <span className="section-label">HOW WE WORK</span>
            <h2 className="section-title">From Idea to Reality</h2>
            <p className="section-header-desc">A structured, transparent process designed to turn your business vision into an executable, scalable reality.</p>
          </div>
          <div className="process-grid">
            <div className="process-line"></div>
            <div className="process-step reveal" style={{ transitionDelay: '0.1s' }}>
              <div className="step-circle">01</div>
              <h4 className="step-title">Discovery &amp; Consultation</h4>
              <p className="step-desc">We start by understanding your business, your goals, and your current roadblocks.</p>
            </div>
            <div className="process-step reveal" style={{ transitionDelay: '0.25s' }}>
              <div className="step-circle">02</div>
              <h4 className="step-title">Strategy &amp; Blueprint</h4>
              <p className="step-desc">Our experts map out a clear, actionable roadmap spanning technology, marketing, and finance.</p>
            </div>
            <div className="process-step reveal" style={{ transitionDelay: '0.4s' }}>
              <div className="step-circle">03</div>
              <h4 className="step-title">Execution &amp; Delivery</h4>
              <p className="step-desc">We build, design, and deploy the solutions with precision, keeping you informed at every step.</p>
            </div>
            <div className="process-step reveal" style={{ transitionDelay: '0.55s' }}>
              <div className="step-circle">04</div>
              <h4 className="step-title">Growth &amp; Optimization</h4>
              <p className="step-desc">Post-launch, we continuously monitor performance, streamline operations, and drive scaling.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="testimonials" className="testimonials-section">
        <div className="container">
          <div className="section-header text-center reveal-up">
            <span className="section-subtitle">OUR PARTNERS</span>
            <h2 className="section-title text-white">Trusted by <span className="text-teal">Industry Leaders</span></h2>
            <p className="section-desc text-white-muted mx-auto">See what our clients have to say about partnering with ESafe Solutions.</p>
          </div>
          <div className="clients-marquee mt-5 reveal-up">
            <div className="clients-track">
              <div className="client-logo">Global Tech</div>
              <div className="client-logo">Nexus Corp</div>
              <div className="client-logo">Alpha Retail</div>
              <div className="client-logo">Quantum Finance</div>
              <div className="client-logo">Horizon Health</div>
              <div className="client-logo">Global Tech</div>
              <div className="client-logo">Nexus Corp</div>
              <div className="client-logo">Alpha Retail</div>
              <div className="client-logo">Quantum Finance</div>
              <div className="client-logo">Horizon Health</div>
            </div>
          </div>
          <div className="testimonials-grid mt-5">
            <div className="testimonial-card reveal-up" style={{ transitionDelay: '0.1s' }}>
              <div className="testimonial-stars">★★★★★</div>
              <p className="testimonial-text">"ESafe transformed our operations. Their POS and ERP integration was seamless and saved us countless hours."</p>
              <div className="testimonial-author">
                <div className="author-info">
                  <h4>Sarah Jenkins</h4>
                  <span>CEO, Alpha Retail</span>
                </div>
              </div>
            </div>
            <div className="testimonial-card reveal-up" style={{ transitionDelay: '0.2s' }}>
              <div className="testimonial-stars">★★★★★</div>
              <p className="testimonial-text">"A true end-to-end partner. From branding to our custom web app, ESafe handled everything flawlessly under one roof."</p>
              <div className="testimonial-author">
                <div className="author-info">
                  <h4>David Chen</h4>
                  <span>Founder, Nexus Corp</span>
                </div>
              </div>
            </div>
            <div className="testimonial-card reveal-up" style={{ transitionDelay: '0.3s' }}>
              <div className="testimonial-stars">★★★★★</div>
              <p className="testimonial-text">"The strategy and HR solutions provided by ESafe allowed us to scale our team 3x without breaking our culture."</p>
              <div className="testimonial-author">
                <div className="author-info">
                  <h4>Michael Silva</h4>
                  <span>Director, Horizon Health</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="contact-section">
        <div className="container contact-grid">
          <div className="contact-info reveal-left">
            <span className="section-label">CONNECT WITH US</span>
            <h2 className="section-title">Let's <span className="text-teal">Start</span> Your Journey</h2>
            <p className="section-desc">
              Ready to safely transform and grow your business? Reach out to us for a free consultation.
            </p>
            <div className="contact-items">
              <div className="contact-item">
                <div className="c-icon">📍</div>
                <div className="c-details">
                  <span className="c-label">Location</span>
                  <span className="c-value">Mawanella, Kegalle 71500, Sri Lanka</span>
                </div>
              </div>
              <div className="contact-item">
                <div className="c-icon">🌐</div>
                <div className="c-details">
                  <span className="c-label">Website</span>
                  <a href="https://esafesolutions.co" target="_blank" rel="noreferrer" className="c-value link">esafesolutions.co</a>
                </div>
              </div>
            </div>
          </div>
          <div className="contact-form-wrapper reveal-right">
            <form id="contactForm" className="contact-form" onSubmit={(e) => { e.preventDefault(); alert("Thank you! Your message has been sent. We'll be in touch shortly."); e.target.reset(); }}>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="fname">First Name</label>
                  <input type="text" id="fname" name="fname" placeholder="John" required />
                </div>
                <div className="form-group">
                  <label htmlFor="lname">Last Name</label>
                  <input type="text" id="lname" name="lname" placeholder="Doe" />
                </div>
              </div>
              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <input type="email" id="email" name="email" placeholder="john@company.com" required />
              </div>
              <div className="form-group">
                <label htmlFor="company">Company Name</label>
                <input type="text" id="company" name="company" placeholder="Your Business" />
              </div>
              <div className="form-group">
                <label htmlFor="service">Service Division</label>
                <div className="select-wrapper">
                  <select id="service" name="service">
                    <option value="All / Not Sure Yet">All / Not Sure Yet</option>
                    <option value="Business Labs - Strategy &amp; Research">Business Labs - Strategy &amp; Research</option>
                    <option value="Evolve - Technology Solutions">Evolve - Technology Solutions</option>
                    <option value="Envision - Marketing &amp; Design">Envision - Marketing &amp; Design</option>
                    <option value="Elevate - HR Management">Elevate - HR Management</option>
                    <option value="Ensure - Finance Solutions">Ensure - Finance Solutions</option>
                    <option value="Engage - Sales &amp; Call Center">Engage - Sales &amp; Call Center</option>
                  </select>
                </div>
              </div>
              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea id="message" name="message" placeholder="Tell us about your project..." required></textarea>
              </div>
              <button type="submit" className="btn btn-primary btn-submit">Send Message &rarr;</button>
            </form>
          </div>
        </div>
      </section>

      <section className="cta-banner">
        <div className="cta-glow"></div>
        <div className="container cta-content reveal">
          <h2 className="cta-title">Ready to Explore <span className="text-teal">Safe Solutions</span> for Your Business?</h2>
          <p className="cta-desc">Join the growing number of startups and SMEs trusting ESafe to handle their technology, strategy, marketing, and finance.</p>
          <div className="cta-buttons">
            <a href="#contact" className="btn btn-primary">Get Free Consultation &rarr;</a>
            <a href="#services" className="btn btn-white">View All Services</a>
          </div>
        </div>
      </section>
    </MainLayout>
  );
};

export default Home;
