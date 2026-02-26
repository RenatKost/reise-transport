import React from 'react';
import Link from 'next/link';
import { Shield, Clock, Bus, Award, MapPin, ArrowRight, Star, Phone } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { FLEET_CATEGORIES } from '@/types/vehicle';
import { POPULAR_ROUTES } from '@/types/route';
import StepCalculator from '@/components/calculator/StepCalculator';

export default function HomePage() {
  return (
    <>
      {/* Hero + Calculator */}
      <section className="relative bg-primary overflow-hidden">
        {/* Background pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: 'radial-gradient(circle at 25% 50%, rgba(255,255,255,0.15) 0%, transparent 50%), radial-gradient(circle at 75% 50%, rgba(34,197,94,0.1) 0%, transparent 50%)',
          }} />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left: Text */}
            <div className="text-white">
              <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-medium mb-6">
                <Shield className="w-4 h-4 text-accent" />
                EU-lizenzierter Transportdienstleister
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
                Busreisen &<br />
                <span className="text-accent">Transfers</span> in Europa
              </h1>
              <p className="text-lg text-white/80 mb-8 max-w-lg">
                Zuverlässige Busreisen, Flughafentransfers und Gruppenfahrten ab Frankfurt.
                Vom Kleinbus bis zum Großbus — wir bringen Sie sicher ans Ziel.
              </p>
              <div className="flex flex-wrap gap-6 text-sm text-white/70">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-accent" />
                  Angebot in 24h
                </div>
                <div className="flex items-center gap-2">
                  <Bus className="w-4 h-4 text-accent" />
                  4–78 Plätze
                </div>
                <div className="flex items-center gap-2">
                  <Star className="w-4 h-4 text-accent" />
                  100+ zufriedene Kunden
                </div>
              </div>
            </div>

            {/* Right: Calculator */}
            <div>
              <StepCalculator />
            </div>
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="bg-white border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { icon: Shield, label: 'EU-Lizenz', desc: 'Zertifiziert & versichert' },
              { icon: Clock, label: 'Schnell', desc: 'Angebot in 24 Stunden' },
              { icon: Award, label: 'Qualität', desc: 'Deutscher Servicestandard' },
              { icon: Phone, label: 'Erreichbar', desc: 'WhatsApp & Telefon' },
            ].map((badge) => (
              <div key={badge.label} className="flex flex-col items-center">
                <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center mb-3">
                  <badge.icon className="w-6 h-6 text-accent" />
                </div>
                <p className="font-bold text-text text-sm">{badge.label}</p>
                <p className="text-xs text-text-muted">{badge.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Reise */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-text mb-4">Warum Reise?</h2>
            <p className="text-text-muted max-w-2xl mx-auto">
              Wir verbinden deutsche Zuverlässigkeit mit komfortablem Service — für Ihre perfekte Reise.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: '🛡️',
                title: 'Sicherheit',
                text: 'Alle Fahrzeuge sind vollversichert und regelmäßig gewartet. EU-Lizenz und TÜV-geprüft.',
              },
              {
                icon: '💰',
                title: 'Faire Preise',
                text: 'Transparente Preisgestaltung ohne versteckte Kosten. Kostenloses Angebot innerhalb von 24 Stunden.',
              },
              {
                icon: '🚌',
                title: 'Moderner Fuhrpark',
                text: 'Vom Kleinbus bis zum Großbus — klimatisiert, mit WLAN und Komfortsitzen.',
              },
              {
                icon: '🌍',
                title: 'Europaweit',
                text: 'Transfers und Reisen in ganz Europa. Ab Frankfurt und Umgebung (200 km Radius).',
              },
            ].map((item) => (
              <Card key={item.title} hover>
                <div className="text-4xl mb-4">{item.icon}</div>
                <h3 className="text-lg font-bold text-text mb-2">{item.title}</h3>
                <p className="text-sm text-text-muted leading-relaxed">{item.text}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Fleet Preview */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-12">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold text-text mb-4">Unser Fuhrpark</h2>
              <p className="text-text-muted max-w-xl">
                Von der kleinen Gruppe bis zur Großveranstaltung — wir haben das passende Fahrzeug.
              </p>
            </div>
            <Link href="/fuhrpark" className="hidden md:inline-flex items-center gap-2 text-primary font-semibold hover:text-accent transition-colors">
              Alle Fahrzeuge <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {FLEET_CATEGORIES.map((cat) => (
              <Link key={cat.slug} href={`/fuhrpark/${cat.slug}`}>
                <Card hover className="h-full">
                  <div className="w-full h-40 bg-background rounded-lg flex items-center justify-center text-6xl mb-4">
                    🚌
                  </div>
                  <h3 className="text-lg font-bold text-text">{cat.name}</h3>
                  <p className="text-accent font-semibold text-sm mb-2">{cat.seatsRange}</p>
                  <p className="text-sm text-text-muted">{cat.shortDesc}</p>
                </Card>
              </Link>
            ))}
          </div>

          <div className="md:hidden mt-8 text-center">
            <Link href="/fuhrpark">
              <Button variant="outline">
                Alle Fahrzeuge ansehen <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Popular Routes */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-12">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold text-text mb-4">Beliebte Routen</h2>
              <p className="text-text-muted max-w-xl">
                Häufig gebuchte Strecken ab Frankfurt am Main und Umgebung.
              </p>
            </div>
            <Link href="/routen" className="hidden md:inline-flex items-center gap-2 text-primary font-semibold hover:text-accent transition-colors">
              Alle Routen <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {POPULAR_ROUTES.slice(0, 6).map((route) => (
              <Link key={route.slug} href={`/routen/${route.slug}`}>
                <Card hover className="h-full">
                  <div className="flex items-center gap-2 mb-3">
                    <MapPin className="w-4 h-4 text-accent" />
                    <span className="text-sm font-medium text-primary">
                      {route.origin} → {route.destination}
                    </span>
                  </div>
                  <div className="flex items-center gap-4 text-sm text-text-muted mb-3">
                    <span>{route.distance} km</span>
                    <span>•</span>
                    <span>{route.duration}</span>
                  </div>
                  <p className="text-sm text-text-muted line-clamp-2">{route.description}</p>
                </Card>
              </Link>
            ))}
          </div>

          <div className="md:hidden mt-8 text-center">
            <Link href="/routen">
              <Button variant="outline">
                Alle Routen ansehen <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 lg:py-24 bg-primary">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
            Bereit für Ihre nächste Reise?
          </h2>
          <p className="text-lg text-white/80 mb-8 max-w-2xl mx-auto">
            Fordern Sie jetzt ein kostenloses Angebot an — unverbindlich und innerhalb von 24 Stunden.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/#calculator">
              <Button variant="accent" size="lg">
                Jetzt Angebot anfordern
              </Button>
            </Link>
            <Link href="/kontakt">
              <Button variant="white" size="lg">
                <Phone className="w-5 h-5" />
                Kontakt aufnehmen
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
