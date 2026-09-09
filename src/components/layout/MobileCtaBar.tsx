import { Phone, MessageCircle, FileText } from "lucide-react";
import { site } from "@/lib/site";
import { whatsappUrl, telUrl } from "@/lib/whatsapp";

export function MobileCtaBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 border-t border-border bg-white/95 backdrop-blur-sm lg:hidden">
      <a
        href={telUrl()}
        className="flex flex-col items-center gap-0.5 py-2.5 text-[11px] font-medium text-text-secondary active:text-accent"
      >
        <Phone className="h-5 w-5" aria-hidden="true" />
        Call
      </a>
      <a
        href={whatsappUrl()}
        target="_blank"
        rel="noopener noreferrer"
        className="flex flex-col items-center gap-0.5 border-x border-border bg-accent py-2.5 text-[11px] font-semibold text-white"
      >
        <MessageCircle className="h-5 w-5" aria-hidden="true" />
        WhatsApp
      </a>
      <a
        href="/contact"
        className="flex flex-col items-center gap-0.5 py-2.5 text-[11px] font-medium text-text-secondary active:text-accent"
      >
        <FileText className="h-5 w-5" aria-hidden="true" />
        Get Quote
      </a>
      <span className="sr-only">{site.name} contact options</span>
    </div>
  );
}
