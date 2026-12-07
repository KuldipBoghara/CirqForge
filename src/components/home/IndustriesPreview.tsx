import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { IndustryCard } from "@/components/ui/IndustryCard";
import { Reveal } from "@/components/ui/Reveal";
import { CTAButton } from "@/components/ui/Button";
import { industries } from "@/data/industries";

export function IndustriesPreview() {
  return (
    <section className="bg-surface py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Industries"
          title="Supporting Applications Such As"
          description="From industrial automation to connected devices, Anvay Electronics supports a range of electronics applications with practical assembly services."
        />
        <ul className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {industries.slice(0, 4).map((industry, i) => (
            <Reveal as="li" key={industry.slug} delay={i * 0.06}>
              <IndustryCard industry={industry} />
            </Reveal>
          ))}
        </ul>
        <div className="mt-10">
          <CTAButton href="/industries">View All Industries</CTAButton>
        </div>
      </Container>
    </section>
  );
}
