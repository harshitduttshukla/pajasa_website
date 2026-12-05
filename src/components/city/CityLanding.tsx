'use client';

import { memo, useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { useRouter, useSearchParams } from 'next/navigation';
import { SearchCard } from '@/components/home/SearchCard';
import { PER_PAGE } from '@/components/property/CityContent';
import { cityPagerHtml } from '@/components/city/cityPager';
import { areaPath } from '@/lib/areaLinks';

type W = Window & Record<string, unknown>;

// Renders an approved city landing design and wires up its inline handlers
// (filters, FAQ accordion, enquiry modal) exactly as the original page did.
const norm = (s: string) => s.toLowerCase().replace(/\(.*?\)/g, '').replace(/[^a-z0-9]/g, '');

// Kept in its own memoised component so CityLanding's state updates never re-apply the HTML
// (re-applying it would replace #heroSearchMount and orphan the search card portal).
const LandingHtml = memo(function LandingHtml({ html }: { html: string }) {
  return (
    <div
      className="city-landing pt-20 bg-slate-50 text-slate-800 antialiased"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
});

export function CityLanding({ html }: { html: string }) {
  const router = useRouter();
  const queryString = useSearchParams().toString();
  const [hero, setHero] = useState<{ el: HTMLElement; city: string; areas: string[] } | null>(null);

  // Hero search card: city pre-selected, areas from this page's listings.
  // The landing HTML can be swapped for a fresh copy after hydration, which would leave
  // the card attached to a detached node, so re-attach whenever the mount point changes.
  useEffect(() => {
    let current: HTMLElement | null = null;
    const attach = () => {
      const el = document.getElementById('heroSearchMount');
      if (!el || el === current) return;
      current = el;
      const sel = document.getElementById('areaFilter') as HTMLSelectElement | null;
      const areas = sel ? Array.from(sel.options).map((o) => o.value).filter((v) => v !== 'ALL') : [];
      setHero({ el, city: el.dataset.city || '', areas });
    };
    attach();
    const obs = new MutationObserver(attach);
    obs.observe(document.body, { childList: true, subtree: true });
    return () => obs.disconnect();
  }, [html]);

  useEffect(() => {
    const $ = (id: string) => document.getElementById(id);
    const areaFilter = $('areaFilter') as HTMLSelectElement | null;
    const typeBoxes = Array.from(document.querySelectorAll<HTMLInputElement>('.apt-type-checkbox'));
    const resetBtn = $('resetFiltersBtn');
    const grid = $('propertyGrid');
    const badge = $('propertyCountBadge');
    const empty = $('emptyState');
    const cards = Array.from(document.querySelectorAll<HTMLElement>('.property-card'));
    const modal = $('enquireModal');
    const modalTitle = $('modalTitle');
    const summary = $('modalPropertySummary');
    const form = $('enquiryForm');
    const success = $('enquirySuccess');
    if (!areaFilter || !grid || !badge || !empty || !modal) return;

    const pager = $('cityPagination');
    const basePath = pager?.dataset.base || '/';
    const routePage = Number(pager?.dataset.page) || 1;
    let filtered = false;

    // Show one page of the matching cards and redraw the page links
    const applyFilters = (page?: number) => {
      const area = areaFilter.value;
      const types = typeBoxes.filter((c) => c.checked).map((c) => c.value);
      filtered = area !== 'ALL' || types.length > 0;
      const matches = cards.filter(
        (card) =>
          (area === 'ALL' || card.dataset.area === area) &&
          (types.length === 0 || types.includes(card.dataset.type || '')),
      );
      const n = matches.length;
      const totalPages = Math.max(1, Math.ceil(n / PER_PAGE));
      const current = Math.min(page ?? (filtered ? 1 : routePage), totalPages);
      const shown = new Set(matches.slice((current - 1) * PER_PAGE, current * PER_PAGE));
      cards.forEach((card) => card.classList.toggle('hidden', !shown.has(card)));
      badge.textContent = `Showing ${n} ${n === 1 ? 'Property' : 'Properties'}`;
      grid.classList.toggle('hidden', n === 0);
      empty.classList.toggle('hidden', n !== 0);
      if (pager) pager.innerHTML = cityPagerHtml(basePath, current, totalPages);
    };
    // Unfiltered: links load the real /page/N/ URL. Filtered: switch pages in place.
    const onPagerClick = (e: MouseEvent) => {
      const link = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[data-page]');
      if (!link || !filtered) return;
      e.preventDefault();
      applyFilters(Number(link.dataset.page));
      grid.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };
    const resetAllFilters = () => {
      areaFilter.value = 'ALL';
      typeBoxes.forEach((c) => (c.checked = false));
      applyFilters();
    };
    const closeEnquireModal = () => {
      modal.classList.add('hidden');
      modal.classList.remove('flex');
    };
    const onBackdrop = (e: MouseEvent) => {
      if (e.target === modal) closeEnquireModal();
    };

    const w = window as unknown as W;
    const globals: Record<string, unknown> = {
      quickFilterArea: (a: string, scroll = false) => {
        areaFilter.value = a;
        applyFilters();
        if (scroll) document.getElementById('properties-section')?.scrollIntoView({ behavior: 'smooth' });
      },
      resetAllFilters,
      // Hero search: area + apartment type, then jump to the listings
      heroSearch: (area: string, type: string, scroll = true) => {
        const opt = Array.from(areaFilter.options).find((o) => o.value !== 'ALL' && norm(o.value) === norm(area));
        areaFilter.value = opt ? opt.value : 'ALL';
        typeBoxes.forEach((c) => (c.checked = !!type && c.value === type));
        applyFilters();
        if (scroll) document.getElementById('properties-section')?.scrollIntoView({ behavior: 'smooth' });
      },
      toggleFaq: (i: number) => {
        const body = $(`faqBody-${i}`);
        const icon = $(`faqIcon-${i}`);
        if (!body || !icon) return;
        const opening = body.classList.contains('hidden');
        body.classList.toggle('hidden', !opening);
        ['rotate-180', 'bg-amber-100', 'text-[#e08a0b]'].forEach((c) => icon.classList.toggle(c, opening));
      },
      openEnquireModal: (title: string, details = '') => {
        if (modalTitle) modalTitle.textContent = title;
        if (summary) {
          summary.textContent = details ? `Selected Residence: ${title} (${details})` : '';
          summary.classList.toggle('hidden', !details);
        }
        form?.classList.remove('hidden');
        success?.classList.add('hidden');
        modal.classList.remove('hidden');
        modal.classList.add('flex');
      },
      closeEnquireModal,
      handleEnquirySubmit: (e: Event) => {
        e.preventDefault();
        form?.classList.add('hidden');
        success?.classList.remove('hidden');
      },
    };
    Object.assign(w, globals);

    const onAreaChange = () => {
      if (areaFilter.value === 'ALL') return applyFilters();
      const selectedTypes = typeBoxes.filter((box) => box.checked);
      const query = new URLSearchParams();
      if (selectedTypes.length === 1) query.set('type', selectedTypes[0].value);
      const suffix = query.size ? `?${query}` : '';
      router.push(`${areaPath(basePath.split('/')[2] || '', areaFilter.value)}${suffix}`);
    };
    const onTypeChange = () => applyFilters();
    areaFilter.addEventListener('change', onAreaChange);
    typeBoxes.forEach((c) => c.addEventListener('change', onTypeChange));
    pager?.addEventListener('click', onPagerClick);
    resetBtn?.addEventListener('click', resetAllFilters);
    modal.addEventListener('click', onBackdrop);

    // Apply filters encoded in the city URL, including same-page navigation.
    const qs = new URLSearchParams(window.location.search);
    if (qs.get('area') || qs.get('type')) {
      (w.heroSearch as (a: string, t: string) => void)(qs.get('area') || '', qs.get('type') || '');
    } else {
      resetAllFilters();
    }

    return () => {
      areaFilter.removeEventListener('change', onAreaChange);
      typeBoxes.forEach((c) => c.removeEventListener('change', onTypeChange));
      pager?.removeEventListener('click', onPagerClick);
      resetBtn?.removeEventListener('click', resetAllFilters);
      modal.removeEventListener('click', onBackdrop);
      Object.keys(globals).forEach((k) => delete w[k]);
    };
  }, [html, queryString, router]);

  return (
    <>
      <LandingHtml html={html} />
      {hero &&
        createPortal(
          <SearchCard
            city={hero.city}
            areas={hero.areas}
          />,
          hero.el,
        )}
    </>
  );
}
