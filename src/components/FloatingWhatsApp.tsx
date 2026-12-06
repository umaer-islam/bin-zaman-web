import { MessageCircle } from "lucide-react";
import { COMPANY, createWhatsAppLink } from "../data/site-data";

export function FloatingWhatsApp() {
  return (
    <a
      href={createWhatsAppLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat on WhatsApp with ${COMPANY.name} (${COMPANY.phoneDisplay})`}
      className="fixed right-4 bottom-4 z-40 inline-flex items-center gap-2 rounded-full bg-[#233C55] px-4 py-3 text-xs font-semibold text-white shadow-lg ring-2 ring-white transition-transform hover:scale-105 hover:bg-[#192B3E] md:hidden"
    >
      <MessageCircle className="h-4 w-4" aria-hidden="true" />
      <span>WhatsApp Us</span>
    </a>
  );
}
