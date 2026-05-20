import React from 'react';
import { X, Calendar as CalendarIcon } from 'lucide-react';

export default function CalendlyModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl h-[80vh] flex flex-col animate-in fade-in zoom-in duration-200">
        
        <div className="p-4 border-b hairline flex justify-between items-center bg-paper shrink-0 rounded-t-2xl">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-[var(--accent)]/10 text-[var(--accent)] flex items-center justify-center">
              <CalendarIcon size={16} />
            </div>
            <div>
              <h3 className="font-medium ink">Book a Strategy Call</h3>
              <p className="text-[11px] uppercase tracking-wider mute mt-0.5">Pick a 15-min slot</p>
            </div>
          </div>
          <button onClick={onClose} className="text-[var(--mute)] hover:text-[var(--ink)] transition-colors p-2">
            <X size={20} />
          </button>
        </div>

        <div className="flex-1 bg-paper/50 rounded-b-2xl overflow-hidden relative">
          {/* PLACEHOLDER CALENDLY IFRAME */}
          {/* Once you have your actual Calendly link, replace the src below. e.g. "https://calendly.com/your-name/15min" */}
          <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center border-2 border-dashed border-[var(--line)] m-8 rounded-xl bg-white">
            <CalendarIcon size={48} className="text-[var(--accent)]/50 mb-4" />
            <h4 className="font-serif text-2xl ink mb-2">Embed your Calendly here.</h4>
            <p className="text-sm mute max-w-sm mb-6">
              When you create your Calendly account, we will drop the link here so clients can book directly onto your calendar.
            </p>
            <button className="px-6 py-2.5 border hairline rounded-full text-sm font-medium ink hover:bg-paper transition-colors shadow-sm">
              Example button: book mock meeting
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
