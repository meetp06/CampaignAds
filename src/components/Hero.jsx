import React from 'react';
import { ArrowRight } from 'lucide-react';
import { useReveal } from '../hooks/useReveal';
import Counter from './shared/Counter';
import { TOTAL_LOCATIONS, TOTAL_CITIES, TOTAL_STATES } from '../data/indiaData';

export default function Hero({ onOpenCalendly }) {
  const [ref, vis] = useReveal();
  return (
    <section className="relative pt-16 pb-24 lg:pt-24 lg:pb-32 overflow-hidden border-b hairline bg-paper min-h-[90vh] flex items-center">
      <div className="absolute inset-0 grid-bg opacity-30"></div>
      <div className="max-w-7xl mx-auto px-6 lg:px-10 relative">
        <div ref={ref} className={`reveal ${vis ? 'in' : ''}`}>
          <div className="text-xs tracking-[0.25em] uppercase mute mb-8 flex items-center gap-3">
            <span className="blink">Pan-India outdoor media</span>
          </div>
          <h1 className="font-serif text-[44px] leading-[1.02] sm:text-6xl lg:text-[88px] lg:leading-[0.98] tracking-tight max-w-5xl">
            Your brand,<br />
            on every <span className="font-italic accent">street</span> that matters.
          </h1>
          <p className="mt-8 max-w-xl text-lg mute font-sans">
            We plan, install and monitor outdoor advertising across {TOTAL_STATES}+ states and {TOTAL_CITIES}+ Indian cities — hoardings, bus shelters, unipoles, mall branding and airport media, end-to-end.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <a href="#plan" className="btn-primary inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm">
              Plan your campaign <ArrowRight size={16} />
            </a>
            <a href="#coverage" className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm border hairline ink">
              View coverage
            </a>
          </div>
        </div>

        {/* Stat strip */}
        <div className="mt-20 lg:mt-28 grid grid-cols-2 md:grid-cols-4 border-t border-b hairline divide-x divide-y md:divide-y-0 divide-[var(--line)]">
          {[
            { n: TOTAL_LOCATIONS, suf: '+', label: 'Locations' },
            { n: TOTAL_CITIES,    suf: '+', label: 'Cities' },
            { n: TOTAL_STATES,    suf: '',  label: 'States & UTs' },
            { n: 12,              suf: '+', label: 'Years on the road' },
          ].map((s, i) => (
            <div key={i} className="py-8 px-6">
              <div className="font-serif text-4xl lg:text-5xl ink">
                <Counter to={s.n} suffix={s.suf} />
              </div>
              <div className="text-xs uppercase tracking-[0.2em] mute mt-2">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
