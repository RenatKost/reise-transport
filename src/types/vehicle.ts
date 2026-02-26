export interface Vehicle {
  id: number;
  slug: string;
  category: string;
  name: string;
  seatsMin: number;
  seatsMax: number;
  description: string;
  features: string[];
  image: string;
  priceFrom: number;
}

export const FLEET_CATEGORIES = [
  {
    slug: 'kleinbus-4-8',
    name: 'Kleinbus / Van',
    seatsRange: '4–8 Plätze',
    shortDesc: 'Perfekt für kleine Gruppen, Flughafentransfers und VIP-Fahrten.',
    image: '/images/fleet/van.jpg',
  },
  {
    slug: 'minibus-15-18',
    name: 'Minibus',
    seatsRange: '15–18 Plätze',
    shortDesc: 'Ideal für mittlere Gruppen, Firmenausflüge und Schulfahrten.',
    image: '/images/fleet/minibus.jpg',
  },
  {
    slug: 'reisebus-49-63',
    name: 'Reisebus',
    seatsRange: '49–63 Plätze',
    shortDesc: 'Komfortabler Fernreisebus für große Gruppen und Vereinsfahrten.',
    image: '/images/fleet/coach.jpg',
  },
  {
    slug: 'grossbus-65-78',
    name: 'Großbus',
    seatsRange: '65–78 Plätze',
    shortDesc: 'Maximale Kapazität für Großveranstaltungen und Konferenzen.',
    image: '/images/fleet/large-coach.jpg',
  },
];
