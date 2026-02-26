import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { MapPin, ArrowRight, Navigation } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { POPULAR_ROUTES } from '@/types/route';

export const metadata: Metadata = {
  title: 'Routen ab Frankfurt — Busreisen & Transfers',
  description: 'Beliebte Busrouten ab Frankfurt am Main und Umgebung (200 km Radius). Heidelberg, Stuttgart, Köln, Mainz und mehr.',
};

export default function RoutesPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-primary py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-5xl font-bold text-white mb-4">
            Busrouten ab Frankfurt
          </h1>
          <p className="text-lg text-white/80 max-w-2xl mx-auto">
            Entdecken Sie unsere beliebtesten Verbindungen ab Frankfurt am Main und Umgebung.
            Transfers, Tagesausflüge und Fernreisen zu fairen Preisen.
          </p>
        </div>
      </section>

      {/* Info */}
      <section className="bg-white border-b border-border py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 justify-center">
            <Navigation className="w-5 h-5 text-accent" />
            <p className="text-text-muted">
              <strong className="text-text">Frankfurt am Main + 200 km Radius</strong> — unser Kerngebiet für Abholungen
            </p>
          </div>
        </div>
      </section>

      {/* Routes Grid */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {POPULAR_ROUTES.map((route) => (
              <Link key={route.slug} href={`/routen/${route.slug}`}>
                <Card hover className="h-full">
                  <div className="flex items-center gap-2 mb-3">
                    <MapPin className="w-5 h-5 text-accent" />
                    <div>
                      <h2 className="font-bold text-text text-lg">
                        {route.origin}
                      </h2>
                      <div className="flex items-center gap-1 text-primary">
                        <ArrowRight className="w-3 h-3" />
                        <span className="font-medium">{route.destination}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 text-sm text-text-muted mb-3">
                    <span className="bg-background px-2 py-1 rounded">{route.distance} km</span>
                    <span className="bg-background px-2 py-1 rounded">{route.duration}</span>
                  </div>
                  <p className="text-sm text-text-muted line-clamp-2 mb-4">{route.description}</p>
                  <div className="flex flex-wrap gap-1">
                    {route.highlights.slice(0, 3).map((h) => (
                      <span key={h} className="text-xs bg-accent/10 text-accent px-2 py-0.5 rounded-full">
                        {h}
                      </span>
                    ))}
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-primary">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Ihre Route nicht dabei?</h2>
          <p className="text-white/80 mb-8">
            Wir fahren jede Route in Europa. Fordern Sie einfach ein Angebot an — wir erstellen Ihnen ein individuelles Angebot.
          </p>
          <Link href="/#calculator">
            <Button variant="accent" size="lg">Individuelle Route anfragen</Button>
          </Link>
        </div>
      </section>
    </>
  );
}
