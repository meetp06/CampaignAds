import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { useReveal } from '../hooks/useReveal';
import SectionHead from './shared/SectionHead';
import { SERVICES } from '../data/services';

function ServiceCard({ icon: Icon, title, desc }) {
  const [ref, vis] = useReveal();
  return (
    <div ref={ref} className={`bg-white p-8 lg:p-10 group reveal ${vis ? 'in' : ''} hover:bg-paper transition-colors`}>
      <Icon size={28} className="ink" strokeWidth={1.4} />
      <h3 className="font-serif text-2xl mt-6 ink">{title}</h3>
      <p className="mt-3 mute text-sm leading-relaxed">{desc}</p>
      <div className="mt-8 flex items-center gap-2 text-xs uppercase tracking-[0.2em] ink opacity-0 group-hover:opacity-100 transition-opacity">
        Learn more <ArrowUpRight size={14} />
      </div>
    </div>
  );
}

export default function Services() {
  return (
    <section id="services" className="py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <SectionHead eyebrow="01 — Services" title={<>Outdoor media,<br/><span className="font-italic accent">end to end.</span></>} />
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-[var(--line)] mt-14 border hairline">
          {SERVICES.map((s, i) => (
            <ServiceCard key={i} {...s} />
          ))}
        </div>
      </div>
    </section>
  );
}
