import { MessageCircle, Phone } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { CTAButton, SecondaryButton } from "@/components/ui/Button";
import { PcbTraceOverlay } from "@/components/svg/PcbTraceOverlay";
import { site } from "@/lib/site";
import { whatsappUrl, telUrl } from "@/lib/whatsapp";

export function CtaSection() {
  return (
    <section className="relative overflow-hidden bg-dark py-20 sm:py-24">
      <PcbTraceOverlay className="pointer-events-none absolute inset-0 h-full w-full text-white/10" />
      <Container className="relative text-center">
        <h2 className="mx-auto max-w-xl text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Have a PCB Ready for Assembly?
        </h2>
        <p className="mx-auto mt-4 max-w-lg text-base leading-7 text-white/70">
          Send your Gerber, BOM and Pick-and-Place files for an initial review.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <CTAButton href={whatsappUrl()} external icon={<MessageCircle className="h-4 w-4" aria-hidden="true" />}>
            WhatsApp Us
          </CTAButton>
          <SecondaryButton
            href={telUrl()}
            icon={<Phone className="h-4 w-4" aria-hidden="true" />}
            inverted
          >
            Call {site.phoneDisplay}
          </SecondaryButton>
        </div>
      </Container>
    </section>
  );
}
