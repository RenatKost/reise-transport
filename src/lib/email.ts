import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

interface BookingEmailData {
  requestId: string;
  name: string;
  email: string;
  phone: string;
  originCity: string;
  originCountry: string;
  destCity: string;
  destCountry: string;
  travelDate: string;
  travelTime: string;
  passengers: number;
  vehicleCategory: string;
  tripFormat: string;
  company?: string;
  comments?: string;
}

export async function sendBookingNotification(data: BookingEmailData): Promise<boolean> {
  const notificationEmail = process.env.NOTIFICATION_EMAIL || 'info@reise-transport.de';

  try {
    await resend.emails.send({
      from: 'Reise Buchungssystem <noreply@reise-transport.de>',
      to: [notificationEmail],
      subject: `Neue Anfrage #${data.requestId} — ${data.originCity} → ${data.destCity}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <div style="background: #1E3A5F; color: white; padding: 20px; border-radius: 8px 8px 0 0;">
            <h1 style="margin: 0; font-size: 20px;">🚌 Neue Buchungsanfrage</h1>
            <p style="margin: 5px 0 0; opacity: 0.9;">Anfrage-Nr: ${data.requestId}</p>
          </div>
          <div style="padding: 20px; border: 1px solid #e5e7eb; border-top: none; border-radius: 0 0 8px 8px;">
            <h2 style="color: #1E3A5F; font-size: 16px;">Route</h2>
            <p><strong>Von:</strong> ${data.originCity}, ${data.originCountry}</p>
            <p><strong>Nach:</strong> ${data.destCity}, ${data.destCountry}</p>
            
            <h2 style="color: #1E3A5F; font-size: 16px;">Reisedetails</h2>
            <p><strong>Datum:</strong> ${data.travelDate}</p>
            <p><strong>Uhrzeit:</strong> ${data.travelTime}</p>
            <p><strong>Passagiere:</strong> ${data.passengers}</p>
            <p><strong>Fahrzeugkategorie:</strong> ${data.vehicleCategory}</p>
            <p><strong>Reiseformat:</strong> ${data.tripFormat}</p>
            
            <h2 style="color: #1E3A5F; font-size: 16px;">Kontaktdaten</h2>
            <p><strong>Name:</strong> ${data.name}</p>
            <p><strong>E-Mail:</strong> ${data.email}</p>
            <p><strong>Telefon:</strong> ${data.phone}</p>
            ${data.company ? `<p><strong>Firma:</strong> ${data.company}</p>` : ''}
            ${data.comments ? `<p><strong>Kommentar:</strong> ${data.comments}</p>` : ''}
          </div>
        </div>
      `,
    });
    return true;
  } catch (error) {
    console.error('Email notification failed:', error);
    return false;
  }
}

export async function sendBookingConfirmation(data: BookingEmailData): Promise<boolean> {
  try {
    await resend.emails.send({
      from: 'Reise Transport <noreply@reise-transport.de>',
      to: [data.email],
      subject: `Ihre Anfrage #${data.requestId} wurde empfangen — Reise`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <div style="background: #1E3A5F; color: white; padding: 20px; border-radius: 8px 8px 0 0;">
            <h1 style="margin: 0; font-size: 20px;">Reise Transport</h1>
          </div>
          <div style="padding: 20px; border: 1px solid #e5e7eb; border-top: none; border-radius: 0 0 8px 8px;">
            <p>Sehr geehrte(r) ${data.name},</p>
            <p>vielen Dank für Ihre Anfrage! Wir haben Ihre Buchungsanfrage erfolgreich erhalten.</p>
            
            <div style="background: #F5F7FA; padding: 15px; border-radius: 8px; margin: 15px 0;">
              <p style="margin: 0;"><strong>Anfrage-Nr:</strong> ${data.requestId}</p>
              <p style="margin: 5px 0 0;"><strong>Route:</strong> ${data.originCity} → ${data.destCity}</p>
              <p style="margin: 5px 0 0;"><strong>Datum:</strong> ${data.travelDate}</p>
              <p style="margin: 5px 0 0;"><strong>Passagiere:</strong> ${data.passengers}</p>
            </div>
            
            <p>Unser Team wird sich innerhalb von 24 Stunden bei Ihnen melden. Für schnellere Antworten können Sie uns auch über WhatsApp kontaktieren.</p>
            
            <p>Mit freundlichen Grüßen,<br>Ihr Reise-Team</p>
          </div>
        </div>
      `,
    });
    return true;
  } catch (error) {
    console.error('Confirmation email failed:', error);
    return false;
  }
}
