export interface BookingFormData {
  // Step 1: Route
  originCountry: string;
  originCity: string;
  destCountry: string;
  destCity: string;

  // Step 2: Details
  travelDate: string;
  travelTime: string;
  passengers: number;

  // Step 3: Transport
  vehicleCategory: string;
  tripFormat: string;

  // Step 4: Contact
  name: string;
  email: string;
  phone: string;
  company?: string;
  comments?: string;
}

export interface BookingResponse {
  success: boolean;
  requestId?: string;
  message: string;
}

export type TripFormat = 'transfer' | 'excursion' | 'corporate' | 'multi-stop';

export type VehicleCategory = '4-8' | '15-18' | '49-63' | '65-78';

export const VEHICLE_CATEGORIES: { value: VehicleCategory; label: string; description: string; icon: string }[] = [
  { value: '4-8', label: '4–8 Plätze', description: 'Kleinbus / Van', icon: '🚐' },
  { value: '15-18', label: '15–18 Plätze', description: 'Minibus', icon: '🚌' },
  { value: '49-63', label: '49–63 Plätze', description: 'Reisebus', icon: '🚍' },
  { value: '65-78', label: '65–78 Plätze', description: 'Großbus', icon: '🚎' },
];

export const TRIP_FORMATS: { value: TripFormat; label: string; description: string }[] = [
  { value: 'transfer', label: 'Transfer', description: 'Einfache Fahrt von A nach B' },
  { value: 'excursion', label: 'Exkursion', description: 'Tagesausflug oder Rundreise' },
  { value: 'corporate', label: 'Firmenevent', description: 'Geschäftsreise oder Veranstaltung' },
  { value: 'multi-stop', label: 'Mehrstopp-Route', description: 'Route mit mehreren Haltestellen' },
];

export const COUNTRIES = [
  { value: 'DE', label: 'Deutschland' },
  { value: 'AT', label: 'Österreich' },
  { value: 'CH', label: 'Schweiz' },
  { value: 'FR', label: 'Frankreich' },
  { value: 'NL', label: 'Niederlande' },
  { value: 'BE', label: 'Belgien' },
  { value: 'LU', label: 'Luxemburg' },
  { value: 'CZ', label: 'Tschechien' },
  { value: 'PL', label: 'Polen' },
  { value: 'IT', label: 'Italien' },
  { value: 'ES', label: 'Spanien' },
  { value: 'HU', label: 'Ungarn' },
  { value: 'SK', label: 'Slowakei' },
  { value: 'HR', label: 'Kroatien' },
  { value: 'SI', label: 'Slowenien' },
  { value: 'DK', label: 'Dänemark' },
];
