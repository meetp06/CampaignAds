import React from 'react';
import { Quote } from 'lucide-react';
import { useReveal } from '../hooks/useReveal';
import SectionHead from './shared/SectionHead';

const CLIENTS = [
  'TechCorp',
  'FreshMart',
  'UrbanStyle',
  'GreenLeaf Hotels',
  'SpeedRide',
  'CloudNine',
  'MetroBuild',
  'PureLife',
  'SwiftLogistics',
  'BrightPath Education',
];

const TESTIMONIALS = [
  {
    quote:
      'Our footfall increased 40% within the first month of the SG Highway hoardings. The team handled everything — we just approved the creative.',
    name: 'Rahul Mehta',
    role: 'CMO',
    company: 'FreshMart',
  },
  {
    quote:
      'Running campaigns across 5 cities used to take weeks of coordination. CampaignAds made it a single dashboard experience.',
    name: 'Priya Sharma',
    role: 'Brand Manager',
    company: 'UrbanStyle',
  },
  {
    quote:
      'The photo proofs and weekly reports gave us confidence that our budget was working. Best outdoor partner we\'ve worked with.',
    name: 'Vikram Singh',
    role: 'Director',
    company: 'MetroBuild',
  },
];

function ClientStrip() {
  const [ref, vis] = useReveal();
  return (
    <div
      ref={ref}
      className={`reveal ${vis ? 'in' : ''} mt-14 overflow-x-auto scrollbar-hide`}
    >
      <div className="flex items-center gap-8 lg:gap-12 min-w-max py-4 px-1">
        {CLIENTS.map((name, i) => (
          <React.Fragment key={name}>
            {i > 0 && (
              <span className="block w-px h-5 bg-[var(--line)] shrink-0" />
            )}
            <span className="font-serif text-lg lg:text-xl mute whitespace-nowrap select-none tracking-tight opacity-60 hover:opacity-100 transition-opacity">
              {name}
            </span>
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}

function TestimonialCard({ quote, name, role, company }) {
  const [ref, vis] = useReveal();
  return (
    <div
      ref={ref}
      className={`reveal ${vis ? 'in' : ''} bg-white border hairline p-8 lg:p-10 flex flex-col`}
    >
      <Quote size={28} className="accent shrink-0" strokeWidth={1.4} />
      <blockquote className="font-serif font-italic text-lg lg:text-xl leading-relaxed ink mt-5 flex-1">
        "{quote}"
      </blockquote>
      <div className="mt-8 pt-5 border-t hairline">
        <div className="font-sans text-sm ink font-medium">{name}</div>
        <div className="font-sans text-xs mute mt-0.5">
          {role}, {company}
        </div>
      </div>
    </div>
  );
}

export default function Testimonials() {
  return (
    <section id="clients" className="py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <SectionHead
          eyebrow="07 — Clients"
          title={
            <>
              Trusted by brands that{' '}
              <span className="font-italic accent">think big.</span>
            </>
          }
        />

        {/* Client logo strip */}
        <ClientStrip />

        {/* Testimonial cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-[var(--line)] mt-14 border hairline">
          {TESTIMONIALS.map((t, i) => (
            <TestimonialCard key={i} {...t} />
          ))}
        </div>
      </div>
    </section>
  );
}
