export const SITE_CONFIG = {
  name: 'Reise',
  fullName: 'Reise Transport GmbH',
  description: 'Busreisen, Transfers und Touren in Europa — zuverlässig, komfortabel und zu fairen Preisen.',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://reise-transport.de',
  phone: '+49 176 12345678',
  email: 'info@reise-transport.de',
  address: {
    street: 'Musterstraße 123',
    zip: '60311',
    city: 'Frankfurt am Main',
    country: 'Deutschland',
  },
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_PHONE || '4917612345678',
  social: {
    facebook: '',
    instagram: '',
  },
} as const;

export const NAV_LINKS = [
  { href: '/', label: 'Startseite' },
  { href: '/fuhrpark', label: 'Fuhrpark' },
  { href: '/firmenkunden', label: 'Firmenkunden' },
  { href: '/routen', label: 'Routen' },
  { href: '/ueber-uns', label: 'Über uns' },
  { href: '/faq', label: 'FAQ' },
  { href: '/kontakt', label: 'Kontakt' },
] as const;

export const FOOTER_LINKS = {
  services: [
    { href: '/fuhrpark', label: 'Fuhrpark' },
    { href: '/fuhrpark/kleinbus-4-8', label: 'Kleinbus 4-8 Plätze' },
    { href: '/fuhrpark/minibus-15-18', label: 'Minibus 15-18 Plätze' },
    { href: '/fuhrpark/reisebus-49-63', label: 'Reisebus 49-63 Plätze' },
    { href: '/fuhrpark/grossbus-65-78', label: 'Großbus 65-78 Plätze' },
  ],
  company: [
    { href: '/ueber-uns', label: 'Über uns' },
    { href: '/firmenkunden', label: 'Firmenkunden' },
    { href: '/faq', label: 'FAQ' },
    { href: '/kontakt', label: 'Kontakt' },
  ],
  legal: [
    { href: '/impressum', label: 'Impressum' },
    { href: '/datenschutz', label: 'Datenschutz' },
  ],
  routes: [
    { href: '/routen/frankfurt-heidelberg', label: 'Frankfurt → Heidelberg' },
    { href: '/routen/frankfurt-stuttgart', label: 'Frankfurt → Stuttgart' },
    { href: '/routen/frankfurt-koeln', label: 'Frankfurt → Köln' },
    { href: '/routen/frankfurt-mainz', label: 'Frankfurt → Mainz' },
  ],
} as const;
