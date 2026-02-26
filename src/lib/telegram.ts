interface TelegramMessage {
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

export async function sendTelegramNotification(data: TelegramMessage): Promise<boolean> {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;

  if (!token || !chatId) {
    console.warn('Telegram credentials not configured');
    return false;
  }

  const message = `
🚌 <b>Neue Anfrage #${data.requestId}</b>

📍 <b>Route:</b>
Von: ${data.originCity}, ${data.originCountry}
Nach: ${data.destCity}, ${data.destCountry}

📅 <b>Details:</b>
Datum: ${data.travelDate}
Uhrzeit: ${data.travelTime}
Passagiere: ${data.passengers}
Fahrzeug: ${data.vehicleCategory}
Format: ${data.tripFormat}

👤 <b>Kontakt:</b>
Name: ${data.name}
E-Mail: ${data.email}
Telefon: ${data.phone}
${data.company ? `Firma: ${data.company}` : ''}
${data.comments ? `\n💬 Kommentar: ${data.comments}` : ''}
  `.trim();

  try {
    const response = await fetch(
      `https://api.telegram.org/bot${token}/sendMessage`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          chat_id: chatId,
          text: message,
          parse_mode: 'HTML',
        }),
      }
    );

    if (!response.ok) {
      console.error('Telegram API error:', await response.text());
      return false;
    }

    return true;
  } catch (error) {
    console.error('Telegram notification failed:', error);
    return false;
  }
}
