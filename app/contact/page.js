import PageShell from '@/components/PageShell';
import ContactForm from '@/components/ContactForm';
import { company } from '@/data/company';
import { Mail, MapPin, Phone } from 'lucide-react';

export default function Contact(){
 return <PageShell><main><section className="pageHero"><span className="label reveal">Contact</span><h1 className="reveal-left">Order, customize or request business packaging support.</h1><p className="reveal-right">Use the form or contact Green Earth Bio Pack directly.</p></section><section className="section contact"><div className="contactInfo reveal-left"><h2>For orders and customization</h2><div className="infoList"><span><MapPin/>{company.address}</span><span><Mail/>{company.email}</span><span><Phone/>{company.phone.join(' | ')}</span></div></div><ContactForm /></section></main></PageShell>
}
