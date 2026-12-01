'use client';

import { useEffect } from 'react';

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

    const applyFilters = () => {
      const area = areaFilter.value;
      const types = typeBoxes.filter((c) => c.checked).map((c) => c.value);
      let n = 0;
      cards.forEach((card) => {
        const ok =
          (area === 'ALL' || card.dataset.area === area) &&
          (types.length === 0 || types.includes(card.dataset.type || ''));
        card.classList.toggle('hidden', !ok);
        if (ok) n++;
      });
      badge.textContent = `Showing ${n} ${n === 1 ? 'Property' : 'Properties'}`;
      grid.classList.toggle('hidden', n === 0);
      empty.classList.toggle('hidden', n !== 0);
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
      quickFilterArea: (a: string) => {
        areaFilter.value = a;
        applyFilters();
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

    areaFilter.addEventListener('change', applyFilters);
    typeBoxes.forEach((c) => c.addEventListener('change', applyFilters));
    resetBtn?.addEventListener('click', resetAllFilters);
    modal.addEventListener('click', onBackdrop);

    return () => {
      areaFilter.removeEventListener('change', applyFilters);
      typeBoxes.forEach((c) => c.removeEventListener('change', applyFilters));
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
