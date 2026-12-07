import Image from "next/image";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { CtaSection } from "@/components/home/CtaSection";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "SMT, THT & Mixed PCB Assembly Services",
  description:
    "PCB assembly services from Anvay Electronics: SMT assembly, through-hole assembly, mixed technology, and prototype and pilot builds in Rajkot, Gujarat.",
  path: "/services",
});

const blocks = [
  {
    id: "smt",
    title: "SMT Assembly",
    items: [
      "Solder paste application",
      "Component placement",
      "Reflow soldering",
      "Visual / process inspection",
      "Rework where required",
    ],
  },
  {
    id: "tht",
    title: "THT Assembly",
    items: [
      "Through-hole component insertion",
      "Manual soldering",
      "Connector and terminal assembly",
      "Inspection and rework",
    ],
  },
  {
    id: "mixed",
    title: "Mixed Assembly",
    items: [
      "SMT and through-hole processes combined for boards requiring both technologies.",
    ],
  },
  {
    id: "prototype",
    title: "Prototype & Pilot",
    items: [
      "Support for engineering prototypes and pilot batches before regular production.",
    ],
  },
];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="SMT, THT & Mixed PCB Assembly"
        description="Anvay Electronics provides PCB assembly services for companies that need reliable electronics manufacturing without building and operating their own assembly line."
        breadcrumb={[{ label: "Services" }]}
      />

      <section className="py-16 sm:py-20">
        <Container className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:items-start">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {blocks.map((block, i) => (
              <Reveal key={block.id} delay={i * 0.06}>
                <div id={block.id} className="scroll-mt-24 rounded-2xl border border-border bg-surface p-6">
                  <h2 className="text-lg font-semibold text-text">{block.title}</h2>
                  <ul className="mt-3 space-y-1.5">
                    {block.items.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-sm leading-6 text-text-secondary">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-border lg:sticky lg:top-24">
            <Image
              src="/images/pcb-smt-macro.webp"
              alt="Macro close-up of surface-mount components on a printed circuit board"
              fill
              sizes="(min-width: 1024px) 44vw, 90vw"
              className="object-cover"
            />
          </div>
        </Container>
      </section>

      <section className="bg-surface py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Component Sourcing & Rework"
            title="Support Beyond Assembly"
            description="Alongside SMT and through-hole assembly, Anvay Electronics offers BOM review and component procurement support, plus controlled rework and assembly assistance for suitable boards."
          />
        </Container>
      </section>

      <CtaSection />
    </>
  );
}
