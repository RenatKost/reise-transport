'use client';

import React from 'react';
import { useFormContext } from 'react-hook-form';
import { Calendar, Clock, Users } from 'lucide-react';
import { Input } from '@/components/ui/Input';
import type { FullBookingData } from '@/lib/validation';

export function StepDetails() {
  const {
    register,
    formState: { errors },
  } = useFormContext<FullBookingData>();

  return (
    <div>
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
          <Calendar className="w-5 h-5 text-primary" />
        </div>
        <div>
          <h3 className="text-lg font-bold text-text">Wann und wie viele?</h3>
          <p className="text-sm text-text-muted">Reisedatum, Uhrzeit und Gruppengröße</p>
        </div>
      </div>

      <div className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="relative">
            <Input
              type="date"
              label="Reisedatum"
              error={errors.travelDate?.message}
              {...register('travelDate')}
            />
          </div>
          <div className="relative">
            <Input
              type="time"
              label="Uhrzeit"
              error={errors.travelTime?.message}
              {...register('travelTime')}
            />
          </div>
        </div>

        <div className="p-4 bg-background rounded-xl">
          <div className="flex items-center gap-3 mb-3">
            <Users className="w-5 h-5 text-primary" />
            <span className="font-semibold text-text">Anzahl der Passagiere</span>
          </div>
          <Input
            type="number"
            min={1}
            max={200}
            placeholder="z.B. 20"
            error={errors.passengers?.message}
            {...register('passengers', { valueAsNumber: true })}
          />
          <p className="text-xs text-text-muted mt-2">
            Geben Sie die ungefähre Anzahl der Passagiere ein (1–200)
          </p>
        </div>
      </div>
    </div>
  );
}
