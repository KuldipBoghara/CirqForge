import Image from "next/image";
import { PackageCheck, ClipboardList, Search, History, FileCheck2 } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { QualityFeature } from "@/components/ui/QualityFeature";
import { Reveal } from "@/components/ui/Reveal";
import { CtaSection } from "@/components/home/CtaSection";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Quality",
  description:
    "Quality built into Anvay Electronics' PCB assembly process: incoming control, process control, inspection, traceability and customer requirements.",
  path: "/quality",
});

const features = [
  {
    icon: PackageCheck,
    title: "Incoming Control",
    description: "Check PCBs and components against agreed specifications.",
  },
  {
    icon: ClipboardList,
    title: "Process Control",
    description: "Controlled soldering profiles, work instructions and production checks.",
  },
  {
    icon: Search,
    title: "Inspection",
    description: "Visual and/or automated inspection depending on actual installed capability.",
  },
  {
    icon: History,
    title: "Traceability",
    description: "Job, component and production records maintained to the level supported by our current system.",
  },
  {
    icon: FileCheck2,
    title: "Customer Requirements",
    description: "Boards built according to approved BOM, drawings, assembly instructions and test requirements.",
  },
];

export default function QualityPage() {
  return (
    <>
      <PageHero
        eyebrow="Quality"
        title="Quality Built Into the Process"
        description="Rather than a single inspection at the end, quality checkpoints are built into each stage of assembly."
        breadcrumb={[{ label: "Quality" }]}
      />

      <section className="py-16 sm:py-20">
        <Container className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:items-start">
          <ul className="space-y-5">
            {features.map((f, i) => (
              <Reveal as="li" key={f.title} delay={i * 0.06}>
                <QualityFeature {...f} />
              </Reveal>
            ))}
          </ul>
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-border lg:sticky lg:top-24">
            <Image
              src="/images/component-chip-closeup.webp"
              alt="Close-up of an integrated circuit component on a circuit board during inspection"
              fill
              sizes="(min-width: 1024px) 44vw, 90vw"
              className="object-cover"
            />
          </div>
        </Container>
      </section>

      <section className="bg-surface py-16 sm:py-20">
        <Container className="max-w-2xl">
          <p className="text-sm leading-6 text-text-secondary">
            Anvay Electronics does not claim ISO or IPC certification, and does not use AOI, SPI or
            X-ray inspection until such equipment and processes are actually installed and
            verified. Quality documentation such as assembly specifications, inspection
            checklists and certificates of conformance will be made available here as they
            come into regular use.
          </p>
        </Container>
      </section>

      <CtaSection />
    </>
  );
}
