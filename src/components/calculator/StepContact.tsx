'use client';

import React from 'react';
import { useFormContext } from 'react-hook-form';
import { User } from 'lucide-react';
import { Input, Textarea } from '@/components/ui/Input';
import type { FullBookingData } from '@/lib/validation';

export function StepContact() {
  const {
    register,
    formState: { errors },
  } = useFormContext<FullBookingData>();

  return (
    <div>
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
          <User className="w-5 h-5 text-primary" />
        </div>
        <div>
          <h3 className="text-lg font-bold text-text">Ihre Kontaktdaten</h3>
          <p className="text-sm text-text-muted">Wie können wir Sie erreichen?</p>
        </div>
      </div>

      <div className="space-y-4">
        <Input
          label="Vollständiger Name *"
          placeholder="Max Mustermann"
          error={errors.name?.message}
          {...register('name')}
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input
            type="email"
            label="E-Mail-Adresse *"
            placeholder="max@beispiel.de"
            error={errors.email?.message}
            {...register('email')}
          />
          <Input
            type="tel"
            label="Telefon *"
            placeholder="+49 176 1234567"
            error={errors.phone?.message}
            {...register('phone')}
          />
        </div>
        <Input
          label="Firma (optional)"
          placeholder="Firmenname"
          error={errors.company?.message}
          {...register('company')}
        />
        <Textarea
          label="Zusätzliche Kommentare (optional)"
          placeholder="Besondere Wünsche, Zusatzinformationen..."
          error={errors.comments?.message}
          {...register('comments')}
        />
      </div>
    </div>
  );
}
