import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { WhatsAppButton } from '@/components/whatsapp/WhatsAppButton';
import { CookieBanner } from '@/components/cookie-banner/CookieBanner';

const inter = Inter({
  subsets: ['latin', 'latin-ext'],
  variable: '--font-inter',
});

export const metadata: Metadata = {
  title: {
    default: 'Reise — Busreisen & Transfers in Europa',
    template: '%s | Reise Transport',
  },
  description:
    'Zuverlässige Busreisen, Transfers und Touren in Europa. Kleinbusse, Minibusse und Reisebusse ab Frankfurt. Jetzt Angebot anfordern!',
  keywords: [
    'Busreisen',
    'Transfer',
    'Bustransfer',
    'Reisebus mieten',
    'Minibus mieten',
    'Frankfurt',
    'Europa',
    'Gruppenreise',
    'Firmenfahrt',
  ],
  authors: [{ name: 'Reise Transport GmbH' }],
  openGraph: {
    type: 'website',
    locale: 'de_DE',
    siteName: 'Reise Transport',
    title: 'Reise — Busreisen & Transfers in Europa',
    description: 'Zuverlässige Busreisen, Transfers und Touren in Europa. Jetzt Angebot anfordern!',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de">
      <body className={`${inter.variable} font-sans antialiased`}>
        <Header />
        <main>{children}</main>
        <Footer />
        <WhatsAppButton />
        <CookieBanner />
      </body>
    </html>
  );
}
