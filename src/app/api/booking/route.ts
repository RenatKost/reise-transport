import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { fullBookingSchema } from '@/lib/validation';
import { generateRequestId } from '@/lib/utils';
import { sendTelegramNotification } from '@/lib/telegram';
import { sendBookingNotification, sendBookingConfirmation } from '@/lib/email';
import { COUNTRIES } from '@/types/booking';

function getCountryName(code: string): string {
  return COUNTRIES.find((c) => c.value === code)?.label || code;
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const parsed = fullBookingSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { success: false, message: 'Ungültige Daten. Bitte überprüfen Sie Ihre Eingaben.' },
        { status: 400 }
      );
    }

    const data = parsed.data;
    const requestId = generateRequestId();

    // Save to database
    await prisma.bookingRequest.create({
      data: {
        requestId,
        originCountry: getCountryName(data.originCountry),
        originCity: data.originCity,
        destCountry: getCountryName(data.destCountry),
        destCity: data.destCity,
        travelDate: data.travelDate,
        travelTime: data.travelTime,
        passengers: data.passengers,
        vehicleCategory: data.vehicleCategory,
        tripFormat: data.tripFormat,
        name: data.name,
        email: data.email,
        phone: data.phone,
        company: data.company || null,
        comments: data.comments || null,
      },
    });

    const notificationData = {
      requestId,
      name: data.name,
      email: data.email,
      phone: data.phone,
      originCity: data.originCity,
      originCountry: getCountryName(data.originCountry),
      destCity: data.destCity,
      destCountry: getCountryName(data.destCountry),
      travelDate: data.travelDate,
      travelTime: data.travelTime,
      passengers: data.passengers,
      vehicleCategory: data.vehicleCategory,
      tripFormat: data.tripFormat,
      company: data.company || undefined,
      comments: data.comments || undefined,
    };

    // Send notifications (non-blocking)
    await Promise.allSettled([
      sendTelegramNotification(notificationData),
      sendBookingNotification(notificationData),
      sendBookingConfirmation(notificationData),
    ]);

    return NextResponse.json({
      success: true,
      requestId,
      message: 'Ihre Anfrage wurde erfolgreich gesendet!',
    });
  } catch (error) {
    console.error('Booking API error:', error);
    return NextResponse.json(
      { success: false, message: 'Ein Serverfehler ist aufgetreten. Bitte versuchen Sie es später erneut.' },
      { status: 500 }
    );
  }
}
