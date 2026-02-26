import { z } from 'zod';

export const bookingStep1Schema = z.object({
  originCountry: z.string().min(1, 'Bitte wählen Sie das Abfahrtsland'),
  originCity: z.string().min(1, 'Bitte geben Sie den Abfahrtsort ein'),
  destCountry: z.string().min(1, 'Bitte wählen Sie das Zielland'),
  destCity: z.string().min(1, 'Bitte geben Sie den Zielort ein'),
});

export const bookingStep2Schema = z.object({
  travelDate: z.string().min(1, 'Bitte wählen Sie ein Reisedatum'),
  travelTime: z.string().min(1, 'Bitte wählen Sie eine Uhrzeit'),
  passengers: z
    .number()
    .min(1, 'Mindestens 1 Passagier')
    .max(200, 'Maximal 200 Passagiere'),
});

export const bookingStep3Schema = z.object({
  vehicleCategory: z.string().min(1, 'Bitte wählen Sie eine Fahrzeugkategorie'),
  tripFormat: z.string().min(1, 'Bitte wählen Sie ein Reiseformat'),
});

export const bookingStep4Schema = z.object({
  name: z.string().min(2, 'Bitte geben Sie Ihren Namen ein'),
  email: z.string().email('Bitte geben Sie eine gültige E-Mail-Adresse ein'),
  phone: z.string().min(5, 'Bitte geben Sie Ihre Telefonnummer ein'),
  company: z.string().optional(),
  comments: z.string().optional(),
});

export const fullBookingSchema = bookingStep1Schema
  .merge(bookingStep2Schema)
  .merge(bookingStep3Schema)
  .merge(bookingStep4Schema);

export const contactFormSchema = z.object({
  name: z.string().min(2, 'Bitte geben Sie Ihren Namen ein'),
  email: z.string().email('Bitte geben Sie eine gültige E-Mail-Adresse ein'),
  phone: z.string().optional(),
  subject: z.string().min(2, 'Bitte geben Sie einen Betreff ein'),
  message: z.string().min(10, 'Bitte geben Sie eine Nachricht ein (mind. 10 Zeichen)'),
});

export type FullBookingData = z.infer<typeof fullBookingSchema>;
export type ContactFormData = z.infer<typeof contactFormSchema>;
