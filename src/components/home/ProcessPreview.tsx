import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CTAButton } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { processSteps } from "@/data/process";

export function ProcessPreview() {
  return (
    <section className="py-20 sm:py-28">
      <Container>
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading eyebrow="Process" title="From Enquiry to Delivery" />
          <CTAButton href="/process">See Our Process</CTAButton>
        </div>

        <ol className="mt-12 grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:grid-cols-6">
          {processSteps.map((step, i) => (
            <Reveal as="li" key={step.number} delay={i * 0.06} className="relative">
              <div className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-accent text-sm font-bold text-accent">
                {step.number}
              </div>
              <h3 className="mt-3 text-sm font-semibold text-text">{step.title}</h3>
              {i < processSteps.length - 1 && (
                <div
                  className="absolute top-[22px] left-11 hidden h-px w-[calc(100%-2.75rem)] bg-border lg:block"
                  aria-hidden="true"
                />
              )}
            </Reveal>
          ))}
        </ol>
      </Container>
    </section>
  );
}
