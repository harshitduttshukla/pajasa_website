import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatDate(dateString?: string): string {
  if (!dateString) return '';
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export function cityUrl(city: string): string {
  const slug = city.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  return `/in/${slug}/`;
}

/** Apartment type shown on cards: "Studio", "1 RK" or "2 BHK". */
export function apartmentType(p: { bedrooms: number; title: string }): string {
  if (/\b1\s?RK\b/i.test(p.title)) return '1 RK';
  if (!p.bedrooms || /studio/i.test(p.title)) return 'Studio';
  return `${p.bedrooms} BHK`;
}

/** Apartment-type filter buckets, in display order (4+ bedrooms share one bucket). */
export const APARTMENT_TYPES = ['Studio', '1 RK', '1 BHK', '2 BHK', '3 BHK', '4 BHK+'] as const;

export function apartmentTypeBucket(p: { bedrooms: number; title: string }): string {
  const t = apartmentType(p);
  return p.bedrooms >= 4 && t.endsWith('BHK') ? '4 BHK+' : t;
}
