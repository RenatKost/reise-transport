'use client';

import React, { useState, useEffect } from 'react';
import Cookies from 'js-cookie';
import { Shield, Settings, X } from 'lucide-react';
import { Button } from '@/components/ui/Button';

const CONSENT_COOKIE = 'reise_cookie_consent';

interface ConsentState {
  essential: boolean;
  analytics: boolean;
  marketing: boolean;
}

function getStoredConsent(): ConsentState | null {
  const stored = Cookies.get(CONSENT_COOKIE);
  if (!stored) return null;
  try {
    return JSON.parse(stored);
  } catch {
    return null;
  }
}

function storeConsent(consent: ConsentState) {
  Cookies.set(CONSENT_COOKIE, JSON.stringify(consent), { expires: 365 });
}

export function CookieBanner() {
  const [visible, setVisible] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [consent, setConsent] = useState<ConsentState>({
    essential: true,
    analytics: false,
    marketing: false,
  });

  useEffect(() => {
    const stored = getStoredConsent();
    if (!stored) {
      setVisible(true);
    } else {
      setConsent(stored);
    }

    // Listen for cookie settings trigger from footer
    const trigger = document.getElementById('cookie-settings-trigger');
    if (trigger) {
      trigger.addEventListener('click', () => {
        setVisible(true);
        setShowSettings(true);
      });
    }
  }, []);

  const handleAcceptAll = () => {
    const newConsent = { essential: true, analytics: true, marketing: true };
    setConsent(newConsent);
    storeConsent(newConsent);
    setVisible(false);
  };

  const handleRejectAll = () => {
    const newConsent = { essential: true, analytics: false, marketing: false };
    setConsent(newConsent);
    storeConsent(newConsent);
    setVisible(false);
  };

  const handleSaveSettings = () => {
    storeConsent(consent);
    setVisible(false);
    setShowSettings(false);
  };

  if (!visible) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-end justify-center p-4 sm:p-6">
      {/* Overlay */}
      <div className="fixed inset-0 bg-black/30 backdrop-blur-sm" />

      {/* Banner */}
      <div className="relative bg-white rounded-2xl shadow-2xl max-w-2xl w-full p-6 sm:p-8 animate-in slide-in-from-bottom">
        <div className="flex items-start gap-4 mb-4">
          <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
            <Shield className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-text">Cookie-Einstellungen</h2>
            <p className="text-sm text-text-muted mt-1">
              Wir verwenden Cookies, um Ihnen das beste Erlebnis auf unserer Website zu bieten.
              Sie können selbst entscheiden, welche Kategorien Sie zulassen möchten.
              Weitere Informationen finden Sie in unserer{' '}
              <a href="/datenschutz" className="text-primary underline">Datenschutzerklärung</a>.
            </p>
          </div>
        </div>

        {/* Settings Panel */}
        {showSettings && (
          <div className="space-y-3 mb-6 p-4 bg-background rounded-xl">
            {/* Essential - always on */}
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-sm">Notwendig</p>
                <p className="text-xs text-text-muted">Für die Grundfunktionen der Website erforderlich</p>
              </div>
              <div className="w-12 h-6 bg-accent rounded-full flex items-center justify-end px-0.5">
                <div className="w-5 h-5 bg-white rounded-full shadow" />
              </div>
            </div>

            {/* Analytics */}
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-sm">Analyse</p>
                <p className="text-xs text-text-muted">Hilft uns, die Nutzung der Website zu verstehen</p>
              </div>
              <button
                onClick={() => setConsent((prev) => ({ ...prev, analytics: !prev.analytics }))}
                className={`w-12 h-6 rounded-full flex items-center px-0.5 transition-colors cursor-pointer ${
                  consent.analytics ? 'bg-accent justify-end' : 'bg-gray-300 justify-start'
                }`}
              >
                <div className="w-5 h-5 bg-white rounded-full shadow" />
              </button>
            </div>

            {/* Marketing */}
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-sm">Marketing</p>
                <p className="text-xs text-text-muted">Für personalisierte Werbung und Inhalte</p>
              </div>
              <button
                onClick={() => setConsent((prev) => ({ ...prev, marketing: !prev.marketing }))}
                className={`w-12 h-6 rounded-full flex items-center px-0.5 transition-colors cursor-pointer ${
                  consent.marketing ? 'bg-accent justify-end' : 'bg-gray-300 justify-start'
                }`}
              >
                <div className="w-5 h-5 bg-white rounded-full shadow" />
              </button>
            </div>
          </div>
        )}

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row gap-3">
          {showSettings ? (
            <>
              <Button variant="accent" className="flex-1" onClick={handleSaveSettings}>
                Auswahl speichern
              </Button>
              <Button variant="outline" className="flex-1" onClick={handleAcceptAll}>
                Alle akzeptieren
              </Button>
            </>
          ) : (
            <>
              <Button variant="accent" className="flex-1" onClick={handleAcceptAll}>
                Alle akzeptieren
              </Button>
              <Button variant="outline" className="flex-1" onClick={handleRejectAll}>
                Alle ablehnen
              </Button>
              <Button
                variant="ghost"
                className="flex-1"
                onClick={() => setShowSettings(true)}
              >
                <Settings className="w-4 h-4" />
                Einstellungen
              </Button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
