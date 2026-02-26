'use client';

import React from 'react';
import { useFormContext } from 'react-hook-form';
import { CheckCircle, MapPin, Calendar, Bus, User } from 'lucide-react';
import type { FullBookingData } from '@/lib/validation';
import { COUNTRIES, VEHICLE_CATEGORIES, TRIP_FORMATS } from '@/types/booking';

function getLabel(arr: { value: string; label: string }[], value: string): string {
  return arr.find((item) => item.value === value)?.label || value;
}

export function StepSummary() {
  const { getValues } = useFormContext<FullBookingData>();
  const data = getValues();

  const sections = [
    {
      icon: MapPin,
      title: 'Route',
      items: [
        { label: 'Von', value: `${data.originCity}, ${getLabel(COUNTRIES, data.originCountry)}` },
        { label: 'Nach', value: `${data.destCity}, ${getLabel(COUNTRIES, data.destCountry)}` },
      ],
    },
    {
      icon: Calendar,
      title: 'Details',
      items: [
        { label: 'Datum', value: data.travelDate },
        { label: 'Uhrzeit', value: data.travelTime },
        { label: 'Passagiere', value: String(data.passengers) },
      ],
    },
    {
      icon: Bus,
      title: 'Fahrzeug',
      items: [
        { label: 'Kategorie', value: getLabel(VEHICLE_CATEGORIES, data.vehicleCategory) },
        { label: 'Format', value: getLabel(TRIP_FORMATS, data.tripFormat) },
      ],
    },
    {
      icon: User,
      title: 'Kontakt',
      items: [
        { label: 'Name', value: data.name },
        { label: 'E-Mail', value: data.email },
        { label: 'Telefon', value: data.phone },
        ...(data.company ? [{ label: 'Firma', value: data.company }] : []),
      ],
    },
  ];

  return (
    <div>
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center">
          <CheckCircle className="w-5 h-5 text-accent" />
        </div>
        <div>
          <h3 className="text-lg font-bold text-text">Überprüfen Sie Ihre Anfrage</h3>
          <p className="text-sm text-text-muted">Stellen Sie sicher, dass alle Angaben korrekt sind</p>
        </div>
      </div>

      <div className="space-y-4">
        {sections.map((section) => (
          <div key={section.title} className="p-4 bg-background rounded-xl">
            <div className="flex items-center gap-2 mb-2">
              <section.icon className="w-4 h-4 text-primary" />
              <span className="font-semibold text-sm text-primary">{section.title}</span>
            </div>
            <div className="space-y-1">
              {section.items.map((item) => (
                <div key={item.label} className="flex justify-between text-sm">
                  <span className="text-text-muted">{item.label}</span>
                  <span className="font-medium text-text">{item.value}</span>
                </div>
              ))}
            </div>
          </div>
        ))}

        {data.comments && (
          <div className="p-4 bg-background rounded-xl">
            <p className="font-semibold text-sm text-primary mb-1">Kommentar</p>
            <p className="text-sm text-text-muted">{data.comments}</p>
          </div>
        )}
      </div>
    </div>
  );
}
