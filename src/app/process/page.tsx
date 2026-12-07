import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { ProcessStep } from "@/components/ui/ProcessStep";
import { Reveal } from "@/components/ui/Reveal";
import { CtaSection } from "@/components/home/CtaSection";
import { pageMetadata } from "@/lib/metadata";
import { processSteps } from "@/data/process";

export const metadata = pageMetadata({
  title: "Manufacturing Process",
  description:
    "Anvay Electronics' PCB assembly process: enquiry, engineering review, sourcing and kitting, assembly, inspection and testing, packing and delivery.",
  path: "/process",
});

export default function ProcessPage() {
  return (
    <>
      <PageHero
        eyebrow="Process"
        title="From Files to Finished Boards"
        description="A six-step manufacturing flow designed for clear communication and predictable handoffs, from your first enquiry to delivery."
        breadcrumb={[{ label: "Process" }]}
      />

      <section className="py-16 sm:py-20">
        <Container>
          <ol className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {processSteps.map((step, i) => (
              <Reveal as="li" key={step.number} delay={i * 0.05}>
                <ProcessStep step={step} detailed />
              </Reveal>
            ))}
          </ol>
        </Container>
      </section>

      <CtaSection />
    </>
  );
}
