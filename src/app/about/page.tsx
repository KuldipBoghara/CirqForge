import { Target, Eye, MessageSquareText, TrendingUp, Lock } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { ImageWithCaption } from "@/components/ui/ImageWithCaption";
import { Reveal } from "@/components/ui/Reveal";
import { CtaSection } from "@/components/home/CtaSection";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "About Anvay Electronics",
  description:
    "Anvay Electronics is being built to provide responsive, practical PCB assembly support for businesses in Rajkot, Gujarat that need dependable production.",
  path: "/about",
});

const values = [
  { icon: Target, title: "Precision" },
  { icon: Eye, title: "Transparency" },
  { icon: MessageSquareText, title: "Responsiveness" },
  { icon: TrendingUp, title: "Continuous Improvement" },
  { icon: Lock, title: "Customer Confidentiality" },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title="Building a Reliable PCB Assembly Partner in Gujarat"
        description="Built to Make Electronics Manufacturing Simpler."
        breadcrumb={[{ label: "About" }]}
      />

      <section className="py-16 sm:py-20">
        <Container className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-base leading-7 text-text-secondary">
              Anvay Electronics is being built to provide responsive, practical PCB assembly support
              for businesses that need dependable production without unnecessary complexity.
              We work with electronics product companies, hardware startups and manufacturers
              who need a partner that communicates clearly from first enquiry through delivery.
            </p>
            <p className="mt-4 text-base leading-7 text-text-secondary">
              Rather than positioning around scale we don&rsquo;t yet have, we focus on what we
              can control today: a controlled assembly process, honest capability statements,
              and a local, Rajkot-based team that is easy to reach.
            </p>
          </div>
          <ImageWithCaption
            src="/images/hand-soldering-electronics.webp"
            alt="Hand-soldering an electronic component onto a circuit board"
            caption="Illustrative image of electronics assembly work"
          />
        </Container>
      </section>

      <section className="bg-surface py-16 sm:py-20">
        <Container>
          <h2 className="text-2xl font-bold tracking-tight text-text">Our Values</h2>
          <ul className="mt-8 grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-5">
            {values.map((value, i) => (
              <Reveal as="li" key={value.title} delay={i * 0.05} className="flex flex-col items-center gap-3 text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-accent/10 text-accent">
                  <value.icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <span className="text-sm font-medium text-text">{value.title}</span>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      <CtaSection />
    </>
  );
}
