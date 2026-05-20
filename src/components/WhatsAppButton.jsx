import React, { useState, useEffect } from 'react'
import { X } from 'lucide-react'

const WHATSAPP_URL =
  'https://wa.me/910000000000?text=Hi%2C%20I%27d%20like%20to%20plan%20an%20outdoor%20advertising%20campaign.%20Please%20share%20rates.'

function WhatsAppIcon({ className }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z" />
    </svg>
  )
}

export default function WhatsAppButton() {
  const [visible, setVisible] = useState(true)
  const [mounted, setMounted] = useState(false)
  const [hovered, setHovered] = useState(false)

  // Entrance animation — slight delay then scale in
  useEffect(() => {
    const timer = setTimeout(() => setMounted(true), 800)
    return () => clearTimeout(timer)
  }, [])

  if (!visible) return null

  return (
    <div
      className="fixed bottom-6 right-6 z-50 flex items-end gap-3"
      style={{
        transform: mounted ? 'scale(1)' : 'scale(0)',
        opacity: mounted ? 1 : 0,
        transition: 'transform .5s cubic-bezier(.34,1.56,.64,1), opacity .4s ease',
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Tooltip bubble */}
      <div
        className="font-sans pointer-events-none select-none whitespace-nowrap rounded-xl px-4 py-2.5 text-sm font-medium shadow-lg"
        style={{
          background: 'var(--ink)',
          color: '#fff',
          opacity: hovered ? 1 : 0,
          transform: hovered ? 'translateX(0)' : 'translateX(8px)',
          transition: 'opacity .25s ease, transform .25s ease',
        }}
      >
        Chat with us on WhatsApp
        {/* Tooltip arrow */}
        <span
          className="absolute top-1/2 -right-1.5 -translate-y-1/2"
          style={{
            width: 0,
            height: 0,
            borderTop: '6px solid transparent',
            borderBottom: '6px solid transparent',
            borderLeft: '6px solid var(--ink)',
          }}
        />
      </div>

      {/* Button cluster */}
      <div className="relative">
        {/* Close / dismiss button */}
        <button
          onClick={(e) => {
            e.stopPropagation()
            setVisible(false)
          }}
          className="absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full bg-neutral-800 text-white shadow-md transition-all duration-200 hover:bg-neutral-700"
          style={{
            opacity: hovered ? 1 : 0,
            transform: hovered ? 'scale(1)' : 'scale(0.5)',
            transition: 'opacity .2s ease, transform .2s ease',
            zIndex: 2,
          }}
          aria-label="Dismiss WhatsApp chat"
        >
          <X size={11} strokeWidth={2.5} />
        </button>

        {/* Pulse rings */}
        <span
          className="absolute inset-0 rounded-full"
          style={{
            background: '#25D366',
            animation: 'wa-ping 2.4s cubic-bezier(0, 0, 0.2, 1) infinite',
          }}
        />
        <span
          className="absolute inset-0 rounded-full"
          style={{
            background: '#25D366',
            animation: 'wa-ping 2.4s cubic-bezier(0, 0, 0.2, 1) infinite 0.8s',
          }}
        />

        {/* Main button */}
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="relative flex items-center justify-center rounded-full text-white shadow-xl transition-transform duration-200 hover:scale-105 active:scale-95 cursor-pointer
                     h-12 w-12 md:h-14 md:w-14"
          style={{
            background: '#25D366',
            boxShadow: '0 4px 20px rgba(37, 211, 102, .35)',
          }}
          aria-label="Chat with us on WhatsApp"
        >
          <WhatsAppIcon className="h-6 w-6 md:h-7 md:w-7" />
        </a>
      </div>

      {/* Keyframe injection */}
      <style>{`
        @keyframes wa-ping {
          0%   { transform: scale(1);   opacity: .35; }
          70%  { transform: scale(1.7); opacity: 0; }
          100% { transform: scale(1.7); opacity: 0; }
        }
      `}</style>
    </div>
  )
}
