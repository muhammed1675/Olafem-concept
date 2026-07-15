import React from 'react';
import { MessageCircleIcon } from 'lucide-react';
import { WHATSAPP_URL } from '../lib/site';
// Floating WhatsApp action button, always accessible on mobile & desktop.
export function WhatsAppFab() {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Olafem Concept on WhatsApp"
      className="fixed bottom-5 right-5 z-50 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-lg shadow-black/20 transition-transform hover:scale-105 active:scale-95">
      
      <MessageCircleIcon className="h-7 w-7" />
    </a>);

}