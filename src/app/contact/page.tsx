import { MapPin, Phone, Clock, MessageCircle, Mail } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { ContactCard } from "@/components/ui/ContactCard";
import { CTAButton, SecondaryButton } from "@/components/ui/Button";
import { pageMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";
import { whatsappUrl, telUrl, mailUrl } from "@/lib/whatsapp";

export const metadata = pageMetadata({
  title: "Contact & Get a Quote",
  description:
    "Contact Anvay Electronics for a PCB assembly quote. Send your Gerber files, BOM, Pick-and-Place file and required quantity for an initial review.",
  path: "/contact",
});

const filesToSend = [
  "Gerber files",
  "BOM",
  "Pick-and-Place file",
  "PCB dimensions",
  "Quantity",
  "Required assembly technology",
  "Target delivery date",
  "Testing requirements",
];

const nextSteps = [
  "File review",
  "Requirement clarification",
  "BOM / component review",
  "Quote",
  "Production planning",
  "Assembly",
  "Inspection",
  "Delivery",
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let's Build Your Next PCBA"
        description="Send your Gerber files, BOM, Pick-and-Place file and required quantity for an initial assembly review."
        breadcrumb={[{ label: "Contact" }]}
      />

      <section className="py-16 sm:py-20">
        <Container className="grid grid-cols-1 gap-12 lg:grid-cols-2">
          <div>
            <h2 className="text-xl font-bold tracking-tight text-text">Contact Details</h2>
            <div className="mt-6 space-y-4">
              <ContactCard icon={MapPin} label="Location" value={site.location} />
              <ContactCard icon={Phone} label="Phone" value={site.phoneDisplay} href={telUrl()} />
              <ContactCard icon={Clock} label="Working Hours" value="Mon–Sat, 10:00 AM – 7:00 PM IST" />
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <CTAButton href={whatsappUrl()} external icon={<MessageCircle className="h-4 w-4" aria-hidden="true" />}>
                WhatsApp
              </CTAButton>
              <SecondaryButton href={telUrl()} icon={<Phone className="h-4 w-4" aria-hidden="true" />}>
                Call Now
              </SecondaryButton>
              <SecondaryButton href={mailUrl("PCB Assembly Enquiry")} icon={<Mail className="h-4 w-4" aria-hidden="true" />}>
                Email
              </SecondaryButton>
            </div>
          </div>

          <div>
            <h2 className="text-xl font-bold tracking-tight text-text">Send Your PCB Files</h2>
            <p className="mt-3 text-sm leading-6 text-text-secondary">
              For an initial assembly review, please share the following where available:
            </p>
            <ul className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {filesToSend.map((item) => (
                <li key={item} className="flex items-start gap-2 rounded-lg border border-border bg-surface px-3 py-2 text-sm text-text-secondary">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>

            <h3 className="mt-8 text-base font-semibold text-text">What Happens Next</h3>
            <ol className="mt-4 space-y-2">
              {nextSteps.map((step, i) => (
                <li key={step} className="flex items-center gap-3 text-sm text-text-secondary">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent/10 text-xs font-bold text-accent">
                    {i + 1}
                  </span>
                  {step}
                </li>
              ))}
            </ol>
          </div>
        </Container>
      </section>
    </>
  );
}
