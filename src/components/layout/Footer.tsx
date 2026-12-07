'use client';

// Footer in the approved "PAJASA Corporate Footer Redesign" layout:
// 1. Directory with tabs (Indian Cities / Services / Global Hubs), a filter box and
//    expandable area lists. Every link stays in the HTML so search engines can crawl it.
// 2. Brand + socials | Company links | Contact PAJASA (locations, direct desk, CTA, trust badge)
// 3. Legal bar
// Links point at this site's real URLs (from LOCATIONS_DATA), not the design's placeholders.

import React, { useRef, useState } from 'react';
import Link from 'next/link';
import { LOCATIONS_DATA } from '@/config/locationsData';

type Item = { label: string; href: string };
type Group = { id: string; label: string; href: string; children: Item[] };
type TabKey = 'cities' | 'services' | 'global';

// ---------- Directory data ----------
const india = LOCATIONS_DATA.find((c) => c.code === 'in');

// Area pages that exist on the site for cities listed under "Other Indian Cities"
const EXTRA_AREAS: Record<string, [string, string][]> = {
  'New Delhi': [
    ['Connaught Place', 'connaught-place'], ['Saket', 'saket'], ['Nehru Place', 'nehru-place'],
    ['Greater Kailash', 'greater-kailash'], ['Hauz Khas', 'hauz-khas'], ['Vasant Kunj', 'vasant-kunj'],
    ['Defence Colony', 'defence-colony'], ['Lajpat Nagar', 'lajpat-nagar'], ['South Extension', 'south-extension'],
    ['Dwarka', 'dwarka'], ['Chanakyapuri', 'chanakyapuri'], ['AIIMS', 'aiims'],
  ],
  Gurugram: [
    ['Cyber City', 'cyber-city'], ['DLF Phase 1', 'dlf-phase-1'], ['DLF Phase 2', 'dlf-phase-2'],
    ['Sohna Road', 'sohna-road'], ['MG Road', 'mg-road'], ['Udyog Vihar', 'udyog-vihar'],
    ['Sushant Lok', 'sushant-lok'], ['South City 1', 'south-city-1'], ['Medanta Hospital', 'medanta-hospital'],
  ],
  Noida: [['Sector 26', 'sector-26'], ['Sector 105', 'sector-105'], ['Sector 135', 'sector-135']],
  Goa: [
    ['Calangute Beach', 'calangute-beach'], ['Candolim Beach', 'candolim-beach'], ['Baga Beach', 'baga-beach'],
    ['Anjuna Beach', 'anjuna-beach'], ['Vagator Beach', 'vagator-beach'], ['Colva Beach', 'colva-beach'],
    ['Palolem Beach', 'palolem-beach'], ['Miramar Beach', 'miramar-beach'], ['South Goa', 'south-goa'],
  ],
};

const CITY_GROUPS: Group[] = (india?.cities ?? []).flatMap((city) => {
  if (city.name === 'Other Indian Cities') {
    return (city.locations ?? []).map((l) => ({
      id: `c-${l.slug}`,
      label: `Service Apartments in ${l.name}`,
      href: l.slug,
      children: (EXTRA_AREAS[l.name] ?? []).map(([name, slug]) => ({
        label: `Service Apartments in ${name}, ${l.name}`,
        href: `${l.slug}${slug}/`,
      })),
    }));
  }
  return [
    {
      id: `c-${city.slug}`,
      label: `Service Apartments in ${city.name}`,
      href: city.slug,
      children: (city.locations ?? [])
        .filter((l) => l.slug !== city.slug)
        .map((l) => ({ label: `Service Apartments in ${l.name}, ${city.name}`, href: l.slug })),
    },
  ];
});

// Goa has area pages, so list it right after the main cities (in Coimbatore's old spot).
{
  const goa = CITY_GROUPS.findIndex((g) => g.label.endsWith(' Goa'));
  const coimbatore = CITY_GROUPS.findIndex((g) => g.label.endsWith(' Coimbatore'));
  if (goa > coimbatore && coimbatore >= 0) CITY_GROUPS.splice(coimbatore, 0, ...CITY_GROUPS.splice(goa, 1));
}

const HUBS = ['Mumbai', 'Pune', 'New Delhi', 'Hyderabad', 'Chennai', 'Goa', 'Bengaluru'];
const hubHref = (name: string) => `/in/${name.toLowerCase().replace(/\s+/g, '-')}/`;

const SERVICE_GROUPS: Group[] = [
  {
    id: 's-service-apartments',
    label: 'Service Apartments',
    href: '/properties',
    children: HUBS.map((h) => ({ label: `Service Apartments in ${h}`, href: hubHref(h) })),
  },
  {
    id: 's-corporate-housing',
    label: 'Corporate Housing',
    href: '/corporate',
    children: HUBS.map((h) => ({ label: `Corporate Housing in ${h}`, href: hubHref(h) })),
  },
  {
    id: 's-property-management',
    label: 'Property Management',
    href: '/services',
    children: HUBS.map((h) => ({ label: `Property Management in ${h}`, href: hubHref(h) })),
  },
  {
    id: 's-guest-house',
    label: 'Guest House Management',
    href: '/services',
    children: HUBS.map((h) => ({ label: `Guest House Management in ${h}`, href: hubHref(h) })),
  },
  {
    id: 's-japanese-stays',
    label: 'Japanese Stays',
    href: '/services',
    children: HUBS.map((h) => ({ label: `Japanese Stays in ${h}`, href: hubHref(h) })),
  },
];

// Dubai (ae) has no properties yet, so it is left out
const GLOBAL_GROUPS: Group[] = LOCATIONS_DATA.filter((c) => c.code !== 'in' && c.code !== 'ae').flatMap((country) =>
  country.cities.map((city) => ({
    id: `g-${city.slug}`,
    label: city.name === country.country ? city.name : `${city.name}, ${country.country}`,
    href: city.slug,
    children: (city.locations ?? [])
      .filter((l) => l.slug !== city.slug)
      .map((l) => ({ label: `Service Apartments in ${l.name}, ${city.name}`, href: l.slug })),
  })),
);

// US cities with listings, besides New York (which has its own entry above)
const US_CITIES: [string, string][] = [
  ['Atlanta', 'atlanta'], ['Austin', 'austin'], ['Boston', 'boston'], ['Chicago', 'chicago'],
  ['Dallas', 'dallas'], ['Detroit', 'detroit'], ['Houston', 'houston'], ['Los Angeles', 'los-angeles'],
  ['Miami', 'miami'], ['Philadelphia', 'philadelphia'], ['Phoenix', 'phoenix'],
  ['San Francisco', 'san-francisco'], ['Seattle', 'seattle'], ['Washington D.C.', 'washington-d-c'],
];
GLOBAL_GROUPS.push({
  id: 'g-usa',
  label: 'USA',
  href: '/us/',
  children: US_CITIES.map(([name, slug]) => ({ label: `Service Apartments in ${name}, USA`, href: `/us/${slug}/` })),
});

const TABS: { key: TabKey; label: string; heading: string; suffix: string; groups: Group[]; cols: string }[] = [
  {
    key: 'cities',
    label: 'Indian Cities',
    heading: `Service Apartments in ${CITY_GROUPS.length} Indian Cities`,
    suffix: 'Cities',
    groups: CITY_GROUPS,
    cols: 'lg:grid-cols-4',
  },
  {
    key: 'services',
    label: 'Services',
    heading: 'Explore Other Services at PAJASA',
    suffix: 'Services',
    groups: SERVICE_GROUPS,
    cols: 'lg:grid-cols-5',
  },
  {
    key: 'global',
    label: 'Global Hubs',
    heading: 'Our Presence Globally',
    suffix: 'Destinations',
    groups: GLOBAL_GROUPS,
    cols: 'lg:grid-cols-4',
  },
];

const COMPANY: Item[] = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about-us' },
  { label: 'Services', href: '/services' },
  { label: 'Blogs', href: '/blog' },
  { label: 'Contact Us', href: '/contact' },
  { label: 'All Properties', href: '/properties' },
  { label: 'Enterprise Booking Desk', href: '/corporate' },
  { label: 'Team PAJASA', href: '/about-us' }, // no team page yet
];

const SOCIALS = [
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/company/pajasa-service-apartments/',
    d: 'M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19M18.5 18.5V13.2A3.26 3.26 0 0 0 15.24 9.94C14.39 9.94 13.4 10.46 12.92 11.24V10.13H10.13V18.5H12.92V13.57C12.92 12.8 13.54 12.17 14.31 12.17A1.4 1.4 0 0 1 15.71 13.57V18.5H18.5M6.88 8.56A1.68 1.68 0 0 0 8.56 6.88C8.56 5.95 7.81 5.19 6.88 5.19A1.69 1.69 0 0 0 5.19 6.88C5.19 7.81 5.95 8.56 6.88 8.56M8.27 18.5V10.13H5.5V18.5H8.27Z',
  },
  {
    name: 'Facebook',
    href: 'https://www.facebook.com/pajasaapartments/',
    d: 'M14 13.5H16.5L17.5 9.5H14V7.5C14 6.47 14 5.5 16 5.5H17.5V2.14C17.174 2.097 15.943 2 14.643 2C11.928 2 10 3.657 10 6.7V9.5H7V13.5H10V22H14V13.5Z',
  },
  {
    name: 'Instagram',
    href: 'https://www.instagram.com/pajasa_apartments/',
    d: 'M7.8 2H16.2C19.4 2 22 4.6 22 7.8V16.2A5.8 5.8 0 0 1 16.2 22H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2M7.6 4A3.6 3.6 0 0 0 4 7.6V16.4C4 18.39 5.61 20 7.6 20H16.4A3.6 3.6 0 0 0 20 16.4V7.6C20 5.61 18.39 4 16.4 4H7.6M17.25 5.5A1.25 1.25 0 0 1 18.5 6.75A1.25 1.25 0 0 1 17.25 8A1.25 1.25 0 0 1 16 6.75A1.25 1.25 0 0 1 17.25 5.5M12 7A5 5 0 0 1 17 12A5 5 0 0 1 12 17A5 5 0 0 1 7 12A5 5 0 0 1 12 7M12 9A3 3 0 0 0 9 12A3 3 0 0 0 12 15A3 3 0 0 0 15 12A3 3 0 0 0 12 9Z',
  },
  {
    name: 'X',
    href: 'https://twitter.com/pajasaapartment',
    d: 'M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z',
  },
  {
    name: 'YouTube',
    href: 'https://www.youtube.com/@pajasaapartments',
    d: 'M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z',
  },
];

const PHONE = '+91 77387 77602';
const EMAIL = 'info@pajasaapartments.com';

const linkCls = 'hover:text-[#F59A16] focus-visible:text-[#F59A16] transition-colors';

// ---------- Component ----------
export function Footer() {
  const [tab, setTab] = useState<TabKey>('cities');
  const [open, setOpen] = useState<string | null>(null);
  const [toast, setToast] = useState('');
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  
  const selectTab = (i: number, focus = false) => {
    setTab(TABS[i].key);
    setOpen(null);
    if (focus) tabRefs.current[i]?.focus();
  };

  const copy = async (text: string, msg: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setToast(msg);
    } catch {
      setToast('Unable to copy');
    }
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setToast(''), 2400);
  };

  return (
    <footer id="pajasa-footer" className="bg-[#161616] border-t border-[#27272A] text-[#D4D4D8] text-sm">
      {/* ============ 1. Directory ============ */}
      <div className="pt-10 pb-12 border-b border-[#27272A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 border-b border-[#27272A]">
            <div
              role="tablist"
              aria-label="PAJASA directory: cities, services and global hubs"
              className="flex gap-7 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {TABS.map((t, i) => {
                const on = t.key === tab;
                return (
                  <button
                    key={t.key}
                    ref={(el) => {
                      tabRefs.current[i] = el;
                    }}
                    type="button"
                    role="tab"
                    id={`tab-${t.key}`}
                    aria-controls={`panel-${t.key}`}
                    aria-selected={on}
                    tabIndex={on ? 0 : -1}
                    onClick={() => selectTab(i)}
                    onKeyDown={(e) => {
                      const n =
                        e.key === 'ArrowRight' ? (i + 1) % TABS.length
                        : e.key === 'ArrowLeft' ? (i + TABS.length - 1) % TABS.length
                        : e.key === 'Home' ? 0
                        : e.key === 'End' ? TABS.length - 1
                        : null;
                      if (n !== null) {
                        e.preventDefault();
                        selectTab(n, true);
                      }
                    }}
                    className={`min-h-[44px] pt-3 pb-3.5 border-b-2 text-[13px] font-bold uppercase tracking-[0.06em] whitespace-nowrap cursor-pointer transition-colors ${
                      on ? 'text-[#F59A16] border-[#F59A16]' : 'text-[#A1A1AA] border-transparent hover:text-white'
                    }`}
                  >
                    {t.label}
                  </button>
                );
              })}
            </div>

          </div>

          {/* All three panels are in the HTML (crawlable); only the active one is shown */}
          {TABS.map((t) => {
            const isActive = t.key === tab;
            const rows = t.groups;
            return (
              <div
                key={t.key}
                id={`panel-${t.key}`}
                role="tabpanel"
                aria-labelledby={`tab-${t.key}`}
                aria-label={t.heading}
                hidden={!isActive}
              >
                {t.key !== 'cities' && (
                  <div className="flex justify-between items-baseline gap-2 mt-7 mb-4">
                    <h2 className="font-display text-base font-bold text-white">{t.heading}</h2>
                    <span className="text-xs text-[#A1A1AA]">{rows.length} {t.suffix}</span>
                  </div>
                )}

                {
                  <ul className={`grid grid-cols-1 sm:grid-cols-2 ${t.cols} gap-x-8 gap-y-0.5 items-start`}>
                    {rows.map((g) => {
                      const expanded = isActive && open === g.id;
                      return (
                        <li key={g.id} className="py-0.5">
                          <div className="flex items-center justify-between gap-1">
                            <Link href={g.href} className={`block flex-1 py-1.5 pointer-coarse:py-3 text-[13px] text-[#A1A1AA] ${linkCls}`}>
                              {g.label}
                            </Link>
                            {g.children.length > 0 && (
                              <button
                                type="button"
                                aria-expanded={expanded}
                                aria-controls={`areas-${g.id}`}
                                aria-label={`Show areas for ${g.label}`}
                                onClick={() => setOpen(expanded ? null : g.id)}
                                className={`shrink-0 w-8 h-8 cursor-pointer transition-transform motion-reduce:transition-none ${
                                  expanded ? 'rotate-180 text-[#F59A16]' : 'text-[#A1A1AA]'
                                }`}
                              >
                                ▾
                              </button>
                            )}
                          </div>
                          {g.children.length > 0 && (
                            <ul id={`areas-${g.id}`} hidden={!expanded} className="mt-0.5 mb-1.5 pl-3 border-l border-[#27272A]">
                              {g.children.map((c) => (
                                <li key={c.href + c.label}>
                                  <Link href={c.href} className={`block py-1 pointer-coarse:py-2.5 text-[12.5px] text-[#A1A1AA] ${linkCls}`}>
                                    {c.label}
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                }
              </div>
            );
          })}
        </div>
      </div>

      {/* ============ 2. Corporate identity + direct desk ============ */}
      <div className="bg-[#121212] py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[3.8fr_2.1fr_6.1fr] gap-x-9 lg:gap-x-11 gap-y-10 items-start">
            {/* Column 1: Brand + socials */}
            <div>
              <Link href="/" aria-label="PAJASA Stay Solutions home" className="inline-block">
                <img
                  loading="lazy"
                  decoding="async"
                  src="https://dcdza1qr0mu11.cloudfront.net/uploads/wp/2024/11/pajasa_apartments.webp.webp"
                  alt="PAJASA Service Apartments"
                  className="h-9 w-auto object-contain brightness-110"
                />
              </Link>
              <p className="mt-5 text-[13px] leading-relaxed text-[#9CA3AF] max-w-[42ch]">
                PAJASA Stay Solutions is a corporate accommodation aggregator providing fully furnished serviced
                apartments with dedicated caretakers across major business hubs in India, London, Singapore and
                New York.
              </p>
              <p className="mt-5 font-display text-[11.5px] font-extrabold uppercase tracking-[0.07em] text-[#F59A16]">
                PAJASA | Your Extended Stay Partner
              </p>
              <span id="follow" className="block mt-6 font-display text-[11px] font-bold uppercase tracking-[0.12em] text-[#9CA3AF]">
                Follow us
              </span>
              <ul aria-labelledby="follow" className="flex gap-2 mt-3">
                {SOCIALS.map((s) => (
                  <li key={s.name}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="me noopener noreferrer"
                      aria-label={`PAJASA on ${s.name} (opens in new tab)`}
                      className="w-[38px] h-[38px] rounded-full bg-[#1C1C1E] border border-[#27272A] text-[#A1A1AA] flex items-center justify-center hover:text-[#F59A16] hover:border-[#F59A16] transition-colors"
                    >
                      <svg viewBox="0 0 24 24" aria-hidden="true" className="w-[15px] h-[15px] fill-current">
                        <path d={s.d} />
                      </svg>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 2: Company */}
            <nav aria-labelledby="h-company">
              <h2 id="h-company" className="font-display text-xs font-bold uppercase tracking-[0.09em] text-white mb-4">
                Company
              </h2>
              <ul>
                {COMPANY.map((l) => (
                  <li key={l.label}>
                    <Link href={l.href} className={`block py-1 pointer-coarse:py-2 text-[13px] text-[#A1A1AA] ${linkCls}`}>
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Column 3: Contact PAJASA */}
            <div className="md:col-span-2 lg:col-span-1" aria-labelledby="h-contact">
              <h2
                id="h-contact"
                className="font-display text-xs font-bold uppercase tracking-[0.09em] text-white pb-3 mb-4 border-b border-[#27272A]"
              >
                Contact PAJASA
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-[1.15fr_0.95fr] gap-x-8 gap-y-6 items-start">
                {/* Corporate locations */}
                <div>
                  <h3 className="font-display text-[11px] font-semibold uppercase tracking-[0.07em] text-[#9CA3AF] mb-3.5">
                    Corporate Locations
                  </h3>
                  <address className="not-italic text-[12.5px] leading-relaxed text-[#9CA3AF] space-y-3.5">
                    <p>
                      <strong className="text-[13px] font-semibold text-[#E4E4E7]">Mumbai HQ:</strong> PAJASA Stay
                      Solutions Pvt. Ltd., HD 183, C20, WeWork Enam Sambhav, G Block Road,
                      Bandra Kurla Complex, Bandra East, Mumbai, Maharashtra, 400051<br />
                      GSTIN: 27AAHCP7561R1ZH
                    </p>
                    <p>
                      <strong className="text-[13px] font-semibold text-[#E4E4E7]">Hyderabad Hub:</strong> 3rd Floor,
                      1-60/8, Co-Working Spaces, KNR Square Building, Gachibowli,
                      Serilingampally, Hyderabad, Telangana, 500023<br />
                      GSTIN: 36AAHCP7561R1ZI
                    </p>
                    <p>
                      <strong className="text-[13px] font-semibold text-[#E4E4E7]">Gurugram Office:</strong> 5th Floor,
                      DLF Two Horizon Centre, WeWork Two Horizon Centre, Golf Course Road,
                      Sector 43, Gurugram, Haryana, 122002<br />
                      GSTIN: 06AAHCP7561R1ZL
                    </p>
                  </address>
                </div>

                {/* Direct desk */}
                <div>
                  <h3 className="font-display text-[11px] font-semibold uppercase tracking-[0.07em] text-[#9CA3AF] mb-3.5">
                    Direct Desk Contact
                  </h3>
                  <div className="flex items-center justify-between gap-2.5 mb-2.5">
                    <a
                      href="tel:+917738777602"
                      className={`inline-flex items-center gap-2 min-h-7 font-display text-sm font-semibold tabular-nums text-white whitespace-nowrap ${linkCls}`}
                    >
                      <svg className="w-[15px] h-[15px] shrink-0 text-[#F59A16]" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                      <span>{PHONE}</span>
                    </a>
                    <CopyButton onClick={() => copy(PHONE, 'Phone number copied')} label="Copy phone number" />
                  </div>
                  <div className="flex items-center justify-between gap-2.5 mb-2.5">
                    <a href={`mailto:${EMAIL}`} className={`inline-flex items-center gap-2 min-h-7 min-w-0 text-[13px] text-[#D4D4D8] ${linkCls}`}>
                      <svg className="w-[15px] h-[15px] shrink-0 text-[#F59A16]" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                      <span className="truncate">{EMAIL}</span>
                    </a>
                    <CopyButton onClick={() => copy(EMAIL, 'Email address copied')} label="Copy email address" />
                  </div>
                  <Link
                    href="/contact"
                    className="mt-3 flex items-center justify-center w-full py-2.5 px-4 rounded-lg bg-[#F59A16] hover:bg-[#e08a0b] text-[#121212] font-display text-[13px] font-semibold transition-colors"
                  >
                    Request Corporate Tariff
                  </Link>
                  <div className="mt-3.5 px-3.5 py-3 rounded-lg bg-[#1C1C1E] border border-[#27272A] flex items-center gap-2.5 text-xs font-medium leading-snug text-[#D4D4D8]">
                    <svg className="w-[18px] h-[18px] shrink-0 text-[#F59A16]" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                    <span>24×7 Corporate Concierge Desk &amp; GST-compliant billing</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ============ 3. Legal bar ============ */}
      <div className="bg-[#121212] border-t border-[#27272A] py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:justify-between items-center gap-3 text-[12.5px] text-[#A1A1AA]">
          <p>© {new Date().getFullYear()} PAJASA Stay Solutions Pvt. Ltd. All rights reserved.</p>
          <nav aria-label="Legal">
            <ul className="flex flex-wrap justify-center gap-x-5 gap-y-1">
              <li>
                <Link href="/privacy" className={`block py-1.5 ${linkCls}`}>
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/contact" className={`block py-1.5 ${linkCls}`}>
                  Terms &amp; Conditions
                </Link>
              </li>
              <li>
                <Link href="/contact" className={`block py-1.5 ${linkCls}`}>
                  Contact Us
                </Link>
              </li>
            </ul>
          </nav>
        </div>
      </div>

      <div
        role="status"
        aria-live="polite"
        className={`fixed right-5 bottom-5 z-50 px-4 py-2.5 rounded-xl bg-[#1C1C1E] border border-[#F59A16] text-white text-[13px] pointer-events-none transition-opacity motion-reduce:transition-none ${
          toast ? 'opacity-100' : 'opacity-0'
        }`}
      >
        {toast}
      </div>
    </footer>
  );
}

function CopyButton({ onClick, label }: { onClick: () => void; label: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className="shrink-0 h-[26px] px-2 rounded-md bg-[#1C1C1E] border border-[#27272A] text-[#9CA3AF] text-[11px] font-medium hover:text-[#F59A16] hover:border-[#F59A16] cursor-pointer transition-colors"
    >
      Copy
    </button>
  );
}
