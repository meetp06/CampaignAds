import React, { useState } from 'react';
import { Phone, Mail, MapPin, ArrowRight } from 'lucide-react';

export default function Contact({ onOpenCalendly }) {
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const waNumber = "919876543210"; // Placeholder WhatsApp number
    const text = `Hi CampaignAds, here's my campaign inquiry:

*Name*: ${formData.name}
*Company*: ${formData.company || 'N/A'}
*Email*: ${formData.email}
*Phone*: ${formData.phone}

*Message*:
${formData.message}`;
    
    const url = `https://wa.me/${waNumber}?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
  };

  return (
    <section id="contact" className="py-24 lg:py-32 bg-[var(--ink)] text-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 grid lg:grid-cols-2 gap-12">
        <div>
          <div className="text-xs uppercase tracking-[0.25em] text-white/50">06 — Contact</div>
          <h2 className="font-serif text-5xl lg:text-7xl mt-6 leading-[1] tracking-tight">
            Let's put your brand <span className="font-italic accent">outside.</span>
          </h2>
          <div className="mt-10 space-y-4 text-white/70">
            <div className="flex items-center gap-3"><Phone size={16} className="accent" /> +91 98765 43210</div>
            <div className="flex items-center gap-3"><Mail size={16} className="accent" /> hello@campaignads.in</div>
            <div className="flex items-center gap-3"><MapPin size={16} className="accent" /> Ahmedabad · Mumbai · Bengaluru</div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-4">
          <input 
            required
            value={formData.name}
            onChange={(e) => setFormData({...formData, name: e.target.value})}
            className="col-span-1 bg-white/5 border border-white/10 px-4 py-3 rounded-md text-white placeholder-white/40 focus:outline-none focus:border-[var(--accent)]" 
            placeholder="Name" 
          />
          <input 
            value={formData.company}
            onChange={(e) => setFormData({...formData, company: e.target.value})}
            className="col-span-1 bg-white/5 border border-white/10 px-4 py-3 rounded-md text-white placeholder-white/40 focus:outline-none focus:border-[var(--accent)]" 
            placeholder="Company" 
          />
          <input 
            required
            type="email"
            value={formData.email}
            onChange={(e) => setFormData({...formData, email: e.target.value})}
            className="col-span-2 bg-white/5 border border-white/10 px-4 py-3 rounded-md text-white placeholder-white/40 focus:outline-none focus:border-[var(--accent)]" 
            placeholder="Email" 
          />
          <input 
            required
            type="tel"
            value={formData.phone}
            onChange={(e) => setFormData({...formData, phone: e.target.value})}
            className="col-span-2 bg-white/5 border border-white/10 px-4 py-3 rounded-md text-white placeholder-white/40 focus:outline-none focus:border-[var(--accent)]" 
            placeholder="Phone (+91…)" 
          />
          <textarea 
            required
            rows="4" 
            value={formData.message}
            onChange={(e) => setFormData({...formData, message: e.target.value})}
            className="col-span-2 bg-white/5 border border-white/10 px-4 py-3 rounded-md text-white placeholder-white/40 focus:outline-none focus:border-[var(--accent)]" 
            placeholder="Tell us about your campaign — cities, dates, scale." 
          />
          <div className="col-span-2 grid sm:grid-cols-2 gap-4 mt-2">
            <button type="submit" className="inline-flex items-center justify-center gap-2 bg-[var(--accent)] text-white px-6 py-3 rounded-full text-sm hover:opacity-90 transition">
              Send enquiry <ArrowRight size={16} />
            </button>
            <button type="button" onClick={onOpenCalendly} className="inline-flex items-center justify-center gap-2 border border-white/20 bg-transparent text-white px-6 py-3 rounded-full text-sm hover:bg-white/5 transition">
              Book strategy call
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
