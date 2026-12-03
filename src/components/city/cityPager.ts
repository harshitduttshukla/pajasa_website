// Pagination for the city landing designs. Shared by the server (first render)
// and the client (re-render after filtering), so it stays plain string output.
export const pageHref = (basePath: string, n: number) => (n === 1 ? basePath : `${basePath}page/${n}/`);

const btn = 'px-3 py-1.5 rounded-lg border text-xs font-bold';
const idle = `${btn} bg-white border-slate-200 text-[#3F3F3F] hover:text-[#e08a0b]`;
const active = `${btn} bg-[#F59A16] border-[#F59A16] text-[#3F3F3F]`;

export function cityPagerHtml(basePath: string, page: number, totalPages: number): string {
  if (totalPages <= 1) return '';
  const link = (n: number, label: string, extra = '') =>
    `<a href="${pageHref(basePath, n)}" data-page="${n}"${extra}>${label}</a>`;
  const parts: string[] = [];
  const dis = `${btn} bg-white border-slate-200 text-slate-300 cursor-not-allowed`;
  parts.push(page > 1
    ? link(page - 1, '‹ Prev', ` rel="prev" aria-label="Previous page" class="${idle}"`)
    : `<span aria-disabled="true" class="${dis}">‹ Prev</span>`);
  // Always show first, last and the pages next to the current one; gaps become "…"
  const shown = new Set([1, totalPages, page - 1, page, page + 1].filter((n) => n >= 1 && n <= totalPages));
  if (page <= 3) [2, 3].forEach((n) => n <= totalPages && shown.add(n));
  if (page >= totalPages - 2) [totalPages - 2, totalPages - 1].forEach((n) => n >= 1 && shown.add(n));
  let prev = 0;
  for (const n of [...shown].sort((a, b) => a - b)) {
    if (n - prev > 1) parts.push(`<span class="px-1 text-xs font-bold text-slate-400">…</span>`);
    parts.push(link(n, String(n), n === page ? ` aria-current="page" class="${active}"` : ` class="${idle}"`));
    prev = n;
  }
  parts.push(page < totalPages
    ? link(page + 1, 'Next ›', ` rel="next" aria-label="Next page" class="${idle}"`)
    : `<span aria-disabled="true" class="${dis}">Next ›</span>`);
  return `<nav aria-label="Pagination" class="flex flex-nowrap items-center justify-center gap-2">${parts.join('')}</nav>`;
}
