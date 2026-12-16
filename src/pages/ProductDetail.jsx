import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import MainLayout from '../components/MainLayout';
import { ProductVisual } from './Products';
import { products } from '../data/products';
import './Products.css';

export default function ProductDetail({ id }) {
  const product = products.find(p => p.id === id);
  return <MainLayout><div className="suite-page suite-detail" style={{ '--product-color': product.color }}>
    <section className="suite-intro container"><Link to="/products" className="suite-back">All ESafe products</Link><h1>{product.name}</h1><p>{product.description}</p><div className="suite-actions"><Link to="/contact" className="suite-button">Request a demo <ArrowRight size={18} /></Link></div></section>
    <div className="container suite-detail-visual"><ProductVisual product={product} eager /></div>
    <section className="container suite-detail-features" aria-label={`${product.name} features`}>{product.features.map(feature => <article key={feature}><Check size={22} aria-hidden="true" /><h2>{feature}</h2></article>)}</section>
    {id === 'projects' && <section className="container suite-detail-visual"><h2 style={{ marginBottom: 24 }}>Make space for the plan.</h2><figure className="suite-visual"><img src="/products/planning.jpg" alt="Project planning board with sample notes and tasks" loading="lazy" /><figcaption>Planning board · sample workspace</figcaption></figure></section>}
    <section className="suite-erp"><div className="container"><h2>Let’s make it work for your team.</h2><p>Explore the product with ESafe and discuss your workflows, setup and rollout.</p><Link to="/contact" className="suite-button">Talk to our team <ArrowRight size={18} /></Link></div></section>
  </div></MainLayout>;
}
