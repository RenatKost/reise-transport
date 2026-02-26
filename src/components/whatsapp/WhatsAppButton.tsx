'use client';

import React from 'react';
import { FaWhatsapp } from 'react-icons/fa';
import { generateWhatsAppLink } from '@/lib/whatsapp';

export function WhatsAppButton() {
  const link = generateWhatsAppLink();

  return (
    <a
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Kontakt über WhatsApp"
      className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-[#25D366] rounded-full flex items-center justify-center shadow-lg hover:shadow-xl hover:scale-110 transition-all duration-200 whatsapp-pulse"
    >
      <FaWhatsapp className="w-7 h-7 text-white" />
    </a>
  );
}
