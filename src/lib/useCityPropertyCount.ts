'use client';

import { useEffect, useState } from 'react';
import { fetchCityByUri, fetchProperties } from '@/lib/api';

// Same query the city page uses for its "Showing N Properties" count,
// so the home cards and the city page always agree.
const cache = new Map<string, Promise<number | null>>();

function loadCount(uri: string): Promise<number | null> {
  let p = cache.get(uri);
  if (!p) {
    p = fetchCityByUri(uri)
      .then((city) =>
        city ? fetchProperties({ city_id: city.id, limit: 1, include_children: true }).then((r) => r.total) : null,
      )
      .catch(() => null);
    cache.set(uri, p);
  }
  return p;
}

/** Live property count for a city path such as "/in/mumbai/"; null while loading or if unknown. */
export function useCityPropertyCount(uri: string): number | null {
  const [count, setCount] = useState<number | null>(null);
  useEffect(() => {
    let live = true;
    loadCount(uri).then((n) => live && setCount(n));
    return () => {
      live = false;
    };
  }, [uri]);
  return count;
}
