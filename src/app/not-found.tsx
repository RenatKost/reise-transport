import React from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { Home } from 'lucide-react';

export default function NotFound() {
  return (
    <section className="min-h-[60vh] flex items-center justify-center py-16">
      <div className="text-center px-4">
        <p className="text-8xl font-bold text-primary/20 mb-4">404</p>
        <h1 className="text-3xl font-bold text-text mb-4">Seite nicht gefunden</h1>
        <p className="text-text-muted mb-8 max-w-md mx-auto">
          Die von Ihnen gesuchte Seite existiert leider nicht oder wurde verschoben.
        </p>
        <Link href="/">
          <Button variant="accent">
            <Home className="w-4 h-4" />
            Zur Startseite
          </Button>
        </Link>
      </div>
    </section>
  );
}
