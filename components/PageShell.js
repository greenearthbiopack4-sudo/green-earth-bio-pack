import Header from './Header';
import RevealProvider from './Reveal';
import { company } from '@/data/company';

export default function PageShell({children}){
  return <>
    <RevealProvider />
    <Header />
    {children}
    <footer className="siteFooter">
      <div className="footerGlow" />
      <div className="footerBrand">
        <img src="/logo.png" alt="Green Earth Bio Pack logo" />
        <div><b>{company.name} © 2025</b><p>{company.headline}</p></div>
      </div>
      <div className="footerLinks">
        {company.nav.slice(0,6).map(item => <a key={item.href} href={item.href}>{item.label}</a>)}
      </div>
      <a className="footerContact" href="/contact">Contact us →</a>
    </footer>
  </>
}
