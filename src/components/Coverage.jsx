import React, { useState } from 'react';
import { Compass, ChevronDown, Search } from 'lucide-react';
import { useReveal } from '../hooks/useReveal';
import SectionHead from './shared/SectionHead';
import { INDIA_DATA } from '../data/indiaData';

function CoverageTile({ state, count, cities }) {
  const [ref, vis] = useReveal();
  return (
    <div ref={ref} className={`bg-white p-8 reveal ${vis ? 'in' : ''} group hover:bg-paper transition`}>
      <div className="flex items-start justify-between">
        <div>
          <div className="font-serif text-2xl ink">{state}</div>
          <div className="mute text-sm mt-1">{cities} cities</div>
        </div>
        <Compass size={18} className="mute group-hover:accent transition-colors" strokeWidth={1.4} />
      </div>
      <div className="mt-10 font-serif text-4xl ink">{count}<span className="accent">+</span></div>
      <div className="text-xs uppercase tracking-[0.2em] mute mt-1">Active boards</div>
    </div>
  );
}

export default function Coverage() {
  const allStates = Object.entries(INDIA_DATA);
  const [showAll, setShowAll] = useState(false);
  const [search, setSearch] = useState('');

  const filtered = search
    ? allStates.filter(([state]) => state.toLowerCase().includes(search.toLowerCase()))
    : allStates;

  const displayed = showAll ? filtered : filtered.slice(0, 8);

  return (
    <section id="coverage" className="py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <SectionHead eyebrow="03 — Coverage" title={<>From metros to <span className="font-italic accent">main streets.</span></>} />

        {/* Search & count */}
        <div className="mt-14 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
          <div className="text-sm mute">
            Covering <span className="ink font-medium">{allStates.length} states & UTs</span> across India
          </div>
          <div className="relative">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 mute" />
            <input
              type="text"
              value={search}
              onChange={(e) => { setSearch(e.target.value); setShowAll(true); }}
              placeholder="Search states..."
              className="pl-9 pr-4 py-2 border hairline rounded-full text-sm bg-white focus:outline-none focus:border-[var(--accent)] w-56"
            />
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-px bg-[var(--line)] border hairline">
          {displayed.map(([state, data]) => (
            <CoverageTile key={state} state={state} count={data.locations} cities={Object.keys(data.cities).length} />
          ))}
        </div>

        {!search && allStates.length > 8 && (
          <div className="mt-8 text-center">
            <button
              onClick={() => setShowAll(!showAll)}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full border hairline text-sm ink hover:bg-paper transition-all"
            >
              {showAll ? 'Show less' : `View all ${allStates.length} states`}
              <ChevronDown size={16} className={`transition-transform duration-300 ${showAll ? 'rotate-180' : ''}`} />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
