'use client';

import React from 'react';
import { Accordion } from '@/components/ui/Accordion';
import { HelpCircle } from 'lucide-react';

const FAQ_ITEMS = [
  {
    title: 'Wie kann ich einen Bus buchen?',
    content: 'Nutzen Sie unseren Online-Rechner auf der Startseite, um ein unverbindliches Angebot zu erhalten. Alternativ können Sie uns über WhatsApp, E-Mail oder Telefon kontaktieren. Wir erstellen Ihnen innerhalb von 24 Stunden ein individuelles Angebot.',
  },
  {
    title: 'Welche Fahrzeuggrößen stehen zur Verfügung?',
    content: 'Unser Fuhrpark umfasst Kleinbusse (4–8 Plätze), Minibusse (15–18 Plätze), Reisebusse (49–63 Plätze) und Großbusse (65–78 Plätze). Alle Fahrzeuge sind modern, klimatisiert und regelmäßig gewartet.',
  },
  {
    title: 'Wie weit im Voraus muss ich buchen?',
    content: 'Wir empfehlen, mindestens 2–4 Wochen im Voraus zu buchen, besonders für größere Fahrzeuge und in der Hauptsaison. Für kurzfristige Anfragen kontaktieren Sie uns direkt — wir versuchen immer, eine Lösung zu finden.',
  },
  {
    title: 'Was kostet eine Busreise?',
    content: 'Der Preis hängt von der Entfernung, der Fahrzeuggröße, der Reisedauer und dem gewünschten Service ab. Nutzen Sie unseren Online-Rechner für eine erste Schätzung. Das genaue Angebot erhalten Sie nach Ihrer Anfrage.',
  },
  {
    title: 'Sind die Fahrzeuge versichert?',
    content: 'Ja, alle unsere Fahrzeuge sind vollversichert. Wir verfügen über eine umfassende Haftpflicht- und Insassenversicherung. Zudem sind alle Fahrzeuge TÜV-geprüft und werden regelmäßig gewartet.',
  },
  {
    title: 'Kann ich die Buchung stornieren?',
    content: 'Ja, Stornierungen sind möglich. Die genauen Stornierungsbedingungen hängen vom Zeitpunkt und der Art der Buchung ab. Bei Stornierung mehr als 14 Tage vor der Reise fallen in der Regel keine Kosten an. Details finden Sie in unseren AGB.',
  },
  {
    title: 'Fahren Sie auch ins Ausland?',
    content: 'Ja! Als EU-lizenzierter Transportdienstleister bieten wir Reisen in ganz Europa an. Beliebte Ziele sind Frankreich, Niederlande, Belgien, Schweiz, Österreich, Tschechien und viele weitere Länder.',
  },
  {
    title: 'Sind die Busse barrierefrei?',
    content: 'Einige unserer Fahrzeuge verfügen über barrierefreie Ausstattung. Bitte teilen Sie uns Ihre Anforderungen bei der Buchung mit, damit wir das passende Fahrzeug für Sie bereitstellen können.',
  },
  {
    title: 'Welche Zahlungsmethoden akzeptieren Sie?',
    content: 'Wir akzeptieren Überweisung, Kreditkarten und für Firmenkunden auch Zahlung auf Rechnung. Die Zahlungsdetails werden im Angebot vereinbart.',
  },
  {
    title: 'Kann ich einen Fahrer für mehrere Tage buchen?',
    content: 'Ja, mehrtägige Buchungen sind möglich. Wir bieten Rundreisen, Mehrtagesexkursionen und langfristige Shuttle-Services an. Kontaktieren Sie uns für ein individuelles Angebot.',
  },
  {
    title: 'Stellt Reise Transport eine Rechnung aus?',
    content: 'Ja, für jede Buchung erhalten Sie eine ordnungsgemäße Rechnung mit ausgewiesener Mehrwertsteuer. Firmenkunden können auch Sammelrechnungen vereinbaren.',
  },
  {
    title: 'Wie erreiche ich den Kundenservice?',
    content: 'Sie erreichen uns über WhatsApp (die grüne Schaltfläche unten rechts), per E-Mail an info@reise-transport.de oder telefonisch. Unser Team antwortet in der Regel innerhalb weniger Stunden.',
  },
];

export default function FAQPage() {
  return (
    <>
      <section className="bg-primary py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-5xl font-bold text-white mb-4">Häufige Fragen</h1>
          <p className="text-lg text-white/80 max-w-2xl mx-auto">
            Antworten auf die am häufigsten gestellten Fragen zu unseren Busreisen und Transfers.
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <Accordion items={FAQ_ITEMS} />
        </div>
      </section>

      {/* JSON-LD for FAQ */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: FAQ_ITEMS.map((item) => ({
              '@type': 'Question',
              name: item.title,
              acceptedAnswer: {
                '@type': 'Answer',
                text: item.content,
              },
            })),
          }),
        }}
      />
    </>
  );
}
