'use client';

import React, { useState } from 'react';
import { useForm, FormProvider } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Calendar, Bus, User, CheckCircle, ArrowRight, ArrowLeft, Loader2 } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import { Button } from '@/components/ui/Button';
import { fullBookingSchema, type FullBookingData } from '@/lib/validation';
import { generateWhatsAppLink } from '@/lib/whatsapp';
import { StepRoute } from './StepRoute';
import { StepDetails } from './StepDetails';
import { StepTransport } from './StepTransport';
import { StepContact } from './StepContact';
import { StepSummary } from './StepSummary';

const STEPS = [
  { id: 1, title: 'Route', icon: MapPin, description: 'Wohin soll die Reise gehen?' },
  { id: 2, title: 'Details', icon: Calendar, description: 'Wann und wie viele?' },
  { id: 3, title: 'Fahrzeug', icon: Bus, description: 'Welcher Bus passt?' },
  { id: 4, title: 'Kontakt', icon: User, description: 'Wie erreichen wir Sie?' },
  { id: 5, title: 'Übersicht', icon: CheckCircle, description: 'Alles korrekt?' },
];

const slideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 100 : -100,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (direction: number) => ({
    x: direction < 0 ? 100 : -100,
    opacity: 0,
  }),
};

export default function StepCalculator() {
  const [currentStep, setCurrentStep] = useState(1);
  const [direction, setDirection] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitResult, setSubmitResult] = useState<{ success: boolean; requestId?: string; message: string } | null>(null);

  const methods = useForm<FullBookingData>({
    resolver: zodResolver(fullBookingSchema),
    mode: 'onTouched',
    defaultValues: {
      originCountry: 'DE',
      originCity: '',
      destCountry: 'DE',
      destCity: '',
      travelDate: '',
      travelTime: '',
      passengers: 1,
      vehicleCategory: '',
      tripFormat: '',
      name: '',
      email: '',
      phone: '',
      company: '',
      comments: '',
    },
  });

  const { trigger, getValues } = methods;

  const validateStep = async (step: number): Promise<boolean> => {
    const fieldsByStep: Record<number, (keyof FullBookingData)[]> = {
      1: ['originCountry', 'originCity', 'destCountry', 'destCity'],
      2: ['travelDate', 'travelTime', 'passengers'],
      3: ['vehicleCategory', 'tripFormat'],
      4: ['name', 'email', 'phone'],
    };

    const fields = fieldsByStep[step];
    if (!fields) return true;

    return trigger(fields);
  };

  const goNext = async () => {
    const valid = await validateStep(currentStep);
    if (valid && currentStep < 5) {
      setDirection(1);
      setCurrentStep((prev) => prev + 1);
    }
  };

  const goPrev = () => {
    if (currentStep > 1) {
      setDirection(-1);
      setCurrentStep((prev) => prev - 1);
    }
  };

  const handleSubmit = async () => {
    const valid = await trigger();
    if (!valid) return;

    setIsSubmitting(true);
    try {
      const data = getValues();
      const response = await fetch('/api/booking', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      const result = await response.json();
      setSubmitResult(result);
    } catch {
      setSubmitResult({ success: false, message: 'Ein Fehler ist aufgetreten. Bitte versuchen Sie es erneut.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleWhatsApp = () => {
    const data = getValues();
    const link = generateWhatsAppLink(data);
    window.open(link, '_blank');
  };

  // Success screen
  if (submitResult?.success) {
    return (
      <div className="bg-white rounded-2xl shadow-xl p-8 text-center max-w-lg mx-auto">
        <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
          <CheckCircle className="w-8 h-8 text-accent" />
        </div>
        <h3 className="text-2xl font-bold text-text mb-2">Anfrage gesendet!</h3>
        <p className="text-text-muted mb-2">
          Ihre Anfrage wurde erfolgreich übermittelt.
        </p>
        <div className="bg-background rounded-xl p-4 mb-6 inline-block">
          <p className="text-sm text-text-muted">Anfrage-Nr.</p>
          <p className="text-xl font-bold text-primary">{submitResult.requestId}</p>
        </div>
        <p className="text-sm text-text-muted mb-6">
          Wir melden uns innerhalb von 24 Stunden bei Ihnen. Für schnellere Antworten:
        </p>
        <Button variant="accent" onClick={handleWhatsApp} className="w-full">
          <FaWhatsapp className="w-5 h-5" />
          Über WhatsApp kontaktieren
        </Button>
      </div>
    );
  }

  return (
    <div id="calculator" className="bg-white rounded-2xl shadow-xl overflow-hidden max-w-2xl mx-auto">
      {/* Progress Bar */}
      <div className="bg-primary px-6 py-4">
        <div className="flex items-center justify-between mb-3">
          {STEPS.map((step) => (
            <div key={step.id} className="flex items-center gap-2">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-colors ${
                  currentStep >= step.id
                    ? 'bg-accent text-white'
                    : 'bg-white/20 text-white/60'
                }`}
              >
                {currentStep > step.id ? (
                  <CheckCircle className="w-4 h-4" />
                ) : (
                  step.id
                )}
              </div>
              <span className="text-xs font-medium text-white/80 hidden sm:inline">
                {step.title}
              </span>
            </div>
          ))}
        </div>
        <div className="w-full bg-white/20 rounded-full h-1.5">
          <div
            className="bg-accent h-1.5 rounded-full transition-all duration-300"
            style={{ width: `${((currentStep - 1) / (STEPS.length - 1)) * 100}%` }}
          />
        </div>
      </div>

      {/* Step Content */}
      <FormProvider {...methods}>
        <div className="p-6 sm:p-8 min-h-[380px]">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={currentStep}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.25, ease: 'easeInOut' }}
            >
              {currentStep === 1 && <StepRoute />}
              {currentStep === 2 && <StepDetails />}
              {currentStep === 3 && <StepTransport />}
              {currentStep === 4 && <StepContact />}
              {currentStep === 5 && <StepSummary />}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Navigation */}
        <div className="px-6 sm:px-8 pb-6 sm:pb-8 flex items-center justify-between gap-4">
          {currentStep > 1 ? (
            <Button variant="ghost" onClick={goPrev}>
              <ArrowLeft className="w-4 h-4" />
              Zurück
            </Button>
          ) : (
            <div />
          )}

          {currentStep < 5 ? (
            <Button variant="accent" onClick={goNext}>
              Weiter
              <ArrowRight className="w-4 h-4" />
            </Button>
          ) : (
            <div className="flex gap-3">
              <Button variant="outline" onClick={handleWhatsApp}>
                <FaWhatsapp className="w-4 h-4" />
                WhatsApp
              </Button>
              <Button variant="accent" onClick={handleSubmit} disabled={isSubmitting}>
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Senden...
                  </>
                ) : (
                  'Anfrage senden'
                )}
              </Button>
            </div>
          )}
        </div>
      </FormProvider>
    </div>
  );
}
