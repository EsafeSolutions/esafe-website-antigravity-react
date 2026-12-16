import { Link } from 'react-router-dom';
import { ArrowRight, Check, Building2 } from 'lucide-react';
import MainLayout from '../components/MainLayout';
import { products } from '../data/products';
import './Products.css';

export function ProductLink({ product }) {
  const content = <>Explore {product.name}<ArrowRight size={18} aria-hidden="true" /></>;
  return product.href.startsWith('https:') ? <a className="suite-link" href={product.href}>{content}</a> : <Link className="suite-link" to={product.href}>{content}</Link>;
}
export function ProductVisual({ product, eager = false }) {
  return product.image ? <figure className={`suite-visual suite-visual-${product.id}`}><img src={product.image} alt={`${product.name} application preview with sample data`} loading={eager ? 'eager' : 'lazy'} /><figcaption>Product preview · sample workspace</figcaption></figure> : <div className="suite-community"><Building2 size={56} strokeWidth={1.3} aria-hidden="true" /><strong>MBCI</strong><span>Masjidh Based Community Insight</span><p>People. Families. A connected community.</p></div>;
}
export default function Products() {
  return <MainLayout><div className="suite-page">
    <section className="suite-intro container"><h1>Powerful products.<br /><span>Everyday business, simplified.</span></h1><p>From your first sale to your next big project. Discover ESafe software for distribution, planning, retail, finance and community management.</p><div className="suite-actions"><a href="#product-suite" className="suite-button">Find your solution <ArrowRight size={18} /></a><Link to="/contact" className="suite-link">Talk to our team <ArrowRight size={18} /></Link></div></section>
    <nav className="suite-jump container" aria-label="Product categories">{products.map(p => <a key={p.id} href={`#${p.id}`}>{p.id === 'distribution' ? 'Distribution' : p.name}</a>)}<a href="#erp">Enterprise ERP</a></nav>
    <section id="product-suite" className="container suite-list" aria-label="ESafe products">{products.map((p, i) => <article id={p.id} className={`suite-row ${i % 2 ? 'suite-row-reverse' : ''}`} key={p.id} style={{ '--product-color': p.color }}><div className="suite-copy"><p className="suite-category">{p.category}</p><h2>{p.name}</h2><p>{p.description}</p><ul>{p.features.map(f => <li key={f}><Check size={18} aria-hidden="true" />{f}</li>)}</ul><ProductLink product={p} /></div><ProductVisual product={p} eager={i === 0} /></article>)}</section>
    <section id="erp" className="suite-erp"><div className="container"><Building2 size={32} aria-hidden="true" /><h2>Bring it together with Enterprise ERP.</h2><p>Connect inventory, purchasing, sales, people and accounting around the way your business works.</p><Link to="/erp" className="suite-button">Explore Enterprise ERP <ArrowRight size={18} /></Link></div></section>
    <section className="suite-closing container"><h2>The right tools. A team to help you grow.</h2><p>Tell us about your operation. We’ll help you choose the right product and plan your rollout.</p><Link to="/contact" className="suite-button">Book a product demo <ArrowRight size={18} /></Link><div className="suite-other"><Link to="/lms">LMS Platform</Link><Link to="/school-management">School Management</Link><Link to="/masjidh-insight">Masjidh Insight</Link></div></section>
  </div></MainLayout>;
}
