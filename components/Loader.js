'use client';
import { useEffect, useState } from 'react';

export default function Loader(){
  const [show, setShow] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setShow(false), 5000);
    return () => clearTimeout(t);
  }, []);
  if(!show) return null;
  return <div className="loaderScreen">
    <div className="loaderAura"><span></span><span></span><span></span></div>
    <div className="loaderRing"><img src="/logo.png" alt="Green Earth Bio Pack logo" /></div>
    <h1>Green Earth Bio Pack</h1>
    <p>Compostable packaging, crafted responsibly.</p>
    <div className="loaderLine"><span /></div>
  </div>
}
