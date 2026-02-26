import type { BookingFormData } from '@/types/booking';

export function generateWhatsAppLink(data?: Partial<BookingFormData>, customMessage?: string): string {
  const phone = process.env.NEXT_PUBLIC_WHATSAPP_PHONE || '4917612345678';

  let message: string;

  if (customMessage) {
    message = customMessage;
  } else if (data && data.originCity && data.destCity) {
    message = `Hallo! Ich interessiere mich für eine Busreise:

📍 Von: ${data.originCity}${data.originCountry ? `, ${data.originCountry}` : ''}
📍 Nach: ${data.destCity}${data.destCountry ? `, ${data.destCountry}` : ''}
📅 Datum: ${data.travelDate || 'Noch offen'}
⏰ Uhrzeit: ${data.travelTime || 'Noch offen'}
👥 Passagiere: ${data.passengers || 'Noch offen'}
🚌 Fahrzeug: ${data.vehicleCategory || 'Noch offen'}
📋 Format: ${data.tripFormat || 'Transfer'}
${data.name ? `\n👤 Name: ${data.name}` : ''}
${data.comments ? `\n💬 ${data.comments}` : ''}

Könnten Sie mir bitte ein Angebot zusenden?`;
  } else {
    message = 'Hallo! Ich interessiere mich für eine Busreise / einen Transfer. Könnten Sie mir bitte ein Angebot zusenden?';
  }

  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

export function generateWhatsAppLinkForVehicle(vehicleName: string): string {
  const message = `Hallo! Ich interessiere mich für einen ${vehicleName}. Könnten Sie mir bitte ein Angebot zusenden?`;
  return generateWhatsAppLink(undefined, message);
}

export function generateWhatsAppLinkForRoute(origin: string, destination: string): string {
  const message = `Hallo! Ich interessiere mich für einen Bustransfer von ${origin} nach ${destination}. Könnten Sie mir ein Angebot machen?`;
  return generateWhatsAppLink(undefined, message);
}
