/**
 * Supported Geographic Regions & Realistic Location Utilities
 * Scope matches existing Telangana and Andhra Pradesh project regions.
 */

export interface GeoCoordinates {
  lat: number;
  lng: number;
}

export interface LocationFields {
  state?: string;
  district?: string;
  mandal?: string;
  village?: string;
  location?: string;
  coordinates?: GeoCoordinates;
}

export interface LocationFilterCriteria {
  state?: string;
  district?: string;
  mandal?: string;
  village?: string;
}

export const SUPPORTED_STATES: string[] = ['Telangana', 'Andhra Pradesh'];

export const DISTRICTS_BY_STATE: Record<string, string[]> = {
  Telangana: ['Warangal', 'Hanamkonda', 'Karimnagar', 'Nalgonda', 'Khammam', 'Mulugu'],
  'Andhra Pradesh': ['Guntur', 'Krishna', 'NTR'],
};

export const MANDALS_BY_DISTRICT: Record<string, string[]> = {
  Warangal: ['Narsampet', 'Wardhannapet', 'Geesugonda', 'Parkal', 'Warangal Rural'],
  Hanamkonda: ['Hanamkonda', 'Kazipet', 'Madikonda'],
  Karimnagar: ['Karimnagar', 'Choppadandi', 'Huzurabad'],
  Nalgonda: ['Miryalaguda', 'Suryapet', 'Nalgonda'],
  Khammam: ['Khammam', 'Madhira', 'Wyra'],
  Mulugu: ['Mulugu', 'Venkatapur'],
  Guntur: ['Tenali', 'Mangalagiri', 'Amaravati', 'Tadikonda', 'Ponnur'],
  Krishna: ['Machilipatnam', 'Gudivada', 'Vuyyuru'],
  NTR: ['Vijayawada Rural', 'Mylavaram', 'Nandigama'],
};

/**
 * Formats a clean human-readable location label from available fields.
 */
export function formatListingLocation(item: LocationFields): string {
  const parts = [item.village, item.mandal, item.district, item.state]
    .map((p) => (p || '').trim())
    .filter(Boolean);

  if (parts.length > 0) {
    // Deduplicate adjacent identical parts (e.g. mandal === village)
    const unique: string[] = [];
    for (const part of parts) {
      if (!unique.some((u) => u.toLowerCase() === part.toLowerCase())) {
        unique.push(part);
      }
    }
    return unique.join(', ');
  }

  return item.location?.trim() || 'Location Not Provided';
}

/**
 * Filters a list of items by State, District, Mandal, and Village text.
 */
export function filterByLocation<T extends LocationFields>(
  items: T[],
  filter: LocationFilterCriteria
): T[] {
  let result = items;

  if (filter.state && filter.state !== 'all') {
    const sTarget = filter.state.toLowerCase().trim();
    result = result.filter((item) => {
      const itemState = (item.state || '').toLowerCase();
      const loc = (item.location || '').toLowerCase();
      if (itemState) return itemState === sTarget;
      // Match known districts if state field wasn't stored on legacy user item
      const dists = (DISTRICTS_BY_STATE[filter.state!] || []).map((d) =>
        d.toLowerCase()
      );
      const itemDist = (item.district || '').toLowerCase();
      return (
        dists.includes(itemDist) ||
        loc.includes(sTarget) ||
        dists.some((d) => loc.includes(d))
      );
    });
  }

  if (filter.district && filter.district !== 'all') {
    const dTarget = filter.district.toLowerCase().trim();
    result = result.filter(
      (item) =>
        (item.district || '').toLowerCase() === dTarget ||
        (item.location || '').toLowerCase().includes(dTarget)
    );
  }

  if (filter.mandal && filter.mandal !== 'all') {
    const mTarget = filter.mandal.toLowerCase().trim();
    result = result.filter(
      (item) =>
        (item.mandal || '').toLowerCase() === mTarget ||
        (item.location || '').toLowerCase().includes(mTarget)
    );
  }

  if (filter.village && filter.village.trim()) {
    const vTarget = filter.village.toLowerCase().trim();
    result = result.filter(
      (item) =>
        (item.village || '').toLowerCase().includes(vTarget) ||
        (item.mandal || '').toLowerCase().includes(vTarget) ||
        (item.location || '').toLowerCase().includes(vTarget)
    );
  }

  return result;
}

/**
 * Haversine distance ONLY computed when real GPS coordinates exist for both user & listing.
 */
export function calculateRealDistanceKm(
  userCoords: GeoCoordinates,
  listingCoords?: GeoCoordinates
): number | null {
  if (!listingCoords) return null;
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const R = 6371;
  const dLat = toRad(listingCoords.lat - userCoords.lat);
  const dLng = toRad(listingCoords.lng - userCoords.lng);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(userCoords.lat)) *
      Math.cos(toRad(listingCoords.lat)) *
      Math.sin(dLng / 2) ** 2;
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return Math.round(R * c * 10) / 10;
}

/**
 * Sorts items placing listings closest to verified GPS coordinates first.
 * Listings without coordinates remain sorted cleanly after coordinate matches.
 */
export function sortByProximity<T extends LocationFields>(
  items: T[],
  userCoords: GeoCoordinates | null
): T[] {
  if (!userCoords) return items;
  return [...items].sort((a, b) => {
    const distA = calculateRealDistanceKm(userCoords, a.coordinates);
    const distB = calculateRealDistanceKm(userCoords, b.coordinates);
    if (distA === null && distB === null) return 0;
    if (distA === null) return 1;
    if (distB === null) return -1;
    return distA - distB;
  });
}
