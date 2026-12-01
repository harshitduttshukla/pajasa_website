// Pagination for the city landing designs. Shared by the server (first render)
// and the client (re-render after filtering), so it stays plain string output.
export const pageHref = (basePath: string, n: number) => (n === 1 ? basePath : `${basePath}page/${n}/`);

const btn = 'px-3 py-1.5 rounded-lg border text-xs font-bold';
const idle = `${btn} bg-white border-slate-200 text-[#3F3F3F] hover:text-amber-600`;
const active = `${btn} bg-amber-500 border-amber-500 text-[#3F3F3F]`;

export function cityPagerHtml(basePath: string, page: number, totalPages: number): string {
  if (totalPages <= 1) return '';
  const link = (n: number, label: string, extra = '') =>
    `<a href="${pageHref(basePath, n)}" data-page="${n}"${extra}>${label}</a>`;
  const parts: string[] = [];
  if (page > 1) parts.push(link(page - 1, '«', ` rel="prev" aria-label="Previous page" class="${idle}"`));
  for (let n = 1; n <= totalPages; n++) {
    parts.push(link(n, String(n), n === page ? ` aria-current="page" class="${active}"` : ` class="${idle}"`));
  }
  if (page < totalPages) parts.push(link(page + 1, '»', ` rel="next" aria-label="Next page" class="${idle}"`));
  return `<nav aria-label="Pagination" class="flex flex-wrap items-center justify-center gap-2">${parts.join('')}</nav>`;
}
