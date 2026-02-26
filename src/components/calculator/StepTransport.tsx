'use client';

import React from 'react';
import { useFormContext } from 'react-hook-form';
import { Bus } from 'lucide-react';
import { VEHICLE_CATEGORIES, TRIP_FORMATS } from '@/types/booking';
import type { FullBookingData } from '@/lib/validation';
import { cn } from '@/lib/cn';

export function StepTransport() {
  const {
    setValue,
    watch,
    formState: { errors },
  } = useFormContext<FullBookingData>();

  const selectedCategory = watch('vehicleCategory');
  const selectedFormat = watch('tripFormat');

  return (
    <div>
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
          <Bus className="w-5 h-5 text-primary" />
        </div>
        <div>
          <h3 className="text-lg font-bold text-text">Wählen Sie Ihr Fahrzeug</h3>
          <p className="text-sm text-text-muted">Fahrzeugkategorie und Reiseformat</p>
        </div>
      </div>

      <div className="space-y-6">
        {/* Vehicle Category */}
        <div>
          <p className="text-sm font-semibold text-text mb-3">Fahrzeugkategorie</p>
          {errors.vehicleCategory && (
            <p className="text-sm text-red-500 mb-2">{errors.vehicleCategory.message}</p>
          )}
          <div className="grid grid-cols-2 gap-3">
            {VEHICLE_CATEGORIES.map((cat) => (
              <button
                key={cat.value}
                type="button"
                onClick={() => setValue('vehicleCategory', cat.value, { shouldValidate: true })}
                className={cn(
                  'p-4 rounded-xl border-2 text-left transition-all cursor-pointer',
                  selectedCategory === cat.value
                    ? 'border-accent bg-accent/5 shadow-md'
                    : 'border-border hover:border-primary/30 hover:bg-background'
                )}
              >
                <div className="text-2xl mb-1">{cat.icon}</div>
                <p className="font-bold text-sm text-text">{cat.label}</p>
                <p className="text-xs text-text-muted">{cat.description}</p>
              </button>
            ))}
          </div>
        </div>

        {/* Trip Format */}
        <div>
          <p className="text-sm font-semibold text-text mb-3">Reiseformat</p>
          {errors.tripFormat && (
            <p className="text-sm text-red-500 mb-2">{errors.tripFormat.message}</p>
          )}
          <div className="grid grid-cols-2 gap-3">
            {TRIP_FORMATS.map((format) => (
              <button
                key={format.value}
                type="button"
                onClick={() => setValue('tripFormat', format.value, { shouldValidate: true })}
                className={cn(
                  'p-3 rounded-xl border-2 text-left transition-all cursor-pointer',
                  selectedFormat === format.value
                    ? 'border-accent bg-accent/5 shadow-md'
                    : 'border-border hover:border-primary/30 hover:bg-background'
                )}
              >
                <p className="font-bold text-sm text-text">{format.label}</p>
                <p className="text-xs text-text-muted">{format.description}</p>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
