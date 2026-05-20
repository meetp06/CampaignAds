import React from 'react';
import { FileCheck2, Eye, Truck, BarChart3 } from 'lucide-react';
import { useReveal } from '../hooks/useReveal';
import SectionHead from './shared/SectionHead';

const STEPS = [
  { icon: FileCheck2, title: 'Inquire',  desc: 'Share your locations, dates and creative requirements.' },
  { icon: Eye,        title: 'Plan',     desc: 'We propose sites with photos, footfall data and pricing.' },
  { icon: Truck,      title: 'Install',  desc: 'Production, printing and pasting handled within 48 hours.' },
  { icon: BarChart3,  title: 'Report',   desc: 'Photo + video proofs of display, weekly performance updates.' },
];

function ProcessCard({ icon: Icon, title, desc, idx }) {
  const [ref, vis] = useReveal();
  return (
    <div ref={ref} className={`bg-white border hairline p-8 reveal ${vis ? 'in' : ''}`} style={{ transitionDelay: `${idx * 120}ms` }}>
      <div className="flex items-center justify-between">
        <Icon size={24} className="ink" strokeWidth={1.4} />
        <span className="font-serif text-xl accent">0{idx + 1}</span>
      </div>
      <h3 className="font-serif text-2xl ink mt-8">{title}</h3>
      <p className="mt-2 mute text-sm leading-relaxed">{desc}</p>
    </div>
  );
}

export default function Process() {
  return (
    <section id="process" className="py-24 lg:py-32 bg-paper border-y hairline">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <SectionHead eyebrow="04 — Process" title={<>Simple. Tracked. <span className="font-italic accent">Accountable.</span></>} />
        <div className="mt-14 grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {STEPS.map((s, i) => (
            <ProcessCard key={i} idx={i} {...s} />
          ))}
        </div>
      </div>
    </section>
  );
}
