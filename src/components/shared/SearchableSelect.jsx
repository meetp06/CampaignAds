import React, { useState, useRef, useEffect, useCallback, useMemo } from 'react';
import { Search, ChevronDown, Check } from 'lucide-react';

/**
 * SearchableSelect — a filterable dropdown select component.
 *
 * @param {Object[]}  options      – Array of { value, label, badge? }
 * @param {string}    value        – Currently selected value
 * @param {Function}  onChange     – Called with the new value on selection
 * @param {string}    [placeholder='Search…'] – Input placeholder text
 * @param {import('lucide-react').LucideIcon} [icon] – Optional leading icon (defaults to Search)
 * @param {string}    [className]  – Additional class names for the root wrapper
 * @param {string}    [id]         – Optional id forwarded to the input element
 * @param {boolean}   [disabled]   – Disables the component
 */
export default function SearchableSelect({
  options = [],
  value,
  onChange,
  placeholder = 'Search…',
  icon: LeadingIcon,
  className = '',
  id,
  disabled = false,
}) {
  // ── state ──────────────────────────────────────────────────────────
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [highlightIndex, setHighlightIndex] = useState(-1);

  // ── refs ───────────────────────────────────────────────────────────
  const rootRef = useRef(null);
  const inputRef = useRef(null);
  const listRef = useRef(null);
  const optionRefs = useRef([]);

  // ── derived ────────────────────────────────────────────────────────
  const selectedOption = useMemo(
    () => options.find((o) => o.value === value) ?? null,
    [options, value],
  );

  const filtered = useMemo(() => {
    if (!query) return options;
    const q = query.toLowerCase();
    return options.filter(
      (o) =>
        o.label.toLowerCase().includes(q) ||
        (o.badge && o.badge.toLowerCase().includes(q)),
    );
  }, [options, query]);

  // ── helpers ────────────────────────────────────────────────────────
  const open = useCallback(() => {
    if (disabled) return;
    setIsOpen(true);
    setQuery('');
    setHighlightIndex(-1);
  }, [disabled]);

  const close = useCallback(() => {
    setIsOpen(false);
    setQuery('');
    setHighlightIndex(-1);
  }, []);

  const select = useCallback(
    (optionValue) => {
      onChange?.(optionValue);
      close();
    },
    [onChange, close],
  );

  // ── click outside ──────────────────────────────────────────────────
  useEffect(() => {
    if (!isOpen) return;
    const handler = (e) => {
      if (rootRef.current && !rootRef.current.contains(e.target)) {
        close();
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [isOpen, close]);

  // ── auto-focus input on open ───────────────────────────────────────
  useEffect(() => {
    if (isOpen) {
      // small raf to let the DOM settle before focusing
      requestAnimationFrame(() => inputRef.current?.focus());
    }
  }, [isOpen]);

  // ── scroll highlighted option into view ────────────────────────────
  useEffect(() => {
    if (highlightIndex >= 0 && optionRefs.current[highlightIndex]) {
      optionRefs.current[highlightIndex].scrollIntoView({ block: 'nearest' });
    }
  }, [highlightIndex]);

  // ── keyboard navigation ────────────────────────────────────────────
  const handleKeyDown = useCallback(
    (e) => {
      if (!isOpen) {
        if (['ArrowDown', 'ArrowUp', 'Enter', ' '].includes(e.key)) {
          e.preventDefault();
          open();
        }
        return;
      }

      switch (e.key) {
        case 'ArrowDown':
          e.preventDefault();
          setHighlightIndex((i) => (i < filtered.length - 1 ? i + 1 : 0));
          break;
        case 'ArrowUp':
          e.preventDefault();
          setHighlightIndex((i) => (i > 0 ? i - 1 : filtered.length - 1));
          break;
        case 'Enter':
          e.preventDefault();
          if (highlightIndex >= 0 && filtered[highlightIndex]) {
            select(filtered[highlightIndex].value);
          }
          break;
        case 'Escape':
          e.preventDefault();
          close();
          break;
        case 'Tab':
          close();
          break;
        default:
          break;
      }
    },
    [isOpen, open, close, select, filtered, highlightIndex],
  );

  // Reset highlight when filtered list changes
  useEffect(() => {
    setHighlightIndex((prev) => (prev >= filtered.length ? -1 : prev));
  }, [filtered]);

  // ── display value in closed state ──────────────────────────────────
  const displayLabel = selectedOption?.label ?? '';

  const IconComponent = LeadingIcon || Search;

  // ── render ─────────────────────────────────────────────────────────
  return (
    <div
      ref={rootRef}
      className={`relative font-sans text-sm ${className}`}
      onKeyDown={handleKeyDown}
    >
      {/* ── trigger / input ─────────────────────────────────────────── */}
      {isOpen ? (
        <div
          className={[
            'flex items-center gap-2.5 w-full rounded-lg border bg-white px-3.5 py-2.5',
            'hairline',
            'ring-2 ring-[var(--accent)]/25 border-[var(--accent)]',
            'transition-shadow duration-200',
          ].join(' ')}
        >
          <IconComponent
            size={16}
            className="shrink-0"
            style={{ color: 'var(--mute)' }}
          />
          <input
            ref={inputRef}
            id={id}
            type="text"
            role="combobox"
            aria-expanded={isOpen}
            aria-controls="ss-listbox"
            aria-activedescendant={
              highlightIndex >= 0 ? `ss-opt-${highlightIndex}` : undefined
            }
            autoComplete="off"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setHighlightIndex(0);
            }}
            placeholder={placeholder}
            className="flex-1 min-w-0 bg-transparent outline-none placeholder:text-[var(--mute)]"
          />
          <ChevronDown
            size={16}
            className="shrink-0 transition-transform duration-200 rotate-180"
            style={{ color: 'var(--mute)' }}
          />
        </div>
      ) : (
        <button
          type="button"
          disabled={disabled}
          onClick={open}
          className={[
            'flex items-center gap-2.5 w-full rounded-lg border bg-white px-3.5 py-2.5 text-left',
            'hairline',
            'transition-all duration-200',
            'hover:border-[var(--mute)]/40 focus:ring-2 focus:ring-[var(--accent)]/25 focus:border-[var(--accent)]',
            'outline-none',
            disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer',
          ].join(' ')}
        >
          <IconComponent
            size={16}
            className="shrink-0"
            style={{ color: 'var(--mute)' }}
          />
          <span
            className={`flex-1 min-w-0 truncate ${
              displayLabel ? 'ink' : 'text-[var(--mute)]'
            }`}
          >
            {displayLabel || placeholder}
          </span>
          <ChevronDown
            size={16}
            className="shrink-0 transition-transform duration-200"
            style={{ color: 'var(--mute)' }}
          />
        </button>
      )}

      {/* ── dropdown ────────────────────────────────────────────────── */}
      <div
        className={[
          'absolute z-50 left-0 right-0 mt-1.5 rounded-lg border bg-white shadow-lg',
          'hairline overflow-hidden',
          'transition-all duration-200 origin-top',
          isOpen
            ? 'opacity-100 scale-y-100 translate-y-0'
            : 'opacity-0 scale-y-95 -translate-y-1 pointer-events-none',
        ].join(' ')}
      >
        <ul
          ref={listRef}
          id="ss-listbox"
          role="listbox"
          aria-label="Options"
          className={[
            'max-h-60 overflow-y-auto py-1',
            // custom scrollbar
            '[&::-webkit-scrollbar]:w-1.5',
            '[&::-webkit-scrollbar-track]:bg-transparent',
            '[&::-webkit-scrollbar-thumb]:rounded-full',
            '[&::-webkit-scrollbar-thumb]:bg-[var(--line)]',
          ].join(' ')}
        >
          {filtered.length === 0 ? (
            <li className="px-3.5 py-6 text-center mute select-none">
              No results found
            </li>
          ) : (
            filtered.map((opt, idx) => {
              const isSelected = opt.value === value;
              const isHighlighted = idx === highlightIndex;

              return (
                <li
                  key={opt.value}
                  id={`ss-opt-${idx}`}
                  ref={(el) => (optionRefs.current[idx] = el)}
                  role="option"
                  aria-selected={isSelected}
                  onMouseEnter={() => setHighlightIndex(idx)}
                  onMouseDown={(e) => {
                    // prevent blur from firing before select
                    e.preventDefault();
                    select(opt.value);
                  }}
                  className={[
                    'flex items-center justify-between gap-3 px-3.5 py-2.5 cursor-pointer select-none',
                    'transition-colors duration-100',
                    isHighlighted && !isSelected ? 'bg-paper' : '',
                    isSelected ? 'bg-accent-soft' : '',
                  ]
                    .filter(Boolean)
                    .join(' ')}
                >
                  <span className="flex items-center gap-2 min-w-0">
                    <span
                      className={`truncate ${isSelected ? 'accent font-medium' : 'ink'}`}
                    >
                      {opt.label}
                    </span>
                    {opt.badge && (
                      <span
                        className={[
                          'shrink-0 text-xs px-2 py-0.5 rounded-full whitespace-nowrap',
                          isSelected
                            ? 'bg-[var(--accent)]/10 accent'
                            : 'bg-paper mute',
                        ].join(' ')}
                      >
                        {opt.badge}
                      </span>
                    )}
                  </span>

                  {isSelected && (
                    <Check
                      size={15}
                      className="shrink-0"
                      style={{ color: 'var(--accent)' }}
                    />
                  )}
                </li>
              );
            })
          )}
        </ul>
      </div>
    </div>
  );
}
