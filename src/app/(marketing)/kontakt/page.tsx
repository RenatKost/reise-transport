'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { MapPin, Phone, Mail, Clock, Loader2, CheckCircle } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import { Input, Textarea } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { contactFormSchema, type ContactFormData } from '@/lib/validation';
import { SITE_CONFIG } from '@/lib/constants';

export default function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema),
  });

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (res.ok) setSubmitted(true);
    } catch {
      alert('Ein Fehler ist aufgetreten. Bitte versuchen Sie es erneut.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <section className="bg-primary py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-5xl font-bold text-white mb-4">Kontakt</h1>
          <p className="text-lg text-white/80 max-w-2xl mx-auto">
            Wir sind für Sie da! Kontaktieren Sie uns per WhatsApp, E-Mail oder Telefon.
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Contact Info */}
            <div className="space-y-6">
              <Card>
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 bg-[#25D366]/10 rounded-lg flex items-center justify-center">
                    <FaWhatsapp className="w-5 h-5 text-[#25D366]" />
                  </div>
                  <div>
                    <p className="font-bold text-text">WhatsApp</p>
                    <p className="text-sm text-text-muted">Schnellste Antwort</p>
                  </div>
                </div>
                <a
                  href={`https://wa.me/${SITE_CONFIG.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#25D366] font-medium hover:underline text-sm"
                >
                  Chat starten →
                </a>
              </Card>

              <Card>
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                    <Phone className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-bold text-text">Telefon</p>
                    <a href={`tel:${SITE_CONFIG.phone}`} className="text-sm text-primary hover:underline">
                      {SITE_CONFIG.phone}
                    </a>
                  </div>
                </div>
              </Card>

              <Card>
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                    <Mail className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-bold text-text">E-Mail</p>
                    <a href={`mailto:${SITE_CONFIG.email}`} className="text-sm text-primary hover:underline">
                      {SITE_CONFIG.email}
                    </a>
                  </div>
                </div>
              </Card>

              <Card>
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                    <MapPin className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-bold text-text">Adresse</p>
                    <p className="text-sm text-text-muted">
                      {SITE_CONFIG.address.street}<br />
                      {SITE_CONFIG.address.zip} {SITE_CONFIG.address.city}
                    </p>
                  </div>
                </div>
              </Card>

              <Card>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                    <Clock className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-bold text-text">Geschäftszeiten</p>
                    <p className="text-sm text-text-muted">Mo–Fr: 08:00–18:00</p>
                    <p className="text-sm text-text-muted">Sa: 09:00–14:00</p>
                  </div>
                </div>
              </Card>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <Card>
                {submitted ? (
                  <div className="text-center py-12">
                    <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                      <CheckCircle className="w-8 h-8 text-accent" />
                    </div>
                    <h3 className="text-2xl font-bold text-text mb-2">Nachricht gesendet!</h3>
                    <p className="text-text-muted">Vielen Dank! Wir melden uns schnellstmöglich bei Ihnen.</p>
                  </div>
                ) : (
                  <>
                    <h2 className="text-2xl font-bold text-text mb-6">Schreiben Sie uns</h2>
                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <Input
                          label="Name *"
                          placeholder="Ihr Name"
                          error={errors.name?.message}
                          {...register('name')}
                        />
                        <Input
                          type="email"
                          label="E-Mail *"
                          placeholder="ihre@email.de"
                          error={errors.email?.message}
                          {...register('email')}
                        />
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <Input
                          type="tel"
                          label="Telefon"
                          placeholder="+49 ..."
                          {...register('phone')}
                        />
                        <Input
                          label="Betreff *"
                          placeholder="Worum geht es?"
                          error={errors.subject?.message}
                          {...register('subject')}
                        />
                      </div>
                      <Textarea
                        label="Nachricht *"
                        placeholder="Ihre Nachricht..."
                        error={errors.message?.message}
                        {...register('message')}
                      />
                      <Button variant="accent" type="submit" disabled={isSubmitting} className="w-full sm:w-auto">
                        {isSubmitting ? (
                          <>
                            <Loader2 className="w-4 h-4 animate-spin" /> Senden...
                          </>
                        ) : (
                          'Nachricht senden'
                        )}
                      </Button>
                    </form>
                  </>
                )}
              </Card>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
