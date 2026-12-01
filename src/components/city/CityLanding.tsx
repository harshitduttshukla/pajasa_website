'use client';

import { useEffect } from 'react';
import { PER_PAGE } from '@/components/property/CityContent';
import { cityPagerHtml } from '@/components/city/cityPager';

type W = Window & Record<string, unknown>;

// Renders an approved city landing design and wires up its inline handlers
// (filters, FAQ accordion, enquiry modal) exactly as the original page did.
export function CityLanding({ html }: { html: string }) {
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
      toggleFaq: (i: number) => {
        const body = $(`faqBody-${i}`);
        const icon = $(`faqIcon-${i}`);
        if (!body || !icon) return;
        const opening = body.classList.contains('hidden');
        body.classList.toggle('hidden', !opening);
        ['rotate-180', 'bg-amber-100', 'text-amber-700'].forEach((c) => icon.classList.toggle(c, opening));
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

    const onChange = () => applyFilters();
    areaFilter.addEventListener('change', onChange);
    typeBoxes.forEach((c) => c.addEventListener('change', onChange));
    pager?.addEventListener('click', onPagerClick);
    resetBtn?.addEventListener('click', resetAllFilters);
    modal.addEventListener('click', onBackdrop);

    return () => {
      areaFilter.removeEventListener('change', onChange);
      typeBoxes.forEach((c) => c.removeEventListener('change', onChange));
      pager?.removeEventListener('click', onPagerClick);
      resetBtn?.removeEventListener('click', resetAllFilters);
      modal.removeEventListener('click', onBackdrop);
      Object.keys(globals).forEach((k) => delete w[k]);
    };
  }, [html]);

  return (
    <div
      className="city-landing pt-20 bg-slate-50 text-slate-800 antialiased"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
