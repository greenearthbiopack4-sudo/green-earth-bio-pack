import PageShell from '@/components/PageShell';
import Loader from '@/components/Loader';
import ContactForm from '@/components/ContactForm';
import { company, products, industries, process } from '@/data/company';
import { ArrowRight, Award, Factory, Leaf, Mail, MapPin, Phone, ShieldCheck, Sparkles, Truck } from 'lucide-react';

export default function Home(){
  return <>
    <Loader />
    <PageShell>
      <main id="home">
        <section className="hero sectionGlow">
          <div className="heroCopy reveal-left">
            <div className="eyebrow"><Leaf size={16}/> Eco-Friendly • Compostable • Renewable Resource Packaging</div>
            <h1>Premium compostable packaging for brands that care about tomorrow.</h1>
            <p>{company.headline}. Strong, customizable and designed for responsible businesses that want packaging with performance and purpose.</p>
            <div className="heroActions">
              <a className="button primary" href="/products">Explore Products <ArrowRight size={18}/></a>
              <a className="button ghost" href={company.catalogue} target="_blank" rel="noreferrer">View Catalogue</a>
            </div>
            <div className="heroMeta">
              <span><ShieldCheck size={18}/> Certificate No. {company.certificateNo}</span>
              <span><MapPin size={18}/> Bengaluru, Karnataka</span>
            </div>
          </div>
          <div className="heroPanel reveal-right">
            <div className="orb orb1"/><div className="orb orb2"/>
            <img className="heroLogo" src="/logo.png" alt="Green Earth Bio Pack" />
            <h2>{company.name}</h2>
            <div className="panelGrid"><span>Biodegradable</span><span>Compostable</span><span>Custom Print</span><span>Eco Packaging</span></div>
          </div>
        </section>

        <section className="stats reveal">
          {[['Certified','Compliance-ready files'], ['Customised','Printing & sizing'], ['Bengaluru','Manufacturing base']].map(([a,b])=><div key={a}><strong>{a}</strong><span>{b}</span></div>)}
        </section>

        <section className="split section">
          <div className="reveal-left"><span className="label">About Green Earth Bio Pack</span><h2>Built for businesses that want quality packaging without compromising environmental responsibility.</h2></div>
          <div className="reveal-right"><p>Green Earth Bio Pack manufactures biodegradable and compostable bags from Bengaluru, supporting businesses with certified packaging, customization and reliable supply.</p><div className="miniCards"><span><Factory/> Manufacturing</span><span><Sparkles/> Custom Branding</span><span><Award/> Certified Proof</span></div><a className="textLink" href="/about">Know more <ArrowRight size={16}/></a></div>
        </section>

        <section className="section darkBlock">
          <div className="sectionHead reveal"><span className="label">Products</span><h2>From food to fashion, we pack it cleanly and consciously.</h2></div>
          <div className="productGrid">{products.slice(0,3).map(([title,desc],i)=><article className="productCard scale-in" style={{transitionDelay:`${i*90}ms`}} key={title}><div className="productIcon"><Leaf/></div><h3>{title}</h3><p>{desc}</p><a href="/products">View details <ArrowRight size={16}/></a></article>)}</div>
        </section>

        <section className="section processPreview">
          <div className="sectionHead reveal"><span className="label">Process</span><h2>Stamped. Sealed. Sustainable.</h2></div>
          <div className="timeline">{process.slice(0,4).map(p=><div className="step reveal" key={p[0]}><b>{p[0]}</b><h3>{p[1]}</h3><p>{p[2]}</p></div>)}</div>
        </section>

        <section className="section sustainabilityPreview">
          <div className="sustainCard reveal-left"><Leaf size={42}/><h2>Our promise to the planet — and your brand.</h2><p>Packaging should carry products, but it should also carry intent. Green Earth Bio Pack focuses on compostable, traceable and practical alternatives to conventional plastic packaging.</p><a className="button primary" href="/sustainability">Explore Sustainability</a></div>
          <div className="sustainGrid">{['Breaks down responsibly','Made for real business use','Custom printing support','Less waste, more care'].map(t=><div className="sustainItem reveal-right" key={t}><ShieldCheck/><span>{t}</span></div>)}</div>
        </section>

        <section className="section industries">
          <div className="sectionHead reveal"><span className="label">Industries Served</span><h2 className="industryTitle">We serve the Electronics, FMCG, F&V, Automotive, and Industrial Packaging industries. Trusted across all home and daily business environments.</h2></div>
          <div className="chips">{industries.map(i=><span key={i}>{i}</span>)}</div>
        </section>

        <section className="section certificates">
          <div className="sectionHead reveal"><span className="label">Certificates</span><h2>Compliance links that open instantly.</h2><p>Includes CPCB, CIPET, ISO and KSPCB</p></div>
          <div className="certGrid">{company.certificates.map((c,i)=><a className="certCard scale-in" style={{transitionDelay:`${i*80}ms`}} href={c.href} target={c.href === '#' ? '_self':'_blank'} rel="noreferrer" key={c.name}><Award/><small>{c.issuer}</small><h3>{c.name}</h3><span> Open Certificate<ArrowRight size={16}/></span></a>)}<a className="certCard catalogue scale-in" href={company.catalogue} target="_blank" rel="noreferrer"><Truck/><small>Product details</small><h3>Company Catalogue</h3><span>Open Catalogue <ArrowRight size={16}/></span></a></div>
        </section>

        <section className="section contact">
          <div className="contactInfo reveal-left"><span className="label">Contact Us</span><h2>Ready to switch to compostable packaging?</h2><p>For orders, customization, catalogue requests and bulk enquiries.</p><div className="infoList"><span><MapPin/>{company.address}</span><span><Mail/>{company.email}</span><span><Phone/>{company.phone.join(' | ')}</span></div></div>
          <ContactForm />
        </section>
      </main>
    </PageShell>
  </>
}
