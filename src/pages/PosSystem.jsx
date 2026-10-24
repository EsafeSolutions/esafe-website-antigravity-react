import React from 'react';
import { Link } from 'react-router-dom';
import {
  Activity,
  ArrowRight,
  BarChart3,
  BrainCircuit,
  Package,
  Pill,
  Scissors,
  ShoppingCart,
  Smartphone,
  Store,
  Tablet,
  Users,
  UtensilsCrossed,
  Monitor,
  Boxes,
  LineChart,
} from 'lucide-react';
import MainLayout from '../components/MainLayout';
import posVideo from '../assets/POS/Esafe Pos VIdeo.webm';
import retailImage from '../assets/POS/pos-retail.jpg';
import cafeImage from '../assets/POS/pos-cafe.jpg';
import pharmacyImage from '../assets/POS/pos-pharmacy.jpg';
import salonImage from '../assets/POS/pos-salon.jpg';
import './PosSystem.css';

const features = [
  {
    icon: ShoppingCart,
    title: 'Seamless Sales',
    description:
      'Process transactions quickly, manage discounts, and issue digital or printed receipts. Keep selling offline and sync when your connection returns.',
  },
  {
    icon: Package,
    title: 'Inventory Management',
    description:
      'Track stock levels across multiple locations, get low-stock alerts, manage variants, and handle purchase orders.',
  },
  {
    icon: Users,
    title: 'Employee Management',
    description:
      'Track employee shifts, set permissions for different roles, and review individual staff performance through built-in reporting.',
  },
  {
    icon: BarChart3,
    title: 'Advanced Reporting',
    description:
      'Access your back-office dashboard from anywhere. View sales trends, profit margins, and top-selling items.',
  },
];

const industries = [
  {
    icon: Store,
    title: 'Retail & Supermarket',
    description:
      'High-speed barcode scanning, multi-register support, and deep inventory tracking.',
    image: retailImage,
    imageAlt: 'Point of sale terminal at a retail checkout counter',
  },
  {
    icon: UtensilsCrossed,
    title: 'Restaurant & Cafe',
    description:
      'Table management, Kitchen Display System integration, and split billing.',
    image: cafeImage,
    imageAlt: 'Point of sale terminal on a modern cafe counter',
  },
  {
    icon: Pill,
    title: 'Pharmacy',
    description:
      'Expiry date tracking, batch number management, and prescription handling.',
    image: pharmacyImage,
    imageAlt: 'Point of sale terminal at a pharmacy counter',
  },
  {
    icon: Scissors,
    title: 'Salon & Spa',
    description:
      'Appointment scheduling, service commissions, and package membership tracking.',
    image: salonImage,
    imageAlt: 'Point of sale terminal at a salon reception desk',
  },
];

const aiInsights = [
  {
    icon: Boxes,
    title: 'Inventory',
    description: 'Identify fast-moving products before they run out.',
  },
  {
    icon: Users,
    title: 'Staffing',
    description: 'Use transaction trends to help optimize staffing.',
  },
  {
    icon: LineChart,
    title: 'Smart reporting',
    description: 'Ask questions in plain English and get visual reports.',
  },
];

function PosSystem() {
  return (
    <MainLayout>
      <main className="pos-page">
        <section className="pos-hero" aria-labelledby="pos-title">
          <div className="container pos-hero-grid">
            <div className="pos-hero-copy">
              <h1 id="pos-title">Point of Sale and Inventory Management Software</h1>
              <p>
                Transform your smartphone or tablet into a user friendly Point of Sale system. Efficiently manage your sales, inventory, and employees to run your business smoothly.
              </p>
              <Link className="pos-button" to="/#contact">
                Request Demo <ArrowRight size={18} aria-hidden="true" />
              </Link>
              <div className="pos-platforms" aria-label="Works on Windows, Apple iOS, and Android">
                <span className="pos-platform-label">Works in all:</span>
                <span className="pos-platform"><Monitor size={17} aria-hidden="true" /> Windows</span>
                <span className="pos-platform"><Tablet size={17} aria-hidden="true" /> Apple / iOS</span>
                <span className="pos-platform"><Smartphone size={17} aria-hidden="true" /> Android</span>
              </div>
            </div>

            <div className="pos-hero-media">
              <video
                className="pos-demo-video"
                src={posVideo}
                autoPlay
                loop
                muted
                playsInline
                controls
                preload="metadata"
                title="ESafe point of sale product demonstration"
              />
            </div>
          </div>
        </section>

        <section className="pos-features" aria-labelledby="pos-features-title">
          <div className="container">
            <div className="pos-section-heading">
              <h2 id="pos-features-title">Everything You Need to Run Your Business</h2>
            </div>
            <div className="pos-feature-grid">
              {features.map(({ icon: Icon, title, description }) => (
                <article className="pos-feature-card" key={title}>
                  <span className="pos-icon-tile"><Icon size={25} strokeWidth={1.8} aria-hidden="true" /></span>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="pos-industries" aria-labelledby="pos-industries-title">
          <div className="container">
            <div className="pos-section-heading">
              <h2 id="pos-industries-title">Tailored for Your Industry</h2>
              <p>We provide specialized point-of-sale setups tailored exactly to the nuances of your business.</p>
            </div>
            <div className="pos-industry-grid">
              {industries.map(({ icon: Icon, title, description, image, imageAlt }) => (
                <article className="pos-industry-card" key={title}>
                  <div className="pos-industry-copy">
                    <span className="pos-icon-tile"><Icon size={24} strokeWidth={1.8} aria-hidden="true" /></span>
                    <h3>{title}</h3>
                    <p>{description}</p>
                  </div>
                  <img src={image} alt={imageAlt} loading="lazy" />
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="pos-ai" aria-labelledby="pos-ai-title">
          <div className="container pos-ai-grid">
            <div className="pos-ai-copy">
              <h2 id="pos-ai-title">Integrated AI for Easy Business Analysis</h2>
              <p className="pos-ai-intro">
                Your POS system is no longer just a cash register. It&apos;s an intelligent partner. The ESafe AI Engine analyzes your transaction data to uncover hidden trends, optimize staffing, and automate inventory procurement.
              </p>
              <div className="pos-ai-benefits">
                <article>
                  <Activity size={24} aria-hidden="true" />
                  <h3>Trend Detection</h3>
                  <p>Automatically identify fast-moving products before they run out.</p>
                </article>
                <article>
                  <LineChart size={24} aria-hidden="true" />
                  <h3>Smart Reporting</h3>
                  <p>Ask your POS questions in plain English and get visual reports instantly.</p>
                </article>
              </div>
            </div>

            <aside className="pos-ai-panel" aria-label="ESafe AI Engine capabilities">
              <div className="pos-ai-panel-heading">
                <span className="pos-ai-mark"><BrainCircuit size={23} aria-hidden="true" /></span>
                <span>ESAFE AI ENGINE</span>
              </div>
              <h3>Predictive Sales Insight</h3>
              <div className="pos-ai-insights">
                {aiInsights.map(({ icon: Icon, title, description }) => (
                  <div className="pos-ai-insight" key={title}>
                    <span className="pos-ai-insight-icon"><Icon size={20} aria-hidden="true" /></span>
                    <span className="pos-ai-insight-copy">
                      <strong>{title}</strong>
                      <span>{description}</span>
                    </span>
                    <ArrowRight size={16} aria-hidden="true" />
                  </div>
                ))}
              </div>
            </aside>
          </div>
        </section>
      </main>
    </MainLayout>
  );
}

export default PosSystem;
