import React, { useState } from 'react';
import { Phone, ArrowRight } from 'lucide-react';

export default function TopBanner() {
  const [phone, setPhone] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (phone.trim().length >= 10) {
      const waNumber = "919876543210";
      const text = `Hi CampaignAds, please call me back regarding an outdoor advertising campaign. My number is ${phone}.`;
      window.open(`https://wa.me/${waNumber}?text=${encodeURIComponent(text)}`, '_blank');
      setPhone('');
    }
  };

  return (
    <div className="bg-[var(--accent)] text-white text-xs py-2 px-4 flex flex-col sm:flex-row items-center justify-center gap-3 w-full z-50">
      <span className="font-medium tracking-wide">Need help planning? We'll call you within 10 minutes.</span>
      <form onSubmit={handleSubmit} className="flex items-center gap-1.5 h-7">
        <div className="relative flex items-center bg-white/20 rounded pl-2 pr-1 h-full w-48 focus-within:bg-white/30 transition-colors">
          <Phone size={12} className="text-white/80" />
          <input 
            type="tel" 
            placeholder="Enter your phone..." 
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            required
            className="bg-transparent text-white placeholder-white/60 focus:outline-none w-full px-2 text-xs"
          />
        </div>
        <button type="submit" className="h-full px-3 bg-white text-[var(--accent)] font-medium rounded hover:bg-paper transition-colors flex items-center gap-1">
          Call me <ArrowRight size={12} />
        </button>
      </form>
    </div>
  );
}
