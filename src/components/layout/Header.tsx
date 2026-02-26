'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Menu, X, Bus, Phone } from 'lucide-react';
import { NAV_LINKS, SITE_CONFIG } from '@/lib/constants';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/cn';

export function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center group-hover:bg-primary-light transition-colors">
              <Bus className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-bold text-primary">
              {SITE_CONFIG.name}
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="px-4 py-2 text-sm font-medium text-text-muted hover:text-primary rounded-lg hover:bg-primary/5 transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <a href={`tel:${SITE_CONFIG.phone}`} className="flex items-center gap-2 text-sm text-text-muted hover:text-primary transition-colors">
              <Phone className="w-4 h-4" />
              {SITE_CONFIG.phone}
            </a>
            <Link href="/#calculator">
              <Button variant="accent" size="sm">
                Angebot anfordern
              </Button>
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 rounded-lg text-text-muted hover:text-primary hover:bg-primary/5 transition-colors"
            aria-label="Menü"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={cn(
          'lg:hidden fixed inset-x-0 top-16 bg-white border-b border-border shadow-lg transition-all duration-300 z-40',
          isOpen ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4 pointer-events-none'
        )}
      >
        <nav className="max-w-7xl mx-auto px-4 py-4 space-y-1">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="block px-4 py-3 text-base font-medium text-text-muted hover:text-primary rounded-lg hover:bg-primary/5 transition-colors"
            >
              {link.label}
            </Link>
          ))}
          <div className="pt-3 border-t border-border">
            <Link href="/#calculator" onClick={() => setIsOpen(false)}>
              <Button variant="accent" size="md" className="w-full">
                Angebot anfordern
              </Button>
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
}
