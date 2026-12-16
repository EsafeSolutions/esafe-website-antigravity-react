import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Building2, CalendarDays, Compass, Globe, Handshake, Lightbulb, Pause, Play, ShieldCheck, Zap } from 'lucide-react';
import MainLayout from '../components/MainLayout';
import { products } from '../data/products';
import './Products.css';
import ServiceConstellation from '../components/ServiceConstellation';
import FrappeLeadForm from '../components/FrappeLeadForm';
import vepayLogo from '../assets/ClientsLogo/vepay logo.png';
import cbtLogo from '../assets/ClientsLogo/CBT logo.png';

const partners = [
  { name: 'Vepay.io', image: vepayLogo },
  { name: 'CBT.lk', image: cbtLogo },
  { name: 'Hadramout Premium' },
  { name: 'OSaka City' },
  { name: 'Aayidhiya Bakers' },
  { name: 'Zony Spices' },
  { name: 'iKing Clothings' },
];

const pillars = [
  { label: 'Exploration', icon: Compass },
  { label: 'Safety', icon: ShieldCheck },
  { label: 'Empowerment', icon: Zap },
  { label: 'Reliability', icon: Handshake },
  { label: 'Inclusivity', icon: Globe },
  { label: 'Innovation', icon: Lightbulb },
];

const facts = [
  { label: 'Service divisions', value: '6+', icon: Building2 },
  { label: 'Established', value: '2019', icon: CalendarDays },
  { label: 'Business support', value: '360°', icon: Globe },
];

function Home() {
  const [partnersPaused, setPartnersPaused] = useState(false);

  return (
    <MainLayout>
      <section className="home-hero" aria-labelledby="home-title">
        <div className="container home-hero-grid">
          <div className="home-hero-copy">
            <h1 id="home-title">Explore. Build.<br /><span>Scale. Safely.</span></h1>
            <p>End-to-end business solutions under one roof.</p>
            <div className="home-hero-actions">
              <a className="home-button home-button-primary" href="#contact">Book a Free Demo <ArrowRight size={18} aria-hidden="true" /></a>
              <a className="home-button home-button-secondary" href="#services">See Our Work</a>
            </div>
            <ul className="home-facts" aria-label="About ESafe Solutions">
              {facts.map(({ label, value, icon: Icon }) => (
                <li key={label}><Icon size={17} aria-hidden="true" /><span><strong>{value}</strong>{label}</span></li>
              ))}
            </ul>
          </div>
          <div className="home-hero-image-wrap">
            <img src="/esafe-team-collaboration.png" alt="Two business professionals collaborating around a laptop" className="home-hero-image" />
            <div className="home-image-caption"><span className="home-image-dot" />One team, every part of your business</div>
          </div>
        </div>
        <section className="container home-partners" aria-label="Businesses that work with ESafe">
          <div className="home-partners-heading">
            <p>Trusted by</p>
            <button
              className="home-marquee-toggle"
              type="button"
              onClick={() => setPartnersPaused((paused) => !paused)}
              aria-label={partnersPaused ? 'Resume partner logos' : 'Pause partner logos'}
              aria-pressed={partnersPaused}
            >
              {partnersPaused ? <Play size={14} aria-hidden="true" /> : <Pause size={14} aria-hidden="true" />}
              <span>{partnersPaused ? 'Play' : 'Pause'}</span>
            </button>
          </div>
          <div className="home-partner-list">
            <div className={`home-partner-track${partnersPaused ? ' is-paused' : ''}`}>
              {[0, 1].map((copy) => (
                <ul className="home-partner-set" key={copy} aria-hidden={copy === 1}>
                  {partners.map(({ name, image }) => (
                    <li key={name}>
                      {image
                        ? <img src={image} alt={copy === 0 ? name : ''} title={copy === 0 ? name : undefined} />
                        : <span>{name}</span>}
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          </div>
        </section>
      </section>

      <section id="about" className="home-about">
        <div className="container">
          <div className="home-about-intro">
            <div>
              <p className="home-eyebrow">About / Why ESafe</p>
              <h2>Your Dedicated Business <span>Growth</span> Partner</h2>
            </div>
            <div className="home-about-copy">
              <p>At ESafe Solutions, the “E” stands for Explore. We believe that true growth comes from exploring new strategies, technologies, and methodologies safely and reliably.</p>
              <p>As an end-to-end business partner, we operate six specialized services under one roof. Whether you are a startup taking your first steps or a growing SME, we provide the comprehensive tools and guidance you need without the guesswork.</p>
            </div>
          </div>
          <div className="home-pillars">
            <h3>Our Core Pillars</h3>
            <ul>
              {pillars.map(({ label, icon: Icon }) => (
                <li key={label}><Icon size={21} aria-hidden="true" /><span>{label}</span></li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <ServiceConstellation />
<section className="home-products"><div className="container"><h2>Powerful software for your next stage of growth.</h2><p>Sell, distribute, plan and manage with ESafe. Explore our products for everyday operations and the bigger picture.</p><div className="home-products-links">{products.map(p => p.href.startsWith('https:') ? <a key={p.id} href={p.href}>{p.name}</a> : <Link key={p.id} to={p.href}>{p.name}</Link>)}</div><Link to="/products" className="suite-link">Explore all products <ArrowRight size={18} /></Link></div></section>

      <section className="home-cta-band">
        <div className="container home-cta-content">
          <div>
            <p className="home-eyebrow">Start Your Journey</p>
            <h2>Ready to Safely Transform &amp; Scale?</h2>
            <p>Connect directly with our enterprise consultants to explore how our specialized solutions can streamline your operations.</p>
          </div>
          <a href="#contact" className="home-button home-button-light">Book a Consultation <ArrowRight size={18} aria-hidden="true" /></a>
        </div>
      </section>

      <section id="testimonials" className="home-clients">
        <div className="container">
          <div className="home-section-heading">
            <p className="home-eyebrow">Brands That Chose ESafe</p>
            <h2>Trusted by the World’s Most Ambitious Brands</h2>
            <p>See how we’ve helped our partners transition into scalable, digital-first operations.</p>
          </div>
          <ul className="home-client-list">
            {partners.map(({ name, image }) => (
              <li key={name}>{image ? <img src={image} alt={name} /> : <span>{name}</span>}</li>
            ))}
          </ul>
        </div>
      </section>

      <section id="contact" className="home-contact">
        <div className="container home-contact-grid">
          <div className="home-contact-copy">
            <p className="home-eyebrow">Connect With Us</p>
            <h2>Let’s Start Your Journey</h2>
            <p>Ready to safely transform and grow your business? Reach out to us for a free consultation.</p>
            <ul>
              <li>Free Consultation</li>
              <li>24hr Expert Response</li>
              <li>No Initial Lock-in Contract</li>
            </ul>
          </div>
          <FrappeLeadForm title="Book a Consultation" subtitle="Fill in your details below. Your request will be directly piped into our CRM for a rapid response." />
        </div>
      </section>
    </MainLayout>
  );
}

export default Home;
