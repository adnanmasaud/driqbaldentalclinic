import React from 'react';
import {MessageCircle} from 'lucide-react';
import {buildGeneralWhatsAppUrl} from '../lib/booking';

export function WhatsAppFloat() {
  return (
    <a
      href={buildGeneralWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contact BrightSmile Dental Care on WhatsApp"
      className="fixed bottom-5 right-5 z-30 inline-flex items-center gap-2 rounded-full bg-[#087E8B] px-4 py-3 text-sm font-semibold text-white shadow-[0_14px_30px_-10px_rgba(8,126,139,0.65)] transition-all duration-200 hover:bg-[#06636E] hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#087E8B] focus-visible:ring-offset-2"
    >
      <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
      <span className="hidden sm:inline whitespace-nowrap">WhatsApp</span>
    </a>
  );
}
