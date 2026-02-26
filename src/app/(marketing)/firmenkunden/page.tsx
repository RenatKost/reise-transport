import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { Building2, CalendarDays, MapPin, Users, Shield, CheckCircle, Star } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';

export const metadata: Metadata = {
  title: 'Firmenkunden — Geschäftsreisen & Events',
  description: 'Professionelle Transportlösungen für Unternehmen: Messefahrten, Firmenevents, Shuttle-Service und Geschäftsreisen.',
};

const SERVICES = [
  {
    icon: CalendarDays,
    title: 'Messefahrten',
    description: 'Zuverlässiger Shuttle-Service zu allen großen Messen in Frankfurt, Hannover, München und ganz Deutschland.',
  },
  {
    icon: Building2,
    title: 'Firmenevents',
    description: 'Betriebsausflüge, Weihnachtsfeiern, Teambuilding — wir organisieren den Transport für Ihre Veranstaltung.',
  },
  {
    icon: Users,
    title: 'Shuttle-Service',
    description: 'Regelmäßiger Mitarbeitertransport, Hotel-Shuttle und Werksverkehr für Ihr Unternehmen.',
  },
  {
    icon: MapPin,
    title: 'Geschäftsreisen',
    description: 'Komfortable Gruppentransfers für Konferenzen, Meetings und Business-Trips in ganz Europa.',
  },
];

const BENEFITS = [
  'Fester Ansprechpartner für Ihr Unternehmen',
  'Flexible Buchung und Stornierung',
  'EU-lizenziert und vollversichert',
  'Individuelle Angebotsgestaltung',
  'Regelmäßige Rahmenverträge möglich',
  'mehrsprachige, erfahrene Fahrer',
  'Pünktlichkeitsgarantie',
  'Abrechnung auf Rechnung möglich',
];

export default function CorporatePage() {
  return (
    <>
      <section className="bg-primary py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full text-sm font-medium text-white/80 mb-6">
            <Building2 className="w-4 h-4 text-accent" /> B2B-Transportlösungen
          </div>
          <h1 className="text-4xl lg:text-5xl font-bold text-white mb-4">Für Firmenkunden</h1>
          <p className="text-lg text-white/80 max-w-2xl mx-auto">
            Professionelle Transportlösungen für Unternehmen. Zuverlässig, pünktlich und zu attraktiven Konditionen.
          </p>
        </div>
      </section>

      {/* Services */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-text mb-12 text-center">Unsere B2B-Leistungen</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {SERVICES.map((service) => (
              <Card key={service.title} hover className="flex gap-4">
                <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center flex-shrink-0">
                  <service.icon className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-text mb-2">{service.title}</h3>
                  <p className="text-text-muted">{service.description}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-text mb-6">Ihre Vorteile als Firmenkunde</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {BENEFITS.map((benefit) => (
                  <div key={benefit} className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                    <span className="text-text-muted text-sm">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>
            <Card className="bg-background border-0">
              <div className="flex items-center gap-2 mb-4">
                <Shield className="w-6 h-6 text-primary" />
                <h3 className="text-xl font-bold text-text">Vertrauen Sie auf uns</h3>
              </div>
              <p className="text-text-muted mb-4">
                Als EU-lizenzierter Transportdienstleister bieten wir Ihnen höchste Sicherheitsstandards, umfassenden Versicherungsschutz und geprüfte Fahrer.
              </p>
              <div className="flex items-center gap-1 text-accent mb-4">
                <Star className="w-4 h-4 fill-current" />
                <Star className="w-4 h-4 fill-current" />
                <Star className="w-4 h-4 fill-current" />
                <Star className="w-4 h-4 fill-current" />
                <Star className="w-4 h-4 fill-current" />
                <span className="text-sm text-text-muted ml-2">von Firmenkunden bewertet</span>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-primary">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Maßgeschneiderte Lösung für Ihr Unternehmen</h2>
          <p className="text-white/80 mb-8">
            Kontaktieren Sie uns für ein individuelles Angebot — wir erstellen Ihnen eine maßgeschneiderte Transportlösung.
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
