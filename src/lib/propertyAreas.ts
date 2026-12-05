import type { BackendProperty } from '@/lib/api';

export function propertyArea(property: BackendProperty, city: string): string {
  const cityRe = new RegExp(`[,\\s]+${city.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}$`, 'i');
  const neighborhood = (property.neighborhood || '').trim().replace(cityRe, '').trim();
  if (neighborhood) return neighborhood;
  const parts = (property.source_uri || '').split('/').filter(Boolean);
  return parts.length >= 4
    ? parts[2].replace(/[-_]+/g, ' ').replace(/\b\w/g, (letter) => letter.toUpperCase()).trim()
    : city;
}

export function propertyAreas(items: BackendProperty[], city: string): string[] {
  const spellings = new Map<string, Map<string, number>>();
  for (const property of items) {
    const area = propertyArea(property, city);
    const key = area.toLowerCase().replace(/[^a-z0-9]/g, '');
    const variants = spellings.get(key) ?? new Map<string, number>();
    variants.set(area, (variants.get(area) ?? 0) + 1);
    spellings.set(key, variants);
  }
  return [...spellings.values()]
    .map((variants) => [...variants.entries()].sort((a, b) => b[1] - a[1])[0][0])
    .sort((a, b) => a.localeCompare(b));
}
