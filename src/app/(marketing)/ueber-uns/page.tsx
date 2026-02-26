import React from 'react';
import type { Metadata } from 'next';
import { Shield, Award, Users, Clock, MapPin, Heart } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { SITE_CONFIG } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'Über uns — Reise Transport',
  description: 'Erfahren Sie mehr über Reise Transport: EU-lizenzierter Busreisedienst aus Frankfurt am Main. Zuverlässig, sicher, professionell.',
};

const VALUES = [
  { icon: Shield, title: 'Sicherheit', text: 'EU-Lizenz, TÜV-geprüfte Fahrzeuge, umfassender Versicherungsschutz.' },
  { icon: Award, title: 'Qualität', text: 'Höchste Standards bei Fahrzeugen, Fahrern und Kundenservice.' },
  { icon: Clock, title: 'Pünktlichkeit', text: 'Wir wissen, dass Ihre Zeit wertvoll ist. Pünktlichkeit ist unser Versprechen.' },
  { icon: Heart, title: 'Kundennähe', text: 'Persönliche Beratung, individuelle Lösungen, schnelle Reaktionszeiten.' },
];

export default function AboutPage() {
  return (
    <>
      <section className="bg-primary py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-5xl font-bold text-white mb-4">Über uns</h1>
          <p className="text-lg text-white/80 max-w-2xl mx-auto">
            {SITE_CONFIG.fullName} — Ihr verlässlicher Partner für Busreisen und Transfers in Europa.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="py-16 lg:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-text mb-6">Unsere Geschichte</h2>
          <div className="prose prose-lg text-text-muted space-y-4">
            <p>
              Reise Transport wurde mit einer klaren Vision gegründet: Busreisen in Europa einfach, sicher und komfortabel zu machen.
              Als EU-lizenzierter Transportdienstleister mit Sitz in Frankfurt am Main verbinden wir deutsche Zuverlässigkeit mit
              europäischer Leidenschaft für Reisen.
            </p>
            <p>
              Von kleinen Gruppenfahrten bis hin zu großen Firmenveranstaltungen — wir bieten maßgeschneiderte Transportlösungen
              für jedes Bedürfnis. Unser moderner Fuhrpark umfasst Fahrzeuge von 4 bis 78 Plätzen, die regelmäßig gewartet und
              auf höchste Sicherheitsstandards geprüft werden.
            </p>
            <p>
              Was uns auszeichnet: persönlicher Service, transparente Preise und die Fähigkeit, schnell und flexibel auf die
              Bedürfnisse unserer Kunden zu reagieren. Ob Flughafentransfer, Messefahrt oder Städtereise — bei uns sind Sie in guten Händen.
            </p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-text mb-12 text-center">Unsere Werte</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {VALUES.map((v) => (
              <Card key={v.title} className="text-center">
                <div className="w-14 h-14 bg-accent/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <v.icon className="w-7 h-7 text-accent" />
                </div>
                <h3 className="text-lg font-bold text-text mb-2">{v.title}</h3>
                <p className="text-sm text-text-muted">{v.text}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 lg:py-24 bg-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: '100+', label: 'Zufriedene Kunden' },
              { value: '15+', label: 'Länder bedient' },
              { value: '4–78', label: 'Plätze verfügbar' },
              { value: '24h', label: 'Antwortzeit' },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="text-4xl font-bold text-accent mb-2">{stat.value}</p>
                <p className="text-white/70 text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* License */}
      <section className="py-16 lg:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-3 bg-accent/10 px-6 py-3 rounded-xl mb-6">
            <Shield className="w-6 h-6 text-accent" />
            <span className="font-bold text-text">EU-Lizenz für Personenbeförderung</span>
          </div>
          <p className="text-text-muted max-w-2xl mx-auto">
            {SITE_CONFIG.fullName} verfügt über die erforderliche EU-Gemeinschaftslizenz für den grenzüberschreitenden
            Personenverkehr. Alle Fahrzeuge sind vollversichert und regelmäßig TÜV-geprüft. Unsere Fahrer besitzen einen
            gültigen Personenbeförderungsschein.
          </p>
        </div>
      </section>
    </>
  );
}
