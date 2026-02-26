import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { ArrowLeft, CheckCircle, Users, Shield, Wifi, Wind, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';

interface VehicleData {
  slug: string;
  name: string;
  seatsMin: number;
  seatsMax: number;
  description: string;
  features: string[];
  highlights: string[];
  priceHint: string;
  useCases: string[];
}

const VEHICLES: Record<string, VehicleData> = {
  'kleinbus-4-8': {
    slug: 'kleinbus-4-8',
    name: 'Kleinbus / Van',
    seatsMin: 4,
    seatsMax: 8,
    description: 'Unser Kleinbus eignet sich perfekt für kleine Gruppen, VIP-Transfers und Flughafenfahrten. Kompakt, komfortabel und wendig — ideal für Stadtfahrten und kurze Distanzen.',
    features: ['Klimaanlage', 'Ledersitze', 'Getränkehalter', 'USB-Ladestationen', 'Großer Gepäckraum', 'Verdunkelte Scheiben'],
    highlights: ['Ideal für 4–8 Personen', 'VIP-Ausstattung verfügbar', 'Perfekt für Flughafentransfers', 'Flexibel in der Stadt'],
    priceHint: 'ab €1,80/km',
    useCases: ['Flughafentransfer', 'Geschäftsreisen', 'Hochzeiten', 'VIP-Transfers', 'Stadttouren'],
  },
  'minibus-15-18': {
    slug: 'minibus-15-18',
    name: 'Minibus',
    seatsMin: 15,
    seatsMax: 18,
    description: 'Der Minibus ist die ideale Wahl für mittlere Gruppen. Perfekt für Betriebsausflüge, Schulfahrten und Vereinsreisen — mit genügend Platz für Gepäck und Komfort.',
    features: ['Klimaanlage', 'Komfortsitze', 'Gepäckraum', 'Mikrofon & Lautsprecher', 'USB-Ladestationen', 'WLAN optional'],
    highlights: ['Ideal für 15–18 Personen', 'Perfekt für Tagesausflüge', 'Genug Platz für Gepäck', 'Kosteneffizient für mittlere Gruppen'],
    priceHint: 'ab €2,20/km',
    useCases: ['Firmenausflüge', 'Schulfahrten', 'Vereinsreisen', 'Messetransfers', 'Tagestouren'],
  },
  'reisebus-49-63': {
    slug: 'reisebus-49-63',
    name: 'Reisebus',
    seatsMin: 49,
    seatsMax: 63,
    description: 'Unser Reisebus bietet höchsten Komfort für große Gruppen. Ausgestattet mit allem, was Sie für lange Strecken brauchen — von WLAN bis Klimaanlage.',
    features: ['Klimaanlage', 'WLAN', 'WC an Bord', 'Komfortsitze mit Verstellmöglichkeit', 'Steckdosen & USB', 'Große Gepäckfächer', 'Kühlschrank', 'Mikrofon & Bildschirme'],
    highlights: ['Ideal für 49–63 Personen', 'Langstrecken-Komfort', 'WC & Klimaanlage', 'Entertainment-System'],
    priceHint: 'ab €2,80/km',
    useCases: ['Fernreisen', 'Vereinsfahrten', 'Klassenfahrten', 'Konzertfahrten', 'Städtereisen'],
  },
  'grossbus-65-78': {
    slug: 'grossbus-65-78',
    name: 'Großbus',
    seatsMin: 65,
    seatsMax: 78,
    description: 'Der Großbus ist unser Flaggschiff — maximale Kapazität für Großveranstaltungen, Konferenzen und Massentransporte. Doppeldecker oder Hochdecker, je nach Bedarf.',
    features: ['Klimaanlage', 'WLAN', 'WC an Bord', 'Premium-Sitze', 'Steckdosen & USB', 'Riesiger Gepäckraum', 'Kühlschrank & Bordküche', 'Entertainment-System', 'Behindertengerechte Ausstattung'],
    highlights: ['Ideal für 65–78 Personen', 'Maximale Kapazität', 'Premium-Ausstattung', 'Für Großveranstaltungen'],
    priceHint: 'ab €3,20/km',
    useCases: ['Großveranstaltungen', 'Konferenzen & Messen', 'Konzerte & Festivals', 'Firmenveranstaltungen', 'Internationale Reisen'],
  },
};

const SLUGS = Object.keys(VEHICLES);

export function generateStaticParams() {
  return SLUGS.map((category) => ({ category }));
}

export function generateMetadata({ params }: { params: Promise<{ category: string }> }): Metadata {
  // We need to handle this synchronously for static generation
  // Using a workaround for the Promise-based params
  return {
    title: 'Fahrzeugdetails | Reise Transport',
    description: 'Detaillierte Informationen zu unserem Fuhrpark. Kleinbusse, Minibusse und Reisebusse für jede Gruppengröße.',
  };
}

export default async function VehicleCategoryPage({ params }: { params: Promise<{ category: string }> }) {
  const { category } = await params;
  const vehicle = VEHICLES[category];

  if (!vehicle) {
    notFound();
  }

  return (
    <>
      {/* Hero */}
      <section className="bg-primary py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link href="/fuhrpark" className="inline-flex items-center gap-2 text-white/60 hover:text-white mb-6 transition-colors">
            <ArrowLeft className="w-4 h-4" /> Zurück zum Fuhrpark
          </Link>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="text-white">
              <h1 className="text-4xl lg:text-5xl font-bold mb-4">{vehicle.name}</h1>
              <p className="text-2xl font-semibold text-accent mb-4">
                {vehicle.seatsMin}–{vehicle.seatsMax} Plätze
              </p>
              <p className="text-lg text-white/80 mb-6">{vehicle.description}</p>
              <p className="text-white/60 text-sm">Richtpreis: {vehicle.priceHint}</p>
            </div>
            <div className="bg-white/10 rounded-2xl p-8 flex items-center justify-center">
              <div className="text-9xl">🚌</div>
            </div>
          </div>
        </div>
      </section>

      {/* Details */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Highlights */}
            <Card className="lg:col-span-1">
              <h2 className="text-xl font-bold text-text mb-4 flex items-center gap-2">
                <Shield className="w-5 h-5 text-accent" /> Highlights
              </h2>
              <ul className="space-y-3">
                {vehicle.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2 text-sm">
                    <CheckCircle className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
                    <span className="text-text-muted">{h}</span>
                  </li>
                ))}
              </ul>
            </Card>

            {/* Features */}
            <Card className="lg:col-span-2">
              <h2 className="text-xl font-bold text-text mb-4">Ausstattung</h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {vehicle.features.map((f) => (
                  <div key={f} className="flex items-center gap-2 p-3 bg-background rounded-lg">
                    <CheckCircle className="w-4 h-4 text-accent flex-shrink-0" />
                    <span className="text-sm text-text">{f}</span>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          {/* Use Cases */}
          <div className="mt-8">
            <Card>
              <h2 className="text-xl font-bold text-text mb-4 flex items-center gap-2">
                <MapPin className="w-5 h-5 text-accent" /> Einsatzbereiche
              </h2>
              <div className="flex flex-wrap gap-3">
                {vehicle.useCases.map((uc) => (
                  <span key={uc} className="px-4 py-2 bg-primary/5 text-primary text-sm font-medium rounded-full">
                    {uc}
                  </span>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-primary">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            {vehicle.name} buchen
          </h2>
          <p className="text-white/80 mb-8">
            Fordern Sie jetzt ein unverbindliches Angebot für Ihren {vehicle.name} an.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/#calculator">
              <Button variant="accent" size="lg">Angebot anfordern</Button>
            </Link>
            <Link href="/kontakt">
              <Button variant="white" size="lg">Kontakt aufnehmen</Button>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
