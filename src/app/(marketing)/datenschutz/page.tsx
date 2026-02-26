import React from 'react';
import type { Metadata } from 'next';
import { SITE_CONFIG } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'Datenschutzerklärung',
  description: 'Datenschutzerklärung der Reise Transport GmbH gemäß DSGVO.',
};

export default function DatenschutzPage() {
  return (
    <>
      <section className="bg-primary py-12 lg:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl lg:text-4xl font-bold text-white">Datenschutzerklärung</h1>
        </div>
      </section>

      <section className="py-12 lg:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 prose prose-lg max-w-none">
          <h2>1. Datenschutz auf einen Blick</h2>

          <h3>Allgemeine Hinweise</h3>
          <p>
            Die folgenden Hinweise geben einen einfachen Überblick darüber, was mit Ihren
            personenbezogenen Daten passiert, wenn Sie diese Website besuchen. Personenbezogene Daten
            sind alle Daten, mit denen Sie persönlich identifiziert werden können.
          </p>

          <h3>Datenerfassung auf dieser Website</h3>
          <p>
            <strong>Wer ist verantwortlich für die Datenerfassung auf dieser Website?</strong><br />
            Die Datenverarbeitung auf dieser Website erfolgt durch den Websitebetreiber:<br />
            {SITE_CONFIG.fullName}<br />
            {SITE_CONFIG.address.street}, {SITE_CONFIG.address.zip} {SITE_CONFIG.address.city}<br />
            E-Mail: {SITE_CONFIG.email}<br />
            Telefon: {SITE_CONFIG.phone}
          </p>

          <h2>2. Hosting</h2>
          <p>
            Wir hosten die Inhalte unserer Website bei einem Hosting-Anbieter innerhalb der
            Europäischen Union. Beim Besuch unserer Website werden automatisch durch den
            Hosting-Provider Informationen erfasst (Server-Logfiles). Diese umfassen: Browsertyp und
            -version, Betriebssystem, Referrer URL, Hostname des zugreifenden Rechners, Uhrzeit der
            Serveranfrage und die IP-Adresse.
          </p>

          <h2>3. Allgemeine Hinweise und Pflichtinformationen</h2>

          <h3>Datenschutz</h3>
          <p>
            Wir nehmen den Schutz Ihrer persönlichen Daten sehr ernst. Wir behandeln Ihre
            personenbezogenen Daten vertraulich und entsprechend der gesetzlichen
            Datenschutzvorschriften sowie dieser Datenschutzerklärung.
          </p>

          <h3>Hinweis zur verantwortlichen Stelle</h3>
          <p>
            Die verantwortliche Stelle für die Datenverarbeitung ist:<br />
            {SITE_CONFIG.fullName}<br />
            {SITE_CONFIG.address.street}<br />
            {SITE_CONFIG.address.zip} {SITE_CONFIG.address.city}<br />
            E-Mail: {SITE_CONFIG.email}
          </p>

          <h2>4. Datenerfassung auf dieser Website</h2>

          <h3>Cookies</h3>
          <p>
            Unsere Website verwendet Cookies. Cookies sind kleine Textdateien, die auf Ihrem
            Endgerät abgelegt werden. Wir setzen ausschließlich technisch notwendige Cookies ein,
            sofern Sie keine weiteren Cookies akzeptiert haben. Über unseren Cookie-Banner können Sie
            selbst entscheiden, welche Cookie-Kategorien Sie zulassen möchten.
          </p>
          <p>
            <strong>Notwendige Cookies:</strong> Diese Cookies sind für die Grundfunktionen der
            Website erforderlich und können nicht deaktiviert werden.<br />
            <strong>Analyse-Cookies:</strong> Werden nur mit Ihrer ausdrücklichen Einwilligung
            gesetzt.<br />
            <strong>Marketing-Cookies:</strong> Werden nur mit Ihrer ausdrücklichen Einwilligung
            gesetzt.
          </p>

          <h3>Kontaktformular</h3>
          <p>
            Wenn Sie uns über das Kontaktformular Anfragen zukommen lassen, werden Ihre Angaben
            einschließlich der von Ihnen angegebenen Kontaktdaten zwecks Bearbeitung der Anfrage bei
            uns gespeichert. Diese Daten geben wir nicht ohne Ihre Einwilligung weiter.
          </p>
          <p>
            Rechtsgrundlage: Art. 6 Abs. 1 lit. b DSGVO (vorvertragliche Maßnahmen) sowie Art. 6
            Abs. 1 lit. f DSGVO (unser berechtigtes Interesse an der Beantwortung Ihrer Anfrage).
          </p>

          <h3>Buchungsformular (Rechner)</h3>
          <p>
            Bei der Nutzung unseres Online-Rechners werden die eingegebenen Reisedaten (Route,
            Datum, Passagieranzahl, Fahrzeugwunsch) sowie Ihre Kontaktdaten (Name, E-Mail, Telefon)
            erhoben. Diese Daten werden ausschließlich zur Erstellung eines Angebots und zur
            Kommunikation mit Ihnen verwendet.
          </p>

          <h2>5. WhatsApp-Kommunikation</h2>
          <p>
            Wir bieten Ihnen die Möglichkeit, uns über WhatsApp (Meta Platforms Ireland Limited) zu
            kontaktieren. Bitte beachten Sie, dass bei der Nutzung von WhatsApp Daten an die Server
            von Meta übermittelt werden, die sich teilweise außerhalb der EU befinden.
          </p>
          <p>
            Meta verarbeitet Ihre Daten gemäß der eigenen Datenschutzrichtlinie. Durch die Nutzung
            der WhatsApp-Kontaktfunktion stimmen Sie dieser Datenübermittlung zu. Alternativ können
            Sie uns jederzeit über E-Mail oder Telefon kontaktieren.
          </p>

          <h2>6. E-Mail-Versand</h2>
          <p>
            Für den Versand von E-Mail-Benachrichtigungen nutzen wir den Dienst Resend. Bei der
            Nutzung werden Ihre E-Mail-Adresse und der Nachrichteninhalt an Resend übermittelt. Die
            Verarbeitung erfolgt auf Grundlage unseres berechtigten Interesses gemäß Art. 6 Abs. 1
            lit. f DSGVO.
          </p>

          <h2>7. Ihre Rechte</h2>
          <p>Sie haben jederzeit das Recht:</p>
          <ul>
            <li>Auskunft über Ihre gespeicherten Daten zu erhalten (Art. 15 DSGVO)</li>
            <li>Berichtigung unrichtiger Daten zu verlangen (Art. 16 DSGVO)</li>
            <li>Löschung Ihrer Daten zu verlangen (Art. 17 DSGVO)</li>
            <li>Einschränkung der Verarbeitung zu verlangen (Art. 18 DSGVO)</li>
            <li>Datenübertragbarkeit zu verlangen (Art. 20 DSGVO)</li>
            <li>Widerspruch gegen die Verarbeitung einzulegen (Art. 21 DSGVO)</li>
            <li>Eine erteilte Einwilligung jederzeit zu widerrufen (Art. 7 Abs. 3 DSGVO)</li>
          </ul>
          <p>
            Wenden Sie sich dazu an: {SITE_CONFIG.email}
          </p>

          <h2>8. Beschwerderecht bei der Aufsichtsbehörde</h2>
          <p>
            Sollten Sie der Ansicht sein, dass die Verarbeitung Ihrer Daten gegen die DSGVO
            verstößt, haben Sie das Recht, sich bei einer Datenschutzaufsichtsbehörde zu beschweren.
          </p>
          <p>
            Zuständige Aufsichtsbehörde in Hessen:<br />
            Der Hessische Beauftragte für Datenschutz und Informationsfreiheit<br />
            Postfach 3163, 65021 Wiesbaden<br />
            <a href="https://datenschutz.hessen.de" target="_blank" rel="noopener noreferrer">
              https://datenschutz.hessen.de
            </a>
          </p>

          <h2>9. SSL/TLS-Verschlüsselung</h2>
          <p>
            Diese Seite nutzt aus Sicherheitsgründen und zum Schutz der Übertragung vertraulicher
            Inhalte eine SSL- bzw. TLS-Verschlüsselung. Sie erkennen eine verschlüsselte Verbindung
            an dem Schloss-Symbol in der Adresszeile Ihres Browsers.
          </p>

          <p className="text-sm text-text-muted mt-8">
            Stand: Februar 2026
          </p>
        </div>
      </section>
    </>
  );
}
