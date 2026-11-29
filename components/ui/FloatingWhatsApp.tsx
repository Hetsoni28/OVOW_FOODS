"use client";

import { WhatsAppIcon } from "@/components/atoms/WhatsAppIcon";
import { openWhatsAppInquiry } from "@/lib/whatsapp";

export function FloatingWhatsApp() {
  return (
    <button suppressHydrationWarning
      onClick={() => openWhatsAppInquiry()}
      className="hidden md:flex fixed bottom-24 right-4 md:bottom-8 md:right-5 z-50 w-14 h-14 bg-[#25D366] text-[#0B2118] items-center justify-center rounded-full shadow-lg hover:scale-110 hover:shadow-xl transition-all duration-300"
      aria-label="Chat on WhatsApp"
    >
      <WhatsAppIcon className="w-8 h-8" />
    </button>
  );
}
