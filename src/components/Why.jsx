import React from 'react';
import { Shield, Sparkles, Zap, BarChart3 } from 'lucide-react';
import SectionHead from './shared/SectionHead';

export default function Why() {
  const points = [
    { icon: Shield,    title: 'Owned inventory',     desc: 'Direct relationships — no middleman markups.' },
    { icon: Sparkles,  title: 'Photo proofs',        desc: 'Geo-tagged install confirmation for every board.' },
    { icon: Zap,       title: '48-hour turnaround',  desc: 'Production to pasting in two working days.' },
    { icon: BarChart3, title: 'Weekly reports',      desc: 'Footfall and visibility updates throughout the campaign.' },
  ];
  return (
    <section className="py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 grid lg:grid-cols-12 gap-10">
        <div className="lg:col-span-5">
          <SectionHead eyebrow="05 — Why us" title={<>Built for brands<br/>that <span className="font-italic accent">measure</span>.</>} small />
          <p className="mt-6 mute font-sans max-w-md">
            Outdoor advertising shouldn't be a black box. Every campaign we run is documented, photographed, and reported — so you know exactly what your money bought.
          </p>
        </div>
        <div className="lg:col-span-7 grid sm:grid-cols-2 gap-px bg-[var(--line)] border hairline">
          {points.map((p, i) => (
            <div key={i} className="bg-white p-7">
              <p.icon size={22} className="accent" strokeWidth={1.4} />
              <div className="font-serif text-xl ink mt-5">{p.title}</div>
              <div className="mute text-sm mt-1">{p.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
