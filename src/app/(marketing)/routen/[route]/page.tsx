import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { ArrowLeft, MapPin, Clock, Navigation, CheckCircle, Bus } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { POPULAR_ROUTES } from '@/types/route';
import { generateWhatsAppLinkForRoute } from '@/lib/whatsapp';
import { FaWhatsapp } from 'react-icons/fa';

export function generateStaticParams() {
  return POPULAR_ROUTES.map((route) => ({ route: route.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ route: string }> }): Promise<Metadata> {
  const { route: slug } = await params;
  const route = POPULAR_ROUTES.find((r) => r.slug === slug);
  if (!route) return { title: 'Route nicht gefunden' };

  return {
    title: `Busreise ${route.origin} → ${route.destination} | ${route.distance} km`,
    description: route.description,
  };
}

export default async function RouteDetailPage({ params }: { params: Promise<{ route: string }> }) {
  const { route: slug } = await params;
  const route = POPULAR_ROUTES.find((r) => r.slug === slug);

  if (!route) {
    notFound();
  }

  const whatsappLink = generateWhatsAppLinkForRoute(route.origin, route.destination);

  // JSON-LD
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'TravelAction',
    name: `Busreise von ${route.origin} nach ${route.destination}`,
    description: route.description,
    fromLocation: {
      '@type': 'Place',
      name: route.origin,
    },
    toLocation: {
      '@type': 'Place',
      name: route.destination,
    },
    distance: {
      '@type': 'Distance',
      name: `${route.distance} km`,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero */}
      <section className="bg-primary py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link href="/routen" className="inline-flex items-center gap-2 text-white/60 hover:text-white mb-6 transition-colors">
            <ArrowLeft className="w-4 h-4" /> Alle Routen
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="text-white">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-accent rounded-full flex items-center justify-center text-white font-bold text-sm">A</div>
                <span className="text-xl font-semibold">{route.origin}</span>
              </div>
              <div className="ml-5 border-l-2 border-white/20 pl-8 py-2">
                <div className="flex items-center gap-4 text-white/70 text-sm">
                  <span className="flex items-center gap-1"><Navigation className="w-4 h-4" /> {route.distance} km</span>
                  <span className="flex items-center gap-1"><Clock className="w-4 h-4" /> {route.duration}</span>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-primary-light rounded-full flex items-center justify-center text-white font-bold text-sm border-2 border-white/30">B</div>
                <span className="text-xl font-semibold">{route.destination}</span>
              </div>
            </div>

            <div className="bg-white/10 rounded-2xl p-8">
              <h2 className="text-white font-bold text-lg mb-4">Jetzt Angebot anfordern</h2>
              <div className="flex flex-col gap-3">
                <Link href="/#calculator">
                  <Button variant="accent" size="lg" className="w-full">
                    Preis berechnen
                  </Button>
                </Link>
                <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
                  <Button variant="white" size="lg" className="w-full">
                    <FaWhatsapp className="w-5 h-5 text-[#25D366]" />
                    Via WhatsApp anfragen
                  </Button>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <h1 className="text-3xl font-bold text-text mb-6">
                Busreise von {route.origin} nach {route.destination}
              </h1>
              <p className="text-text-muted leading-relaxed mb-8">{route.description}</p>

              <h2 className="text-xl font-bold text-text mb-4">Sehenswürdigkeiten in {route.destination}</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                {route.highlights.map((h) => (
                  <div key={h} className="flex items-center gap-2 p-3 bg-background rounded-lg">
                    <CheckCircle className="w-4 h-4 text-accent flex-shrink-0" />
                    <span className="text-sm text-text">{h}</span>
                  </div>
                ))}
              </div>

              <h2 className="text-xl font-bold text-text mb-4">Verfügbare Fahrzeuge</h2>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { name: 'Kleinbus', seats: '4–8', href: '/fuhrpark/kleinbus-4-8' },
                  { name: 'Minibus', seats: '15–18', href: '/fuhrpark/minibus-15-18' },
                  { name: 'Reisebus', seats: '49–63', href: '/fuhrpark/reisebus-49-63' },
                  { name: 'Großbus', seats: '65–78', href: '/fuhrpark/grossbus-65-78' },
                ].map((v) => (
                  <Link key={v.href} href={v.href}>
                    <Card hover>
                      <div className="flex items-center gap-3">
                        <Bus className="w-6 h-6 text-primary" />
                        <div>
                          <p className="font-bold text-sm text-text">{v.name}</p>
                          <p className="text-xs text-text-muted">{v.seats} Plätze</p>
                        </div>
                      </div>
                    </Card>
                  </Link>
                ))}
              </div>
            </div>

            {/* Sidebar */}
            <div>
              <Card className="sticky top-24">
                <h3 className="font-bold text-lg text-text mb-4">Routendetails</h3>
                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-text-muted">Start</span>
                    <span className="font-medium">{route.origin}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-text-muted">Ziel</span>
                    <span className="font-medium">{route.destination}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-text-muted">Entfernung</span>
                    <span className="font-medium">{route.distance} km</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-text-muted">Fahrtzeit</span>
                    <span className="font-medium">{route.duration}</span>
                  </div>
                </div>
                <div className="mt-6">
                  <Link href="/#calculator">
                    <Button variant="accent" className="w-full">Angebot anfordern</Button>
                  </Link>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
