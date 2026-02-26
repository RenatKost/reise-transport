import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowRight, Users, Wifi, Wind, Accessibility } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { FLEET_CATEGORIES } from '@/types/vehicle';

export const metadata: Metadata = {
  title: 'Fuhrpark — Unsere Fahrzeuge',
  description: 'Unser moderner Fuhrpark: Kleinbusse, Minibusse und Reisebusse mit 4 bis 78 Plätzen. Klimatisiert, komfortabel und sicher.',
};

const FEATURES = [
  { icon: Wind, label: 'Klimaanlage' },
  { icon: Wifi, label: 'WLAN' },
  { icon: Accessibility, label: 'Komfortsitze' },
  { icon: Users, label: 'Erfahrene Fahrer' },
];

export default function FleetPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-primary py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-5xl font-bold text-white mb-4">Unser Fuhrpark</h1>
          <p className="text-lg text-white/80 max-w-2xl mx-auto">
            Moderne, sichere und komfortable Fahrzeuge für jede Gruppengröße — vom Kleinbus bis zum Großbus.
          </p>
        </div>
      </section>

      {/* Features */}
      <section className="bg-white border-b border-border py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {FEATURES.map((f) => (
              <div key={f.label} className="flex flex-col items-center gap-2">
                <f.icon className="w-6 h-6 text-accent" />
                <span className="text-sm font-medium text-text">{f.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Fleet Grid */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {FLEET_CATEGORIES.map((cat) => (
              <Link key={cat.slug} href={`/fuhrpark/${cat.slug}`}>
                <Card hover className="h-full">
                  <div className="w-full h-48 bg-background rounded-lg flex items-center justify-center text-7xl mb-6">
                    🚌
                  </div>
                  <h2 className="text-2xl font-bold text-text mb-1">{cat.name}</h2>
                  <p className="text-accent font-semibold mb-3">{cat.seatsRange}</p>
                  <p className="text-text-muted mb-4">{cat.shortDesc}</p>
                  <Button variant="outline" size="sm">
                    Details ansehen <ArrowRight className="w-4 h-4" />
                  </Button>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-primary">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Nicht sicher, welches Fahrzeug passt?</h2>
          <p className="text-white/80 mb-8">
            Geben Sie einfach die Anzahl der Passagiere in unserem Rechner ein — wir schlagen das passende Fahrzeug vor.
          </p>
          <Link href="/#calculator">
            <Button variant="accent" size="lg">Jetzt berechnen</Button>
          </Link>
        </div>
      </section>
    </>
  );
}
