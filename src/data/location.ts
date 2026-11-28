export interface Coords {
  lat: number;
  lng: number;
}

/** Simulated GPS position – city centre of Košice (Hlavná ulica). */
export const BASE_COORDS: Coords = { lat: 48.7164, lng: 21.2611 };

export const CITY_NAME = "Košice";

export function formatCoords({ lat, lng }: Coords) {
  return `${lat.toFixed(5)}, ${lng.toFixed(5)}`;
}
