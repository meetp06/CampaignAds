import React, { useState, useEffect, useMemo, useRef } from 'react';
import { MapPin, Check, Plus, Minus, ArrowRight, X, Download } from 'lucide-react';
import SectionHead from './shared/SectionHead';
import SearchableSelect from './shared/SearchableSelect';
import LeadCaptureModal from './shared/LeadCaptureModal';
import { INDIA_DATA } from '../data/indiaData';
import html2pdf from 'html2pdf.js';

const Step = ({ n, title, children, last }) => (
  <div className={`p-8 lg:p-10 ${last ? '' : 'border-b hairline'}`}>
    <div className="flex items-baseline gap-4 mb-5">
      <span className="font-serif text-2xl accent">{n}</span>
      <h3 className="font-serif text-xl ink">{title}</h3>
    </div>
    {children}
  </div>
);

const Row = ({ k, v }) => (
  <div className="flex justify-between gap-4">
    <span className="mute">{k}</span>
    <span className="ink text-right">{v}</span>
  </div>
);

// Updated with realistic Indian market pricing ranges (rough base estimates)
const MEDIA_TYPES = [
  { id: 'hoarding', label: 'Hoardings', price: 65000 },
  { id: 'bus_shelter', label: 'Bus Shelters', price: 15000 },
  { id: 'unipole', label: 'Unipoles', price: 40000 },
  { id: 'mall', label: 'Mall Branding', price: 55000 },
  { id: 'airport', label: 'Airport Media', price: 150000 },
  { id: 'gantry', label: 'Gantries', price: 95000 }
];

export default function LocationFinder() {
  const summaryRef = useRef(null);
  
  const [mediaType, setMediaType] = useState('hoarding');
  const [state, setState] = useState('Maharashtra');
  const [city, setCity] = useState('Mumbai');
  const [customCity, setCustomCity] = useState('');
  
  const [picked, setPicked] = useState([]);
  const [customLocation, setCustomLocation] = useState('');
  const [customPicked, setCustomPicked] = useState([]);
  const [qty, setQty] = useState(1);

  // Modal State
  const [modalOpen, setModalOpen] = useState(false);
  const [actionType, setActionType] = useState('whatsapp'); // 'whatsapp' | 'pdf'

  const stateOptions = useMemo(() => Object.keys(INDIA_DATA).map(s => ({
    value: s,
    label: s,
    badge: `${INDIA_DATA[s].locations} loc`
  })), []);

  const cities = useMemo(() => Object.keys(INDIA_DATA[state]?.cities || {}), [state]);
  const cityOptions = useMemo(() => cities.map(c => ({
    value: c,
    label: c,
    badge: `${INDIA_DATA[state]?.cities[c].length} loc`
  })), [cities, state]);

  useEffect(() => { 
    setCity(cities[0] || ''); 
    setPicked([]); 
    setCustomPicked([]); 
    setCustomCity('');
  }, [state, cities]);

  useEffect(() => { 
    setPicked([]); 
    setCustomPicked([]); 
    setCustomCity('');
  }, [city]);

  const locations = INDIA_DATA[state]?.cities[city] || [];
  const togglePick = (l) =>
    setPicked(p => p.includes(l) ? p.filter(x => x !== l) : [...p, l]);

  const addCustomLocation = () => {
    if (customLocation.trim() && !customPicked.includes(customLocation.trim())) {
      setCustomPicked([...customPicked, customLocation.trim()]);
      setCustomLocation('');
    }
  };

  const removeCustomLocation = (loc) => {
    setCustomPicked(p => p.filter(x => x !== loc));
  };

  const totalPicked = [...picked, ...customPicked];
  const selectedMedia = MEDIA_TYPES.find(m => m.id === mediaType);
  const estimate = selectedMedia ? selectedMedia.price * totalPicked.length * qty : 0;
  const displayCity = customCity.trim() || city;

  // --- Actions ---
  const handleModalSubmit = (data) => {
    const { name, email, actionType } = data;
    
    if (actionType === 'whatsapp') {
      const waNumber = "919876543210"; // Placeholder WhatsApp number, user can change
      const text = `Hi CampaignAds, I'd like a formal quote.

*Name*: ${name}
*Email*: ${email}

*Campaign Details:*
*Format*: ${selectedMedia.label}
*State*: ${state}
*City*: ${displayCity}
*Locations*: ${totalPicked.join(', ')}
*Units per Location*: ${qty}
*Total Units*: ${totalPicked.length * qty}
*Estimated Budget*: ₹${estimate.toLocaleString('en-IN')}`;

      const url = `https://wa.me/${waNumber}?text=${encodeURIComponent(text)}`;
      window.open(url, '_blank');
    } 
    else if (actionType === 'pdf') {
      // Small timeout to let UI update if needed before capturing
      setTimeout(() => {
        const element = summaryRef.current;
        const opt = {
          margin: 0.5,
          filename: `CampaignAds_Brief_${displayCity}.pdf`,
          image: { type: 'jpeg', quality: 0.98 },
          html2canvas: { scale: 2, useCORS: true },
          jsPDF: { unit: 'in', format: 'letter', orientation: 'portrait' }
        };
        html2pdf().set(opt).from(element).save();
      }, 100);
    }
  };

  return (
    <section id="plan" className="py-24 lg:py-32 bg-paper border-y hairline">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <SectionHead eyebrow="02 — Plan" title={<>Build your <span className="font-italic accent">campaign</span> step by step.</>} />

        <div className="mt-14 grid lg:grid-cols-5 gap-8">
          {/* left: form */}
          <div className="lg:col-span-3 bg-white border hairline rounded-xl overflow-hidden">
            <Step n="01" title="Pick media format">
              <div className="flex flex-wrap gap-2">
                {MEDIA_TYPES.map(m => (
                  <button key={m.id} onClick={() => setMediaType(m.id)}
                    className={`px-4 py-2 rounded-full border hairline text-sm transition-all ${mediaType === m.id ? 'chip-active' : 'ink hover:bg-paper'}`}>
                    {m.label}
                  </button>
                ))}
              </div>
            </Step>

            <Step n="02" title="Pick a state">
              <div className="max-w-md">
                <SearchableSelect
                  options={stateOptions}
                  value={state}
                  onChange={setState}
                  placeholder="Search states..."
                />
              </div>
            </Step>

            <Step n="03" title="Pick a city">
              <div className="max-w-md space-y-3">
                <SearchableSelect
                  options={cityOptions}
                  value={city}
                  onChange={setCity}
                  placeholder="Search listed cities..."
                />
                
                <div className="pt-2">
                  <label className="text-xs mute mb-1 block">Don't see your city? Add it manually:</label>
                  <input
                    type="text"
                    value={customCity}
                    onChange={(e) => setCustomCity(e.target.value)}
                    placeholder="Enter custom city..."
                    className="w-full bg-paper border hairline px-4 py-2 rounded-lg text-sm focus:outline-none focus:border-[var(--accent)]"
                  />
                </div>
              </div>
            </Step>

            <Step n="04" title="Select locations">
              <div className="grid sm:grid-cols-2 gap-2 mb-4">
                {locations.map(l => {
                  const on = picked.includes(l);
                  return (
                    <button key={l} onClick={() => togglePick(l)}
                      className={`flex items-center justify-between px-4 py-3 border hairline text-sm transition-all text-left rounded-lg
                                  ${on ? 'bg-[var(--ink)] text-white border-[var(--ink)] shadow-md' : 'bg-white ink hover:bg-paper'}`}>
                      <span className="flex items-center gap-2">
                        <MapPin size={14} className={on ? 'text-white' : 'accent'} /> {l}
                      </span>
                      {on ? <Check size={14} /> : <Plus size={14} />}
                    </button>
                  );
                })}
                {customPicked.map(l => (
                  <div key={l} className="flex items-center justify-between px-4 py-3 border border-[var(--ink)] bg-[var(--ink)] text-white text-sm rounded-lg shadow-md">
                    <span className="flex items-center gap-2">
                      <MapPin size={14} className="text-white" /> {l} <span className="text-[10px] bg-white/20 px-1.5 rounded uppercase tracking-widest ml-1">Custom</span>
                    </span>
                    <button onClick={() => removeCustomLocation(l)} className="hover:text-red-400 transition-colors">
                      <X size={14} />
                    </button>
                  </div>
                ))}
              </div>
              <div className="flex gap-2 max-w-md mt-4 pt-4 border-t hairline">
                <input
                  type="text"
                  value={customLocation}
                  onChange={(e) => setCustomLocation(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && addCustomLocation()}
                  placeholder="Add custom location..."
                  className="flex-1 bg-paper border hairline px-4 py-2 rounded-lg text-sm focus:outline-none focus:border-[var(--accent)]"
                />
                <button
                  onClick={addCustomLocation}
                  disabled={!customLocation.trim()}
                  className="px-4 py-2 bg-white border hairline rounded-lg text-sm ink hover:bg-paper disabled:opacity-50 flex items-center gap-2 transition-colors"
                >
                  <Plus size={16} /> Add
                </button>
              </div>
            </Step>

            <Step n="05" title="How many units per location?" last>
              <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                <div className="flex items-center gap-4">
                  <button onClick={() => setQty(Math.max(1, qty - 1))} className="w-10 h-10 border hairline rounded-full grid place-items-center hover:bg-paper transition-colors">
                    <Minus size={14} />
                  </button>
                  <div className="font-serif text-5xl ink w-20 text-center">{qty}</div>
                  <button onClick={() => setQty(qty + 1)} className="w-10 h-10 border hairline rounded-full grid place-items-center hover:bg-paper transition-colors">
                    <Plus size={14} />
                  </button>
                </div>
                <div className="text-sm mute">units × {totalPicked.length} location{totalPicked.length === 1 ? '' : 's'}</div>
              </div>
            </Step>
          </div>

          {/* right: summary */}
          <div className="lg:col-span-2">
            <div className="sticky top-24 space-y-4">
              
              {/* PDF Wrapper - This div gets captured by html2pdf */}
              <div ref={summaryRef} className="bg-white border hairline rounded-xl p-8 shadow-sm">
                
                {/* PDF Header Logo (Only visible in PDF visually, or just looks nice normally) */}
                <div className="mb-6 pb-6 border-b hairline flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-[var(--ink)] grid place-items-center">
                    <div className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
                  </div>
                  <span className="font-serif text-lg ink">CampaignAds<span className="accent">.</span></span>
                  <span className="ml-auto text-xs uppercase tracking-wider mute">Campaign Brief</span>
                </div>

                <div className="font-serif text-4xl ink">
                  {totalPicked.length * qty || 0} <span className="mute text-xl font-sans font-medium">total units</span>
                </div>
                <div className="mt-1 mute text-sm flex items-center gap-2">
                  <span className="font-medium ink">{selectedMedia?.label}</span> in {displayCity}, {state}
                </div>

                <div className="mt-8 border-t hairline pt-6 space-y-3 text-sm">
                  <Row k="Media Format" v={selectedMedia?.label} />
                  <Row k="State" v={state} />
                  <Row k="City" v={displayCity} />
                  <Row k="Locations" v={totalPicked.length} />
                  <Row k="Units per loc" v={qty} />
                  <div className="pt-3 border-t hairline flex justify-between gap-4 font-medium">
                    <span className="ink">Estimated Reach</span>
                    <span className="accent">{`${(totalPicked.length * qty * 42).toLocaleString('en-IN')}+ daily`}</span>
                  </div>
                  <div className="pt-2 flex justify-between gap-4 font-medium">
                    <span className="ink">Est. Monthly Budget</span>
                    <span className="ink">₹{(estimate).toLocaleString('en-IN')}*</span>
                  </div>
                </div>

                {totalPicked.length > 0 && (
                  <div className="mt-6 flex flex-wrap gap-1.5">
                    {totalPicked.map(p => (
                      <span key={p} className="bg-accent-soft accent text-xs px-2.5 py-1 rounded-full">{p}</span>
                    ))}
                  </div>
                )}
                
                <p className="mt-8 text-[10px] mute leading-relaxed">
                  *This document serves as a preliminary estimate. Final rates and availability will be confirmed upon formal inquiry and site verification.
                </p>
              </div>

              {/* Action Buttons (outside of PDF) */}
              <div className="bg-white border hairline rounded-xl p-6 shadow-sm">
                <button
                  disabled={!totalPicked.length}
                  onClick={() => { setActionType('whatsapp'); setModalOpen(true); }}
                  className={`w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full text-sm transition-all
                              ${totalPicked.length ? 'btn-primary shadow-md hover:shadow-lg hover:-translate-y-0.5' : 'bg-[var(--line)] text-[var(--mute)] cursor-not-allowed'}`}>
                  Request a formal quote <ArrowRight size={16} />
                </button>
                <button
                  disabled={!totalPicked.length}
                  onClick={() => { setActionType('pdf'); setModalOpen(true); }}
                  className={`mt-3 w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-sm border hairline transition-colors
                              ${totalPicked.length ? 'ink hover:bg-paper' : 'text-[var(--mute)] cursor-not-allowed border-transparent'}`}>
                  <Download size={16} /> Download PDF brief
                </button>
              </div>

            </div>
          </div>
        </div>
      </div>

      <LeadCaptureModal 
        isOpen={modalOpen} 
        onClose={() => setModalOpen(false)} 
        onSubmit={handleModalSubmit}
        actionType={actionType}
      />
    </section>
  );
}
