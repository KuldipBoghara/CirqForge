import { MapPin, Phone, ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { site } from "@/lib/site";
import { telUrl } from "@/lib/whatsapp";

export function ContactPreview() {
  return (
    <section className="py-16">
      <Container className="flex flex-col items-center justify-between gap-6 rounded-2xl border border-border bg-surface p-8 text-center sm:flex-row sm:text-left">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-6">
          <span className="inline-flex items-center justify-center gap-2 text-sm font-medium text-text-secondary">
            <MapPin className="h-4 w-4 text-accent" aria-hidden="true" />
            {site.location}
          </span>
          <a
            href={telUrl()}
            className="inline-flex items-center justify-center gap-2 text-sm font-medium text-text-secondary hover:text-text"
          >
            <Phone className="h-4 w-4 text-accent" aria-hidden="true" />
            {site.phoneDisplay}
          </a>
        </div>
        <a
          href="/contact"
          className="inline-flex items-center gap-1 text-sm font-semibold text-accent"
        >
          Visit Contact Page
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </a>
      </Container>
    </section>
  );
}
