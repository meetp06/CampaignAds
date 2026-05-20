import React, { useState, useEffect } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  const items = ['Services', 'Coverage', 'Plan', 'Process', 'Clients', 'Contact'];
  return (
    <header className={`sticky top-0 inset-x-0 z-50 transition-all duration-500 ${scrolled ? 'bg-white/85 backdrop-blur-md border-b hairline' : 'bg-white'}`}>
      <div className="max-w-7xl mx-auto px-6 lg:px-10 h-16 flex items-center justify-between">
        <a href="#" className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-full bg-[var(--ink)] grid place-items-center">
            <div className="w-2 h-2 rounded-full bg-[var(--accent)]" />
          </div>
          <span className="font-serif text-xl ink">CampaignAds<span className="accent">.</span></span>
        </a>
        <nav className="hidden md:flex items-center gap-9 text-sm">
          {items.map(i => (
            <a key={i} href={`#${i.toLowerCase()}`} className="ink hover:accent transition-colors">{i}</a>
          ))}
        </nav>
        <a href="#plan" className="hidden md:inline-flex items-center gap-2 btn-primary text-sm px-4 py-2 rounded-full">
          Plan a campaign <ArrowUpRight size={14} />
        </a>
        <button className="md:hidden" onClick={() => setOpen(!open)} aria-label="menu">
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <div className="md:hidden bg-white border-t hairline">
          <div className="px-6 py-5 flex flex-col gap-4">
            {items.map(i => (
              <a key={i} href={`#${i.toLowerCase()}`} onClick={() => setOpen(false)} className="ink">{i}</a>
            ))}
            <a href="#plan" onClick={() => setOpen(false)} className="btn-primary text-center py-2 rounded-full">Plan a campaign</a>
          </div>
        </div>
      )}
    </header>
  );
}
