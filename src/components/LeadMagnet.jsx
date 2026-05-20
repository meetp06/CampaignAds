import React, { useState } from 'react';
import { BookOpen, Download } from 'lucide-react';
import html2pdf from 'html2pdf.js';

export default function LeadMagnet() {
  const handleDownload = () => {
    // Generate a real PDF on the fly using html2pdf
    const element = document.createElement('div');
    element.innerHTML = `
      <div style="font-family: sans-serif; padding: 40px; color: #0a0a0a;">
        <h1 style="color: #d9531e; font-size: 24px; margin-bottom: 20px;">CampaignAds.</h1>
        <h2 style="font-size: 32px; margin-bottom: 20px;">The 2026 Guide to Outdoor Ad Pricing</h2>
        <p style="font-size: 16px; line-height: 1.6;">
          Thank you for downloading our guide!
          <br/><br/>
          This is a placeholder document. Your actual PDF guide content will be inserted here.
        </p>
      </div>
    `;
    
    html2pdf().from(element).save('CampaignAds_Pricing_Guide_2026.pdf');
  };

  return (
    <section className="py-20 bg-accent-soft border-y hairline relative overflow-hidden">
      {/* Decorative BG element */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[var(--accent)] opacity-5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3"></div>

      <div className="max-w-5xl mx-auto px-6 lg:px-10 relative z-10 flex flex-col md:flex-row items-center justify-between gap-10">
        
        <div className="flex-1 text-center md:text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-white rounded-full text-[var(--accent)] text-xs font-bold tracking-widest uppercase mb-6 shadow-sm border hairline">
            <BookOpen size={14} /> Free Download
          </div>
          <h2 className="font-serif text-3xl lg:text-5xl ink leading-tight mb-4">
            The 2026 Guide to <br className="hidden md:block" />
            <span className="font-italic accent">Outdoor Ad Pricing.</span>
          </h2>
          <p className="text-base text-ink/70 max-w-lg mx-auto md:mx-0">
            Stop overpaying for billboards. Download our comprehensive PDF guide covering average rates across India's top 10 cities, negotiation strategies, and ROI measurement.
          </p>
        </div>

        <div className="w-full md:w-auto bg-white p-8 rounded-2xl border hairline shadow-xl flex flex-col items-center justify-center text-center">
          <div className="w-16 h-20 bg-paper border hairline shadow-sm rounded-md mb-6 relative overflow-hidden flex flex-col">
            <div className="bg-[var(--ink)] h-6 w-full text-[6px] text-white flex items-center justify-center uppercase tracking-widest">Guide</div>
            <div className="flex-1 flex items-center justify-center text-[var(--accent)]">
              <BookOpen size={24} opacity={0.5} />
            </div>
            <div className="absolute bottom-0 right-0 w-4 h-4 bg-paper border-l border-t hairline transform translate-x-2 translate-y-2 rotate-45"></div>
          </div>
          <h4 className="font-medium ink mb-1">Get the PDF Guide</h4>
          <p className="text-xs mute mb-6">100% Free.</p>
          <button 
            onClick={handleDownload}
            className="w-full btn-primary px-6 py-3 rounded-full text-sm flex items-center justify-center gap-2 shadow-md hover:shadow-lg transition-all"
          >
            <Download size={16} /> Download Now
          </button>
        </div>

      </div>
    </section>
  );
}
