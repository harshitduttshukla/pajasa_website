'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { BedDouble, Building2, Check, ChevronDown, MapPin, Search } from 'lucide-react';
import { CITIES_DATA } from '@/data/mockData';

type Option = { value: string; label: string };

function Dropdown({
  label,
  placeholder,
  value,
  options,
  onChange,
  disabled,
}: {
  label: string;
  placeholder: string;
  value: string;
  options: Option[];
  onChange: (v: string) => void;
  disabled?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const close = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
        setQuery('');
      }
    };
    document.addEventListener('mousedown', close);
    return () => document.removeEventListener('mousedown', close);
  }, []);

  const selected = options.find((o) => o.value === value);
  const q = query.trim().toLowerCase();
  // Alphabet search: typing "M" shows only names starting with M (e.g. Mumbai).
  const matches = q ? options.filter((o) => o.label.toLowerCase().startsWith(q)) : options;
  const list = q ? matches : [{ value: '', label: placeholder }, ...options];

  const pick = (v: string) => {
    onChange(v);
    setOpen(false);
    setQuery('');
  };

  return (
    <div ref={ref} className="relative flex-1">
      <div
        className={`w-full flex items-center gap-3 px-4 py-2.5 sm:py-3 rounded-xl border border-[#E0E0E0] bg-white ${
          disabled ? 'cursor-not-allowed opacity-60' : 'cursor-text'
        }`}
      >
        <input
          type="text"
          role="combobox"
          aria-label={label}
          aria-expanded={open}
          aria-autocomplete="list"
          autoComplete="off"
          disabled={disabled}
          value={open ? query : selected ? selected.label : ''}
          placeholder={open && selected ? selected.label : placeholder}
          onFocus={() => setOpen(true)}
          onClick={() => setOpen(true)}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
          }}
          onKeyDown={(e) => {
            if (e.key === 'Escape') {
              setOpen(false);
              setQuery('');
            } else if (e.key === 'Enter' && open && q) {
              e.preventDefault();
              if (matches[0]) pick(matches[0].value);
            }
          }}
          className={`flex-1 min-w-0 bg-transparent outline-none text-sm font-medium truncate disabled:cursor-not-allowed ${
            selected && !open ? 'text-[#3F3F3F]' : 'text-[#3F3F3F] placeholder:text-[#666666]'
          }`}
        />
        <button
          type="button"
          tabIndex={-1}
          aria-label={`Toggle ${label}`}
          disabled={disabled}
          onClick={() => setOpen((o) => !o)}
          className="shrink-0 cursor-pointer disabled:cursor-not-allowed"
        >
          <ChevronDown className={`w-4 h-4 text-[#666666] transition-transform ${open ? 'rotate-180' : ''}`} />
        </button>
      </div>

      {open && (
        <ul
          role="listbox"
          className="absolute left-0 right-0 top-full mt-2 z-50 max-h-72 overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden rounded-2xl bg-white border border-[#E8E8E8] shadow-xl py-2"
        >
          {list.length === 0 && (
            <li className="px-4 py-2.5 text-sm text-[#666666]">No matches</li>
          )}
          {list.map((o) => {
            const active = o.value === value;
            return (
              <li key={o.value || '__all'}>
                <button
                  type="button"
                  role="option"
                  aria-selected={active}
                  onClick={() => pick(o.value)}
                  className={`w-full flex items-center justify-between px-4 py-2.5 text-sm text-left transition-colors cursor-pointer ${
                    active
                      ? 'bg-orange-50 text-[#F59A16] font-bold'
                      : 'text-[#3F3F3F] font-medium hover:bg-orange-50 hover:text-[#F59A16]'
                  }`}
                >
                  {o.label}
                  {active && <Check className="w-4 h-4" />}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

const APT_TYPES = ['1 RK', '1 BHK', '2 BHK', '3 BHK', 'Studio'];

function FieldLabel({ icon: Icon, children }: { icon: React.ElementType; children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-2 mb-1.5 sm:mb-2 text-xs sm:text-sm font-bold text-[#3F3F3F]">
      <Icon className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" strokeWidth={1.75} />
      {children}
    </div>
  );
}

/**
 * Hero search: City, Area, Apartment Type, Search.
 * On a city page pass `city` (pre-selected) plus that page's real `areas`, and
 * `onSearch` to filter in place; picking another city still navigates there.
 */
export function SearchCard({
  city = '',
  areas,
  onSearch,
}: {
  city?: string;
  areas?: string[];
  onSearch?: (area: string, type: string) => void;
}) {
  const router = useRouter();
  const [citySlug, setCitySlug] = useState(city);
  const [location, setLocation] = useState('');
  const [aptType, setAptType] = useState('');

  const selectedCity = CITIES_DATA.find((c) => c.slug === citySlug);
  const localities = citySlug === city && areas ? areas : selectedCity?.popularLocalities ?? [];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!citySlug) return router.push('/properties');
    if (onSearch && citySlug === city) return onSearch(location, aptType);
    const q = new URLSearchParams();
    if (location) q.set('area', location);
    if (aptType) q.set('type', aptType);
    const qs = q.toString() ? `?${q}` : '';
    router.push(`/in/${citySlug}/${qs}`);
  };

  return (
    <form
      onSubmit={handleSearch}
      className="w-full bg-white rounded-3xl p-4 sm:p-6 shadow-2xl text-[#3F3F3F] space-y-3 sm:space-y-5"
    >
      <div>
        <FieldLabel icon={MapPin}>City</FieldLabel>
        <Dropdown
          label="Select City"
          placeholder="Select City"
          value={citySlug}
          options={CITIES_DATA.map((c) => ({ value: c.slug, label: c.name }))}
          onChange={(v) => {
            setCitySlug(v);
            setLocation('');
          }}
        />
      </div>

      <div>
        <FieldLabel icon={Building2}>Area</FieldLabel>
        <Dropdown
          label="Select Area"
          placeholder={citySlug ? 'All Areas' : 'Select Area'}
          value={location}
          options={localities.map((l) => ({ value: l, label: l }))}
          onChange={setLocation}
          disabled={!citySlug}
        />
      </div>

      <div>
        <FieldLabel icon={BedDouble}>Apartment Type</FieldLabel>
        <div className="flex flex-wrap gap-1.5 sm:gap-2">
          {APT_TYPES.map((t) => {
            const active = aptType === t;
            return (
              <button
                key={t}
                type="button"
                aria-pressed={active}
                onClick={() => setAptType(active ? '' : t)}
                className={`px-3 py-1.5 rounded-full border text-xs font-medium transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#F59A16] border-[#F59A16] text-[#1f1f1f] font-bold'
                    : 'border-[#E0E0E0] text-[#3F3F3F] hover:border-[#F59A16]'
                }`}
              >
                {t}
              </button>
            );
          })}
        </div>
      </div>

      <button
        type="submit"
        className="w-full px-6 py-3 sm:py-3.5 rounded-full bg-[#F59A16] hover:bg-[#e08a0b] text-[#1f1f1f] font-bold text-sm shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
      >
        <Search className="w-4 h-4" />
        <span>Search</span>
      </button>
    </form>
  );
}
