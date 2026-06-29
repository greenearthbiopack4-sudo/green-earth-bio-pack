import PageShell from '@/components/PageShell';
import { products, industries } from '@/data/company';
import { ArrowRight, Leaf, PackageCheck } from 'lucide-react';

export default function Products(){
 return <PageShell><main><section className="pageHero"><span className="label reveal">Products</span><h1 className="reveal-left">Compostable bags designed for everyday home & commercial use.</h1><p className="reveal-right">A refined product catalogue experience with clear descriptions and fast enquiry actions.</p></section><section className="section darkBlock"><div className="productGrid wide">{products.map(([title,desc],i)=><article className="productCard scale-in" style={{transitionDelay:`${i*70}ms`}} key={title}><div className="productIcon"><Leaf/></div><h3>{title}</h3><p>{desc}</p><a href="/contact">Request Quote <ArrowRight size={16}/></a></article>)}</div></section><section className="section"><div className="sectionHead reveal"><span className="label">Use Cases</span><h2>Built for high-frequency home and  business environments.</h2></div><div className="chips">{industries.map(x=><span key={x}><PackageCheck size={16}/>{x}</span>)}</div></section></main></PageShell>
}
