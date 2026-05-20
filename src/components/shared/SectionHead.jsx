import React from 'react';
import { useReveal } from '../../hooks/useReveal';

export default function SectionHead({ eyebrow, title, small }) {
  const [ref, vis] = useReveal();
  return (
    <div ref={ref} className={`reveal ${vis ? 'in' : ''}`}>
      <div className="text-xs uppercase tracking-[0.25em] mute">{eyebrow}</div>
      <h2 className={`font-serif tracking-tight mt-5 ink ${small ? 'text-4xl lg:text-5xl' : 'text-5xl lg:text-7xl leading-[1.02]'}`}>
        {title}
      </h2>
    </div>
  );
}
