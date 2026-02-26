import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { contactFormSchema } from '@/lib/validation';
import { sendTelegramNotification } from '@/lib/telegram';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const parsed = contactFormSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { success: false, message: 'Ungültige Daten.' },
        { status: 400 }
      );
    }

    const data = parsed.data;

    await prisma.contactMessage.create({
      data: {
        name: data.name,
        email: data.email,
        phone: data.phone || null,
        subject: data.subject,
        message: data.message,
      },
    });

    // Send Telegram notification
    await sendTelegramNotification({
      requestId: 'KONTAKT',
      name: data.name,
      email: data.email,
      phone: data.phone || '-',
      originCity: '-',
      originCountry: '-',
      destCity: '-',
      destCountry: '-',
      travelDate: '-',
      travelTime: '-',
      passengers: 0,
      vehicleCategory: '-',
      tripFormat: '-',
      comments: `[${data.subject}] ${data.message}`,
    }).catch(() => {});

    return NextResponse.json({
      success: true,
      message: 'Ihre Nachricht wurde erfolgreich gesendet!',
    });
  } catch (error) {
    console.error('Contact API error:', error);
    return NextResponse.json(
      { success: false, message: 'Serverfehler.' },
      { status: 500 }
    );
  }
}
