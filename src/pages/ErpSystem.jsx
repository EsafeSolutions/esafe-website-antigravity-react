import { Link } from 'react-router-dom';
import { ArrowRight, Boxes, Wallet, Users, ShoppingBag, Truck, ShieldCheck } from 'lucide-react';
import MainLayout from '../components/MainLayout';
import { products } from '../data/products';
import { ProductLink, ProductVisual } from './Products';
import './Products.css';
const modules = [
 { icon: Boxes, title: 'Inventory & purchasing', description: 'Keep stock, suppliers and purchasing in view across your operation.' },
 { icon: Wallet, title: 'Accounting & cash flow', description: 'Review cash, bank balances, receivables and payables with a clearer financial picture.' },
 { icon: Users, title: 'People & projects', description: 'Coordinate task ownership, schedules and the work your team needs to deliver.' },
 { icon: ShoppingBag, title: 'Sales & retail', description: 'Connect your sales process with billing, customer records and inventory.' },
 { icon: Truck, title: 'Distribution workflows', description: 'Bring sales requests, warehouse review and office invoicing into a connected workflow.' },
 { icon: ShieldCheck, title: 'Access & control', description: 'Give teams access suited to their responsibilities and operational scope.' },
];
export default function ErpSystem() {
 return <MainLayout><div className="suite-page">
 <section className="suite-intro container"><Link className="suite-back" to="/products">All ESafe products</Link><h1>One connected business.<br /><span>A clearer view of everything.</span></h1><p>ESafe Enterprise ERP brings inventory, purchasing, sales, people and finance together. Build your system around the way your business works.</p><div className="suite-actions"><Link to="/contact" className="suite-button">Request an ERP demo <ArrowRight size={18}/></Link><a href="#erp-modules" className="suite-link">Explore the modules <ArrowRight size={18}/></a></div></section>
 <section id="erp-modules" className="container suite-detail-features erp-modules" aria-label="ERP modules">{modules.map(({icon: Icon,title,description})=><article key={title}><Icon size={26} aria-hidden="true"/><h2>{title}</h2><p>{description}</p></article>)}</section>
 <section className="suite-erp"><div className="container"><h2>Go further with the ESafe product suite.</h2><p>Explore focused tools for distribution, project planning and finance. Talk with our team about the right setup for your ERP environment.</p></div></section>
 <section className="container suite-list" aria-label="Related ESafe products">{products.filter(p=>['distribution','projects','cashflow'].includes(p.id)).map(p=><article className="suite-row" key={p.id} style={{'--product-color':p.color}}><div className="suite-copy"><p className="suite-category">{p.category}</p><h2>{p.name}</h2><p>{p.description}</p><ProductLink product={p}/></div><ProductVisual product={p}/></article>)}</section>
 <section className="suite-closing container"><h2>Start with your business. Build from there.</h2><p>Discuss your workflows, priorities and rollout with our team.</p><Link to="/contact" className="suite-button">Plan your ERP rollout <ArrowRight size={18}/></Link></section>
 </div></MainLayout>;
}
