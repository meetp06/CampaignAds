import React, { useMemo } from 'react';
import { INDIA_DATA } from '../data/indiaData';

export default function CityMarquee() {
  // Pick a curated subset of major cities for the marquee (too many would be overwhelming)
  const cities = useMemo(() => {
    const allCities = Object.values(INDIA_DATA).flatMap(s => Object.keys(s.cities));
    // If there are too many cities, pick a representative sample
    if (allCities.length > 40) {
      const step = Math.floor(allCities.length / 30);
      return allCities.filter((_, i) => i % step === 0).slice(0, 30);
    }
    return allCities;
  }, []);

  const list = [...cities, ...cities];
  return (
    <section className="py-12 border-y hairline bg-paper overflow-hidden">
      <div className="flex marquee whitespace-nowrap gap-12 font-serif text-3xl lg:text-5xl">
        {list.map((c, i) => (
          <span key={i} className="ink">
            {c} <span className="accent font-italic">·</span>
          </span>
        ))}
      </div>
    </section>
  );
}
