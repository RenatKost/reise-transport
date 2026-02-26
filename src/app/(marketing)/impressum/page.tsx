import React from 'react';
import type { Metadata } from 'next';
import { SITE_CONFIG } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'Impressum',
  description: 'Impressum der Reise Transport GmbH gemäß § 5 TMG.',
};

export default function ImpressumPage() {
  return (
    <>
      <section className="bg-primary py-12 lg:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl lg:text-4xl font-bold text-white">Impressum</h1>
        </div>
      </section>

      <section className="py-12 lg:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 prose prose-lg max-w-none">
          <h2>Angaben gemäß § 5 TMG</h2>
          <p>
            <strong>{SITE_CONFIG.fullName}</strong><br />
            {SITE_CONFIG.address.street}<br />
            {SITE_CONFIG.address.zip} {SITE_CONFIG.address.city}<br />
            {SITE_CONFIG.address.country}
          </p>

          <h2>Vertreten durch</h2>
          <p>Geschäftsführer: [Name des Geschäftsführers]</p>

          <h2>Kontakt</h2>
          <p>
            Telefon: {SITE_CONFIG.phone}<br />
            E-Mail: {SITE_CONFIG.email}
          </p>

          <h2>Registereintrag</h2>
          <p>
            Eintragung im Handelsregister.<br />
            Registergericht: Amtsgericht Frankfurt am Main<br />
            Registernummer: HRB [XXXXXX]
          </p>

          <h2>Umsatzsteuer-ID</h2>
          <p>
            Umsatzsteuer-Identifikationsnummer gemäß § 27 a Umsatzsteuergesetz:<br />
            DE [XXXXXXXXX]
          </p>

          <h2>EU-Lizenz für Personenbeförderung</h2>
          <p>
            {SITE_CONFIG.fullName} verfügt über die Gemeinschaftslizenz für den
            grenzüberschreitenden Personenverkehr gemäß Verordnung (EG) Nr. 1073/2009.<br />
            Lizenz-Nr.: [Lizenznummer]<br />
            Ausstellende Behörde: [Behörde]
          </p>

          <h2>Verantwortlich für den Inhalt nach § 55 Abs. 2 RStV</h2>
          <p>
            [Name des Verantwortlichen]<br />
            {SITE_CONFIG.address.street}<br />
            {SITE_CONFIG.address.zip} {SITE_CONFIG.address.city}
          </p>

          <h2>Streitschlichtung</h2>
          <p>
            Die Europäische Kommission stellt eine Plattform zur Online-Streitbeilegung (OS) bereit:{' '}
            <a href="https://ec.europa.eu/consumers/odr" target="_blank" rel="noopener noreferrer">
              https://ec.europa.eu/consumers/odr
            </a>
            .<br />
            Unsere E-Mail-Adresse finden Sie oben im Impressum.
          </p>
          <p>
            Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer
            Verbraucherschlichtungsstelle teilzunehmen.
          </p>

          <h2>Haftung für Inhalte</h2>
          <p>
            Als Diensteanbieter sind wir gemäß § 7 Abs.1 TMG für eigene Inhalte auf diesen Seiten
            nach den allgemeinen Gesetzen verantwortlich. Nach §§ 8 bis 10 TMG sind wir als
            Diensteanbieter jedoch nicht verpflichtet, übermittelte oder gespeicherte fremde
            Informationen zu überwachen oder nach Umständen zu forschen, die auf eine rechtswidrige
            Tätigkeit hinweisen.
          </p>

          <h2>Haftung für Links</h2>
          <p>
            Unser Angebot enthält Links zu externen Websites Dritter, auf deren Inhalte wir keinen
            Einfluss haben. Deshalb können wir für diese fremden Inhalte auch keine Gewähr übernehmen.
          </p>

          <h2>Urheberrecht</h2>
          <p>
            Die durch die Seitenbetreiber erstellten Inhalte und Werke auf diesen Seiten unterliegen
            dem deutschen Urheberrecht. Die Vervielfältigung, Bearbeitung, Verbreitung und jede Art
            der Verwertung außerhalb der Grenzen des Urheberrechtes bedürfen der schriftlichen
            Zustimmung des jeweiligen Autors bzw. Erstellers.
          </p>
        </div>
      </section>
    </>
  );
}
