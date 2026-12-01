import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowUpRight, BatteryCharging, CheckCircle2, ChevronRight, Factory, Leaf, Mail, MapPin, Menu, Phone, ShieldCheck, Zap, X } from 'lucide-react';
import './styles.css';

// Replace these values with the company's verified details before publishing.
const COMPANY = {
  name: 'Mirai Power Packs Private Limited',
  shortName: 'MIRAI',
  location: 'Hyderabad, Telangana, India',
  phone: '+91 XXXXX XXXXX',
  email: 'your-business-email@example.com',
  productUrl: 'https://example.com', // Replace with your separate product catalogue URL.
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=Hyderabad%2C%20Telangana%2C%20India'
};

const products = [
  { title: '2-Wheeler EV Battery Packs', description: 'Lithium battery solutions for electric scooters and motorcycles.', image: 'https://images.unsplash.com/photo-1593941707882-a5bba14938c7?auto=format&fit=crop&w=900&q=85', tag: 'Electric mobility' },
  { title: '3-Wheeler EV Battery Packs', description: 'Battery solutions designed for electric three-wheeler applications.', image: 'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=900&q=85', tag: 'Commercial EV' },
  { title: 'LFP Battery Solutions', description: 'Lithium iron phosphate technology for suitable mobility and energy uses.', image: 'https://images.unsplash.com/photo-1593941707882-a5bba14938c7?auto=format&fit=crop&w=900&q=85', tag: 'Battery chemistry' },
  { title: 'NMC Battery Solutions', description: 'Nickel manganese cobalt battery technology for applicable requirements.', image: 'https://images.unsplash.com/photo-1609592424856-6c3b2c5f8b5d?auto=format&fit=crop&w=900&q=85', tag: 'Battery chemistry' }
];

function App() {
  const [active, setActive] = useState('Home');
  const [menuOpen, setMenuOpen] = useState(false);
  const tabs = ['Home', 'About Us', 'Products', 'Contact Us'];

  const navigate = (tab) => {
    setActive(tab);
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openProducts = () => window.open(COMPANY.productUrl, '_blank', 'noopener,noreferrer');

  return (
    <div className="app-shell">
      <header className="site-header">
        <a className="brand" href="#home" onClick={() => navigate('Home')} aria-label="Mirai home">
          <span className="brand-mark"><BatteryCharging size={27} strokeWidth={2.2} /></span>
          <span><strong>{COMPANY.shortName}</strong><small>POWER PACKS PRIVATE LIMITED</small></span>
        </a>
        <nav className="desktop-nav" aria-label="Main navigation">
          {tabs.map(tab => <button key={tab} className={active === tab ? 'nav-link active' : 'nav-link'} onClick={() => navigate(tab)}>{tab}</button>)}
        </nav>
        <button className="header-cta" onClick={() => navigate('Contact Us')}>Get in touch <ArrowUpRight size={16}/></button>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <X/> : <Menu/>}</button>
      </header>

      {menuOpen && <nav className="mobile-nav">{tabs.map(tab => <button key={tab} onClick={() => navigate(tab)}>{tab}</button>)}</nav>}

      <main>
        {active === 'Home' && <Home navigate={navigate} openProducts={openProducts}/>}
        {active === 'About Us' && <About />}
        {active === 'Products' && <Products openProducts={openProducts}/>}
        {active === 'Contact Us' && <Contact />}
      </main>

      <footer className="footer">
        <div className="footer-main">
          <a className="brand footer-brand" href="#home" onClick={() => navigate('Home')}>
            <span className="brand-mark"><BatteryCharging size={25}/></span>
            <span><strong>{COMPANY.shortName}</strong><small>POWER PACKS PRIVATE LIMITED</small></span>
          </a>
          <p>Building dependable battery solutions for a cleaner, more connected future.</p>
          <div className="footer-links">{tabs.map(tab => <button key={tab} onClick={() => navigate(tab)}>{tab}</button>)}</div>
        </div>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} {COMPANY.name}. All rights reserved.</span><span>Innovation · Quality · Sustainability</span></div>
      </footer>
    </div>
  );
}

function Eyebrow({ children }) { return <div className="eyebrow"><span/> {children}</div>; }

function Home({ navigate, openProducts }) {
  return <>
    <section className="hero">
      <div className="hero-content">
        <Eyebrow>BATTERY PACK SOLUTIONS</Eyebrow>
        <h1>Powering a<br/><em>Greener Tomorrow.</em></h1>
        <p className="hero-copy">Mirai Power Packs Private Limited is focused on lithium-ion battery pack solutions for electric mobility and other energy applications. We aim to support customers with dependable products and responsive service.</p>
        <div className="hero-actions"><button className="btn btn-primary" onClick={() => navigate('About Us')}>Discover Mirai <ArrowUpRight size={17}/></button><button className="btn btn-outline" onClick={openProducts}>Explore products <ArrowUpRight size={17}/></button></div>
        <div className="hero-proof"><span><CheckCircle2 size={16}/> Quality focused</span><span><CheckCircle2 size={16}/> Customer driven</span></div>
      </div>
      <div className="hero-visual">
        <img src="https://images.unsplash.com/photo-1593941707882-a5bba14938c7?auto=format&fit=crop&w=1400&q=90" alt="Battery technology and electric mobility" />
        <div className="visual-label"><span className="pulse-dot"/><span><b>Energy for what’s next</b><small>Moving towards a cleaner future</small></span></div>
        <div className="visual-number">01 <span> / POWERING PROGRESS</span></div>
      </div>
    </section>

    <section className="value-strip">
      <div><Zap/><span><b>Technology-led</b><small>Solutions for evolving needs</small></span></div>
      <div><ShieldCheck/><span><b>Quality focused</b><small>Reliability at the core</small></span></div>
      <div><Leaf/><span><b>Future conscious</b><small>Supporting sustainable mobility</small></span></div>
      <div><Factory/><span><b>Application driven</b><small>Designed around use cases</small></span></div>
    </section>

    <section className="section intro-section">
      <div className="section-heading"><Eyebrow>WHO WE ARE</Eyebrow><h2>Energy solutions for<br/><em>the road ahead.</em></h2></div>
      <div className="intro-copy"><p>Advanced lithium-ion battery pack solutions for electric mobility and energy applications. Built around quality, reliability and a more sustainable future.</p><button className="text-link" onClick={() => navigate('About Us')}>Know more about us <ArrowUpRight size={17}/></button></div>
    </section>

    <section className="product-preview">
      <div className="section-top"><div><Eyebrow>OUR SOLUTIONS</Eyebrow><h2>Powering multiple<br/><em>possibilities.</em></h2></div><button className="btn btn-dark" onClick={openProducts}>View product catalogue <ArrowUpRight size={17}/></button></div>
      <div className="product-grid">{products.slice(0,3).map((p,i)=><article className="product-card" key={p.title}><div className="product-image"><img src={p.image} alt={p.title}/><span>0{i+1}</span></div><div className="product-info"><small>{p.tag}</small><h3>{p.title}</h3><p>{p.description}</p><button className="card-link" onClick={openProducts}>View details <ArrowUpRight size={16}/></button></div></article>)}</div>
    </section>
    <section className="cta-band"><div><Eyebrow>LET’S CONNECT</Eyebrow><h2>Have a requirement<br/>or an idea in mind?</h2></div><button className="btn btn-light" onClick={() => navigate('Contact Us')}>Talk to our team <ArrowUpRight size={17}/></button></section>
  </>;
}

function About() {
  return <PageHero eyebrow="ABOUT MIRAI" title={<>A purpose-driven approach<br/><em>to better energy.</em></>} intro="We are focused on developing battery pack solutions that support the evolving needs of electric mobility and energy applications." image="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1400&q=85">
    <section className="section about-body"><div><Eyebrow>COMPANY PROFILE</Eyebrow><h2>Focused on dependable<br/><em>power solutions.</em></h2></div><div><p>Mirai Power Packs Private Limited is an Indian company focused on lithium-ion battery pack solutions. Our approach centres on understanding application requirements and working towards products that meet customer expectations.</p><p>We believe in continuous improvement, responsible business practices and building long-term relationships with customers and partners.</p></div></section>
    <section className="mission-grid"><article><span>01 / OUR VISION</span><h3>To be a trusted name in battery pack solutions.</h3><p>To build lasting trust through dependable products, thoughtful innovation and customer commitment.</p></article><article><span>02 / OUR MISSION</span><h3>Delivering value through quality and service.</h3><p>To focus on quality, safety, customer needs and solutions that contribute to sustainable mobility.</p></article></section>
    <section className="principles"><Eyebrow>WHAT GUIDES US</Eyebrow><div className="principle-list"><div><ShieldCheck/><b>Quality & reliability</b><span>Keeping product quality and dependability central to our work.</span></div><div><Zap/><b>Innovation</b><span>Continuously exploring better ways to meet changing needs.</span></div><div><Leaf/><b>Sustainability</b><span>Supporting the transition towards cleaner mobility and energy.</span></div></div></section>
  </PageHero>;
}

function Products({ openProducts }) {
  return <PageHero eyebrow="OUR PRODUCTS" title={<>Battery solutions for<br/><em>real-world applications.</em></>} intro="Explore our battery pack categories. Visit our dedicated product website for detailed specifications, configurations and product enquiries." image="https://images.unsplash.com/photo-1593941707882-a5bba14938c7?auto=format&fit=crop&w=1400&q=85">
    <section className="section catalogue-section"><div className="section-top"><div><Eyebrow>PRODUCT CATEGORIES</Eyebrow><h2>Explore our <em>solutions.</em></h2></div><button className="btn btn-primary" onClick={openProducts}>Open product website <ArrowUpRight size={17}/></button></div><div className="product-grid all-products">{products.map((p,i)=><article className="product-card" key={p.title}><div className="product-image"><img src={p.image} alt={p.title}/><span>0{i+1}</span></div><div className="product-info"><small>{p.tag}</small><h3>{p.title}</h3><p>{p.description}</p><button className="card-link" onClick={openProducts}>Product details <ArrowUpRight size={16}/></button></div></article>)}</div><div className="catalogue-note"><BatteryCharging/><div><b>Looking for technical specifications?</b><p>Visit our dedicated product website for available models, technical details and product-related enquiries.</p></div><button className="text-link" onClick={openProducts}>Visit product site <ArrowUpRight size={17}/></button></div></section>
  </PageHero>;
}

function Contact() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const update = e => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = e => {
    e.preventDefault();
    const subject = encodeURIComponent(`Website enquiry from ${form.name}`);
    const body = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\nPhone: ${form.phone}\n\nMessage:\n${form.message}`);
    window.location.href = `mailto:${COMPANY.email}?subject=${subject}&body=${body}`;
    setSent(true);
  };
  return <PageHero eyebrow="CONTACT US" title={<>Let’s start a<br/><em>conversation.</em></>} intro="Have a product enquiry, business proposal or partnership opportunity? Get in touch with our team." image="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1400&q=85">
    <section className="section contact-section">
      <div className="contact-details"><Eyebrow>GET IN TOUCH</Eyebrow><h2>We’d love to<br/><em>hear from you.</em></h2><p>Reach out to us for business, dealer, distributor and general enquiries.</p>
        <a href={`mailto:${COMPANY.email}`} className="contact-item"><span><Mail/></span><div><small>EMAIL</small><b>{COMPANY.email}</b></div></a>
        <a href={`tel:${COMPANY.phone.replaceAll(' ','')}`} className="contact-item"><span><Phone/></span><div><small>PHONE</small><b>{COMPANY.phone}</b></div></a>
        <a href={COMPANY.mapUrl} target="_blank" rel="noreferrer" className="contact-item"><span><MapPin/></span><div><small>LOCATION</small><b>{COMPANY.location}</b></div></a>
      </div>
      <form className="contact-form" onSubmit={submit}><h3>Send an enquiry</h3><p>Fields marked with * are required.</p>
        <label>Full name *<input required name="name" value={form.name} onChange={update} placeholder="Your name"/></label>
        <div className="form-row"><label>Email address *<input required type="email" name="email" value={form.email} onChange={update} placeholder="you@example.com"/></label><label>Phone number<input name="phone" value={form.phone} onChange={update} placeholder="+91"/></label></div>
        <label>How can we help? *<textarea required name="message" rows="5" value={form.message} onChange={update} placeholder="Tell us a little about your requirement..."/></label>
        <button className="btn btn-primary" type="submit">Send enquiry <ArrowUpRight size={17}/></button>
        {sent && <p className="form-hint">Your email app should open with the enquiry prepared. Please send it to complete your enquiry.</p>}
      </form>
    </section>
  </PageHero>;
}

function PageHero({ eyebrow, title, intro, image, children }) {
  return <><section className="page-hero"><div className="page-hero-copy"><Eyebrow>{eyebrow}</Eyebrow><h1>{title}</h1><p>{intro}</p></div><div className="page-hero-image"><img src={image} alt=""/></div></section>{children}</>;
}

createRoot(document.getElementById('root')).render(<App/>);
