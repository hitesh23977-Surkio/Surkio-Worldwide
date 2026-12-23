import { MessageCircle } from 'lucide-react';
import { BUSINESS_INFO } from '../data/surkioData';

export default function FloatingWhatsApp() {
  return (
    <a
      href={`${BUSINESS_INFO.whatsappBaseUrl}?text=${encodeURIComponent(
        'Hi Surkio Worldwide! I would like details on One-on-One / Batch IT & Management certification training.'
      )}`}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat on WhatsApp with Surkio Worldwide"
      className="fixed bottom-5 right-5 z-40 group flex items-center gap-2.5 bg-surkio-emerald hover:bg-emerald-600 text-white font-bold text-sm px-4 py-3.5 rounded-full shadow-2xl border border-white/20 transition-all hover:scale-105"
    >
      <MessageCircle className="w-5 h-5 fill-white/15" />
      <span className="hidden sm:inline">WhatsApp Advisor</span>
    </a>
  );
}
