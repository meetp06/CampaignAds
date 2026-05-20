import React from 'react';
import SectionHead from './shared/SectionHead';
import { TrendingUp, Users, Target } from 'lucide-react';

const STUDIES = [
  {
    brand: "Prestige Group",
    industry: "Real Estate",
    metric: "42%",
    metricLabel: "Increase in Site Visits",
    description: "Deployed 15 strategic hoardings near major IT corridors in Bengaluru, resulting in a massive spike in weekend site walk-ins for their new luxury villa project.",
    icon: <TrendingUp size={20} className="accent" />
  },
  {
    brand: "Apollo Hospitals",
    industry: "Healthcare",
    metric: "2.5M+",
    metricLabel: "Daily Impressions",
    description: "City-wide bus shelter takeover in Ahmedabad to promote their new oncology wing, building massive trust and regional dominance in just 4 weeks.",
    icon: <Users size={20} className="accent" />
  },
  {
    brand: "Malabar Gold",
    industry: "Retail",
    metric: "3x",
    metricLabel: "Footfall during Diwali",
    description: "Aggressive gantry and mall branding around their flagship stores in Mumbai, ensuring they captured the festive shopping rush perfectly.",
    icon: <Target size={20} className="accent" />
  }
];

export default function CaseStudies() {
  return (
    <section className="py-24 lg:py-32 bg-white border-b hairline">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <SectionHead eyebrow="06 — Case Studies" title={<>Don't just take our <span className="font-italic accent">word for it.</span></>} />
        
        <div className="mt-14 grid md:grid-cols-3 gap-8">
          {STUDIES.map((study, idx) => (
            <div key={idx} className="bg-paper border hairline rounded-2xl p-8 hover:-translate-y-1 transition-transform duration-300">
              <div className="flex justify-between items-start mb-8">
                <div>
                  <h4 className="font-serif text-2xl ink">{study.brand}</h4>
                  <span className="text-xs uppercase tracking-wider mute">{study.industry}</span>
                </div>
                <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center border hairline shadow-sm">
                  {study.icon}
                </div>
              </div>
              
              <div className="mb-6">
                <div className="text-4xl font-serif text-[var(--accent)] mb-1">{study.metric}</div>
                <div className="text-sm font-medium ink">{study.metricLabel}</div>
              </div>
              
              <p className="text-sm mute leading-relaxed border-t hairline pt-6">
                {study.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
