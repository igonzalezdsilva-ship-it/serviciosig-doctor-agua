import { MessageCircle } from "lucide-react";
import { TrackedWhatsAppLink } from "@/components/ui/TrackedWhatsAppLink";
import { BRAND } from "@/lib/constants";

export function WhatsAppButton() {
  return (
    <TrackedWhatsAppLink
      location="floating"
      label="whatsapp_flotante"
      ariaLabel={`Escribir por WhatsApp a ${BRAND.napName} al ${BRAND.whatsappDisplay}`}
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 rounded-md border border-ig-mid/40 bg-ig-abyss px-4 py-3 text-xs font-medium uppercase tracking-[0.12em] text-white transition-colors duration-200 hover:border-ig-primary hover:bg-ig-primary"
    >
      <MessageCircle className="h-4 w-4 shrink-0 text-ig-sky" strokeWidth={1.75} aria-hidden="true" />
      <span className="hidden sm:inline">WhatsApp</span>
    </TrackedWhatsAppLink>
  );
}
