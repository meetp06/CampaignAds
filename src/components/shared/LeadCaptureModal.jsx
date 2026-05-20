import React, { useState } from 'react';
import { X, ArrowRight } from 'lucide-react';

export default function LeadCaptureModal({ isOpen, onClose, onSubmit, actionType }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (name && email) {
      onSubmit({ name, email, actionType });
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div 
        className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden animate-in fade-in zoom-in duration-200"
      >
        <div className="p-6 border-b hairline flex justify-between items-center bg-paper">
          <div>
            <h3 className="font-serif text-2xl ink">Almost there.</h3>
            <p className="text-sm mute mt-1">
              {actionType === 'pdf' ? 'Where should we send the PDF link?' : 'Who is requesting this quote?'}
            </p>
          </div>
          <button onClick={onClose} className="text-[var(--mute)] hover:text-[var(--ink)] transition-colors">
            <X size={20} />
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-xs uppercase tracking-wider mute mb-1.5">Your Name</label>
            <input 
              required
              type="text" 
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Rahul Sharma"
              className="w-full bg-white border hairline px-4 py-3 rounded-lg text-sm focus:outline-none focus:border-[var(--accent)]"
            />
          </div>
          <div>
            <label className="block text-xs uppercase tracking-wider mute mb-1.5">Work Email</label>
            <input 
              required
              type="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@company.com"
              className="w-full bg-white border hairline px-4 py-3 rounded-lg text-sm focus:outline-none focus:border-[var(--accent)]"
            />
          </div>

          <button 
            type="submit"
            className="w-full mt-4 inline-flex items-center justify-center gap-2 btn-primary px-6 py-3.5 rounded-full text-sm shadow-md hover:shadow-lg transition-all"
          >
            {actionType === 'pdf' ? 'Download PDF' : 'Continue to WhatsApp'} <ArrowRight size={16} />
          </button>
          
          <p className="text-center text-[10px] mute mt-3">
            We respect your privacy. No spam, ever.
          </p>
        </form>
      </div>
    </div>
  );
}
