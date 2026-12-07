import { fetchCityByUri, fetchProperties } from '@/lib/api';
import { propertyAreas } from '@/lib/propertyAreas';

export async function GET(request: Request) {
  const search = new URL(request.url).searchParams;
  const citySlug = search.get('city');
  const country = search.get('country') || 'in';
  const cityId = Number(search.get('city_id'));

  try {
    if (citySlug && /^[a-z0-9-]+$/.test(citySlug) && /^[a-z]{2}$/.test(country) && search.get('view') === 'areas') {
      const city = await fetchCityByUri(`${country}/${citySlug}`, 60);
      if (!city) return Response.json({ areas: [] }, { status: 404 });
      const properties = await fetchProperties({ city_id: city.id, limit: 1000, include_children: true, revalidateSeconds: 60 });
      return Response.json({ areas: propertyAreas(properties.items, city.name) });
    }
    if (Number.isSafeInteger(cityId) && cityId > 0 && search.get('view') === 'cards') {
      const properties = await fetchProperties({ city_id: cityId, limit: 1000, sort_by: 'source_order', include_children: true, revalidateSeconds: 60 });
      return Response.json({ items: properties.items, total: properties.total });
    }
    return Response.json({ error: 'Invalid location query' }, { status: 400 });
  } catch {
    return Response.json({ error: 'Location data unavailable' }, { status: 502 });
  }
}
