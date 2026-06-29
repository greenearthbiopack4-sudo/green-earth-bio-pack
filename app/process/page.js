import Image from 'next/image';
import PageShell from '@/components/PageShell';
import Reveal from '@/components/Reveal';
import { process } from '@/data/company';
import { ShieldCheck, Printer, Flag, BadgeCheck, ThumbsUp, CakeSlice, PackageCheck } from 'lucide-react';

const featuresLeft = [
  { icon: ShieldCheck, title: 'Compostable proof', text: 'Designed for responsible packaging requirements.' },
  { icon: Printer, title: 'Customised printing in-house', text: 'Brand names, sizes and artwork can be handled cleanly.' },
  { icon: Flag, title: 'Purpose-led manufacturing', text: 'Built for eco-conscious businesses and bulk buyers.' },
  { icon: BadgeCheck, title: 'Certified documentation', text: 'CPCB, CIPET, ISO and KSPCB certificate-ready support.' },
];

const featuresRight = [
  { icon: ThumbsUp, title: 'Smooth carry finish', text: 'Neat handle cut and premium bag presentation.' },
  { icon: CakeSlice, title: 'Compostable & traceable', text: 'Packaging aligned with verifiable compliance needs.' },
  { icon: PackageCheck, title: 'High-volume capacity', text: 'Reliable supply for retail, grocery and institutional orders.' },
];

export default function Process(){
 return <PageShell><main>
  <section className="pageHero"><span className="label reveal">Process</span><h1 className="reveal-left">A clean manufacturing journey from material to dispatch.</h1></section>

  <section className="section featureBagSection">
    <Reveal className="sectionHead">
      <span className="label">Built for today. Compostable for tomorrow.</span>
      <h2>Premium compostable bags with Green Earth Bio Pack branding.</h2>
    </Reveal>

    <div className="bagShowcase">
      <div className="bagCopy reveal-left">
        <h3>BUILT FOR TODAY.<br/>COMPOSTABLE FOR<br/>TOMORROW.</h3>
        <p>At <b>Green Earth Bio Pack</b>, packaging should do more than carry products. It should reflect care, compliance and responsibility.</p>
      </div>

      <div className="calloutColumn leftCallouts">
        {featuresLeft.map((item,i)=>{
          const Icon=item.icon;
          return <div className="bagCallout reveal-left" style={{transitionDelay:`${i*90}ms`}} key={item.title}>
            <div><h4>{item.title}</h4><p>{item.text}</p></div><span><Icon size={22}/></span><i />
          </div>
        })}
      </div>

      <div className="bagCenter scale-in">
        <div className="soilCloud"></div>
        <div className="productBag">
          <div className="bagHandle"></div>
          <div className="bagLogoWrap"><Image src="/logo.png" alt="Green Earth Bio Pack logo" width={76} height={76}/><strong>Green Earth<br/>Bio Pack</strong></div>
          <div className="bagLabel">
            <b>Biodegradable & Compostable Bags</b>
            <small>Eco-Friendly • Compostable • Renewable Resource Packaging</small>
          </div>
          <div className="bagFooter">WE MAKE ENVIRONMENTALLY RESPONSIBLE PRODUCTS</div>
        </div>
      </div>

      <div className="calloutColumn rightCallouts">
        {featuresRight.map((item,i)=>{
          const Icon=item.icon;
          return <div className="bagCallout right reveal-right" style={{transitionDelay:`${i*110}ms`}} key={item.title}>
            <i /><span><Icon size={22}/></span><div><h4>{item.title}</h4><p>{item.text}</p></div>
          </div>
        })}
      </div>
    </div>
  </section>

  <section className="section"><div className="timeline vertical">{process.map((p,i)=><div className="step reveal" style={{transitionDelay:`${i*90}ms`}} key={p[0]}><b>{p[0]}</b><h3>{p[1]}</h3><p>{p[2]}</p></div>)}</div></section>
 </main></PageShell>
}
