import React, { useState } from 'react';
import SectionHead from './shared/SectionHead';
import { Building2, HeartPulse, GraduationCap, ShoppingBag } from 'lucide-react';

const INDUSTRIES = [
  {
    id: 'real-estate',
    icon: <Building2 size={24} />,
    title: 'Real Estate',
    subtitle: 'Drive site visits and project awareness.',
    content: 'Real estate thrives on local visibility. We position your hoardings at strategic junctions near your project sites and major arterial roads. This ensures high-income commuters see your luxury apartments or commercial spaces multiple times a week, building the trust required for high-ticket investments.',
    metrics: ['40% higher site footfall', 'Targeted radius branding', 'Premium uniploe placements']
  },
  {
    id: 'healthcare',
    icon: <HeartPulse size={24} />,
    title: 'Healthcare',
    subtitle: 'Build trust and regional authority.',
    content: 'When people need medical care, they look for familiar, trusted names. Dominating the outdoor spaces around your hospital creates unmatched regional authority. We help you showcase your specialist doctors and advanced facilities on high-visibility transit media to ensure you are the first choice in emergencies.',
    metrics: ['Build instant trust', 'Promote specialized wings', 'Directional marketing']
  },
  {
    id: 'education',
    icon: <GraduationCap size={24} />,
    title: 'Education',
    subtitle: 'Dominate admission season.',
    content: 'For universities and schools, visibility during admission season is make-or-break. We deploy aggressive city-wide transit campaigns (buses and shelters) combined with massive hoardings near competing hubs to ensure your institution is top-of-mind for parents and students.',
    metrics: ['City-wide transit reach', 'Hyper-local school targeting', 'High ROI on admissions']
  },
  {
    id: 'retail',
    icon: <ShoppingBag size={24} />,
    title: 'Retail & Brands',
    subtitle: 'Trigger impulse purchases.',
    content: 'FMCG and retail brands need sheer volume. We utilize mall branding, gantries, and dense bus shelter networks to put your product in front of millions of daily commuters. Perfect for festive season launches, new store openings, and massive brand awareness campaigns.',
    metrics: ['Millions of daily impressions', 'Point-of-sale proximity', 'Festive campaign blasts']
  }
];

export default function Industries() {
  const [activeTab, setActiveTab] = useState(INDUSTRIES[0].id);

  const activeData = INDUSTRIES.find(i => i.id === activeTab);

  return (
    <section className="py-24 lg:py-32 bg-paper border-b hairline">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <SectionHead eyebrow="03 — Industries" title={<>Tailored strategies for <span className="font-italic accent">your sector.</span></>} />
        
        <div className="mt-14 grid lg:grid-cols-12 gap-10">
          
          <div className="lg:col-span-4 flex flex-col gap-2">
            {INDUSTRIES.map(ind => (
              <button 
                key={ind.id}
                onClick={() => setActiveTab(ind.id)}
                className={`p-4 rounded-xl border text-left transition-all duration-300 flex items-start gap-4
                  ${activeTab === ind.id 
                    ? 'bg-white border-[var(--ink)] shadow-md translate-x-2' 
                    : 'bg-transparent border-transparent hover:bg-black/5'}`}
              >
                <div className={`p-2 rounded-lg ${activeTab === ind.id ? 'bg-[var(--accent)] text-white' : 'bg-black/5 ink'}`}>
                  {ind.icon}
                </div>
                <div>
                  <h4 className={`font-serif text-lg ${activeTab === ind.id ? 'ink' : 'mute'}`}>{ind.title}</h4>
                  <p className="text-xs mute mt-1">{ind.subtitle}</p>
                </div>
              </button>
            ))}
          </div>

          <div className="lg:col-span-8">
            <div className="bg-white rounded-2xl border hairline p-8 lg:p-12 h-full flex flex-col justify-center animate-in fade-in slide-in-from-right-4 duration-500" key={activeData.id}>
              <div className="p-3 bg-accent-soft text-[var(--accent)] w-fit rounded-xl mb-6">
                {activeData.icon}
              </div>
              <h3 className="font-serif text-3xl lg:text-4xl ink leading-tight">
                {activeData.title} <span className="font-italic accent">Solutions</span>
              </h3>
              <p className="mt-6 text-base lg:text-lg ink/80 leading-relaxed max-w-2xl">
                {activeData.content}
              </p>
              
              <div className="mt-10 pt-10 border-t hairline grid sm:grid-cols-3 gap-6">
                {activeData.metrics.map((m, i) => (
                  <div key={i} className="flex flex-col gap-2">
                    <div className="w-8 h-[1px] bg-[var(--accent)]" />
                    <span className="text-sm font-medium ink">{m}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
