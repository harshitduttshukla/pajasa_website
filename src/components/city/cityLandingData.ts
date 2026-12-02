// Fills a city landing design with the city's properties from the backend:
// property cards, the "Search by area" options, the apartment-type checkboxes
// and the "Showing N Properties" count. Card markup follows the approved design.
import type { BackendProperty } from '@/lib/api';
import { getImageUrl, transformBackendProperty } from '@/lib/api';
import { PER_PAGE } from '@/components/property/CityContent';
import { cityPagerHtml } from '@/components/city/cityPager';
import { APARTMENT_TYPES, apartmentType, apartmentTypeBucket, formatCurrency } from '@/lib/utils';

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? '' : 's'}`;
const titleCase = (s: string) => s.replace(/[-_]+/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()).trim();

const PIN =
  '<svg class="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path stroke-linecap="round" stroke-linejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>';

// Same icons as the homepage card (lucide Home, Bath, Users)
const icon = (body: string) =>
  `<svg class="w-3.5 h-3.5 shrink-0 text-slate-500" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true">${body}</svg>`;
const HOME = '<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 22V12h6v10"/>';
const BATH =
  '<path d="M9 6 6.5 3.5a1.5 1.5 0 0 0-1-.5C4.683 3 4 3.683 4 4.5V17a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5"/><line x1="10" x2="8" y1="5" y2="7"/><line x1="2" x2="22" y1="12" y2="12"/><line x1="7" x2="7" y1="19" y2="21"/><line x1="17" x2="17" y1="19" y2="21"/>';
const USERS =
  '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>';

/** Area label: the listing's neighbourhood (minus a trailing city name), else the area part of its URL. */
function rawArea(p: BackendProperty, city: string): string {
  const cityRe = new RegExp(`[,\\s]+${city}$`, 'i');
  const n = (p.neighborhood || '').trim().replace(cityRe, '').trim();
  if (n) return n;
  // in/{city}/{area}/{listing}: only treat the third part as an area when a listing follows it
  const parts = (p.source_uri || '').split('/').filter(Boolean);
  return parts.length >= 4 ? titleCase(parts[2]) : city;
}

export function buildCityLandingHtml(
  template: string,
  city: string,
  items: BackendProperty[],
  page = 1,
  basePath = '/',
): string {
  // Group spelling variants ("Kalyani Nagar" / "Kalyaninagar") under the most common label
  const raw = items.map((p) => rawArea(p, city));
  const key = (a: string) => a.toLowerCase().replace(/[^a-z0-9]/g, '');
  const counts = new Map<string, Map<string, number>>();
  raw.forEach((a) => {
    const m = counts.get(key(a)) ?? new Map<string, number>();
    m.set(a, (m.get(a) ?? 0) + 1);
    counts.set(key(a), m);
  });
  const label = (a: string) => [...counts.get(key(a))!.entries()].sort((x, y) => y[1] - x[1])[0][0];

  // Only the current page's cards are visible; the rest stay in the page for the filters
  const onPage = (i: number) => i >= (page - 1) * PER_PAGE && i < page * PER_PAGE;
  const totalPages = Math.ceil(items.length / PER_PAGE);

  const cards = items.map((bp, i) => {
    const p = transformBackendProperty(bp);
    const area = label(raw[i]);
    const href = esc(p.href || `/properties/${p.slug}`);
    const img = esc(getImageUrl(p.images?.[0]));
    const alt = esc(p.imageAlts?.[p.images?.[0]] ?? p.title);
    const title = esc(p.title);
    const price = p.pricePerNight
      ? `<span class="font-display font-extrabold text-xl text-[#3F3F3F]">${esc(formatCurrency(p.pricePerNight))}</span><span class="text-xs font-medium text-slate-500"> / per night</span>`
      : `<span class="font-display font-bold text-base text-[#3F3F3F]">Price on request</span>`;
    return `
            <article data-area="${esc(area)}" data-type="${esc(apartmentTypeBucket(p))}" class="property-card ${onPage(i) ? '' : 'hidden '}bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group">
              <div>
                <a href="${href}" class="block relative aspect-[16/10] overflow-hidden bg-gradient-to-br from-[#EFECE4] to-[#E8E8E8]">
                  <img src="${img}" loading="lazy" decoding="async" alt="${alt}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div class="absolute top-3 left-3 flex items-center gap-2">
                    <span class="px-2.5 py-1 rounded-lg bg-white/90 backdrop-blur-sm text-[#3F3F3F] text-xs font-semibold">${esc(apartmentType(p))}</span>
                  </div>
                </a>
                <div class="p-5">
                  <div class="flex items-center gap-1.5 text-xs font-semibold text-amber-600 mb-1">
                    ${PIN}
                    <span class="truncate">${esc(area)}</span>
                  </div>
                  <h3 class="font-display font-bold text-lg text-[#3F3F3F] group-hover:text-amber-600 transition-colors line-clamp-1"><a href="${href}">${title}</a></h3>
                  <div class="mt-3 flex items-baseline justify-between gap-3">
                    <div class="whitespace-nowrap">${price}</div>
                    <a href="${href}" class="text-xs font-bold text-amber-600 hover:text-amber-700 underline whitespace-nowrap">View Property →</a>
                  </div>
                </div>
              </div>
              <div class="px-5 py-3.5 bg-[#FAFAF8] border-t border-[#E8E8E8] grid grid-cols-3 divide-x divide-[#E8E8E8] text-center text-xs font-semibold text-[#3F3F3F]">
                <span class="flex items-center justify-center gap-1.5 whitespace-nowrap pr-2">${icon(HOME)}${plural(p.bedrooms || 1, 'Bedroom')}</span>
                <span class="flex items-center justify-center gap-1.5 whitespace-nowrap px-2">${icon(BATH)}${plural(p.bathrooms || 1, 'Bath')}</span>
                <span class="flex items-center justify-center gap-1.5 whitespace-nowrap pl-2">${icon(USERS)}${plural(p.maxGuests || 2, 'Guest')}</span>
              </div>
            </article>`;
  });

  const areas = [...new Set(raw.map(label))].sort((a, b) => a.localeCompare(b));
  const types = new Set(items.map((bp) => apartmentTypeBucket(transformBackendProperty(bp))));
  const typeBoxes = APARTMENT_TYPES.filter((t) => types.has(t)).map(
    (t) => `
                <label class="flex items-center gap-2.5 cursor-pointer hover:text-[#3F3F3F]">
                  <input type="checkbox" value="${esc(t)}" class="apt-type-checkbox w-4 h-4 rounded border-slate-300 text-amber-600 focus:ring-amber-500" />
                  <span>${esc(t)}</span>
                </label>`,
  );
  const n = items.length;

  return template
    .replace(
      '<!--CITY_CARDS-->',
      cards.join('\n') + `\n          </div>\n          <div id="cityPagination" data-base="${esc(basePath)}" data-page="${page}" class="mt-8">${cityPagerHtml(basePath, page, totalPages)}`,
    )
    .replaceAll('<!--CITY_AREAS-->', areas.map((a) => `\n                <option value="${esc(a)}">${esc(a)}</option>`).join(''))
    .replace('<!--CITY_TYPES-->', typeBoxes.join('') + '\n              ')
    .replace('<!--CITY_COUNT-->', `Showing ${n} ${n === 1 ? 'Property' : 'Properties'}`);
}
