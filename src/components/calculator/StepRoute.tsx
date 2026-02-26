'use client';

import React from 'react';
import { useFormContext } from 'react-hook-form';
import { MapPin } from 'lucide-react';
import { Input, Select } from '@/components/ui/Input';
import { COUNTRIES } from '@/types/booking';
import type { FullBookingData } from '@/lib/validation';

export function StepRoute() {
  const {
    register,
    formState: { errors },
  } = useFormContext<FullBookingData>();

  return (
    <div>
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
          <MapPin className="w-5 h-5 text-primary" />
        </div>
        <div>
          <h3 className="text-lg font-bold text-text">Wohin soll die Reise gehen?</h3>
          <p className="text-sm text-text-muted">Geben Sie Start und Ziel Ihrer Reise an</p>
        </div>
      </div>

      <div className="space-y-4">
        {/* Origin */}
        <div className="p-4 bg-background rounded-xl space-y-3">
          <p className="text-sm font-semibold text-primary flex items-center gap-2">
            <span className="w-5 h-5 bg-accent rounded-full flex items-center justify-center text-white text-xs">A</span>
            Abfahrt
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Select
              label="Land"
              options={COUNTRIES}
              error={errors.originCountry?.message}
              {...register('originCountry')}
            />
            <Input
              label="Stadt / Flughafen"
              placeholder="z.B. Frankfurt am Main"
              error={errors.originCity?.message}
              {...register('originCity')}
            />
          </div>
        </div>

        {/* Destination */}
        <div className="p-4 bg-background rounded-xl space-y-3">
          <p className="text-sm font-semibold text-primary flex items-center gap-2">
            <span className="w-5 h-5 bg-primary rounded-full flex items-center justify-center text-white text-xs">B</span>
            Ziel
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Select
              label="Land"
              options={COUNTRIES}
              error={errors.destCountry?.message}
              {...register('destCountry')}
            />
            <Input
              label="Stadt"
              placeholder="z.B. München"
              error={errors.destCity?.message}
              {...register('destCity')}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
