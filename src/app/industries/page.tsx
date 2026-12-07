import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { IndustryCard } from "@/components/ui/IndustryCard";
import { Reveal } from "@/components/ui/Reveal";
import { CtaSection } from "@/components/home/CtaSection";
import { pageMetadata } from "@/lib/metadata";
import { industries } from "@/data/industries";

export const metadata = pageMetadata({
  title: "Industries We Support",
  description:
    "Anvay Electronics supports applications such as industrial automation, IoT and smart devices, consumer electronics, instrumentation and more.",
  path: "/industries",
});

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        eyebrow="Industries"
        title="Supporting Applications Such As..."
        description="Anvay Electronics works with electronics companies across a range of applications. Industries below describe example use cases, not formal certification or qualification for regulated sectors."
        breadcrumb={[{ label: "Industries" }]}
      />

      <section className="py-16 sm:py-20">
        <Container>
          <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {industries.map((industry, i) => (
              <Reveal as="li" key={industry.slug} delay={i * 0.05}>
                <IndustryCard industry={industry} />
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      <CtaSection />
    </>
  );
}
