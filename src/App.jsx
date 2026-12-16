import React, { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Home from './pages/Home';
import Placeholder from './pages/Placeholder';
import WhoWeAre from './pages/WhoWeAre';
import Solutions from './pages/Solutions';
import Products from './pages/Products';
import ErpSystem from './pages/ErpSystem';
import ProductDetail from './pages/ProductDetail';
function PosRedirect() {
 useEffect(() => { window.location.replace('https://pos.esafe.lk'); }, []);
 return <p style={{padding: '80px 24px'}}>Opening ESafe POS. <a href="https://pos.esafe.lk">Continue to pos.esafe.lk</a></p>;
}
import LmsPlatform from './pages/LmsPlatform';
import SchoolManagement from './pages/SchoolManagement';
import MasjidhInsight from './pages/MasjidhInsight';
import About from './pages/About';
import Strategy from './pages/Strategy';
import Technology from './pages/Technology';
import Envision from './pages/Envision';
import HR from './pages/HR';
import Finance from './pages/Finance';
import Engage from './pages/Engage';
import Careers from './pages/Careers';
import Community from './pages/Community';
import Blog from './pages/Blog';
import Clients from './pages/Clients';
import Contact from './pages/Contact';

function App() {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      requestAnimationFrame(() => {
        document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView({ block: 'start', behavior: 'instant' });
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }

    const observerOptions = {
      root: null,
      rootMargin: '0px 0px -10% 0px',
      threshold: 0.1,
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    const revealElements = document.querySelectorAll(
      '.reveal, .reveal-up, .reveal-left, .reveal-right'
    );

    revealElements.forEach((el) => {
      if (!el.classList.contains('visible')) {
        observer.observe(el);
      }
    });

    return () => {
      observer.disconnect();
    };
  }, [location.pathname, location.hash]);

  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/who-we-are" element={<WhoWeAre />} />
      <Route path="/about" element={<About />} />
      <Route path="/strategy" element={<Strategy />} />
      <Route path="/technology" element={<Technology />} />
      <Route path="/envision" element={<Envision />} />
      <Route path="/hr" element={<HR />} />
      <Route path="/finance" element={<Finance />} />
      <Route path="/engage" element={<Engage />} />
      <Route path="/solutions" element={<Solutions />} />
      <Route path="/products" element={<Products />} />
      <Route path="/erp" element={<ErpSystem />} />
      <Route path="/pos/*" element={<PosRedirect />} />
<Route path="/distribution-manager" element={<ProductDetail id="distribution" />} />
<Route path="/project-manager" element={<ProductDetail id="projects" />} />
<Route path="/cashflow-finance" element={<ProductDetail id="cashflow" />} />
<Route path="/mbci" element={<ProductDetail id="mbci" />} />
      <Route path="/lms" element={<LmsPlatform />} />
      <Route path="/school-management" element={<SchoolManagement />} />
      <Route path="/masjidh-insight" element={<MasjidhInsight />} />
      <Route path="/careers" element={<Careers />} />
      <Route path="/community" element={<Community />} />
      <Route path="/clients" element={<Clients />} />
      <Route path="/blog" element={<Blog />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="*" element={<Home />} />
    </Routes>
  );
}

export default App;
