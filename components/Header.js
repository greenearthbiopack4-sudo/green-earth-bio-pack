'use client';

import { useState } from 'react';
import { usePathname } from 'next/navigation';
import { company } from '@/data/company';

export default function Header(){
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return <header className="siteHeader">
    <a className="brand" href="/" onClick={() => setOpen(false)}>
      <img src="/logo.png" alt="Green Earth Bio Pack logo" />
      <span><b>{company.name}</b><small>{company.tagline}</small></span>
    </a>

    <button className={`menuToggle ${open ? 'open' : ''}`} type="button" aria-label="Toggle navigation" onClick={() => setOpen(!open)}>
      <span></span><span></span><span></span>
    </button>

    <nav className={open ? 'open' : ''}>
      {company.nav.map(n => <a className={pathname === n.href ? 'active' : ''} key={n.href} href={n.href} onClick={() => setOpen(false)}>{n.label}</a>)}
    </nav>
    <a className="navCta" href="/contact">Get Quote</a>
  </header>
}
