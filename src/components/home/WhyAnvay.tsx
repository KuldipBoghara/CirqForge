import { MessageSquare, Layers3, ClipboardCheck, Lightbulb } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

const points = [
  {
    icon: MessageSquare,
    title: "Responsive Communication",
    description: "Clear communication from enquiry through production.",
  },
  {
    icon: Layers3,
    title: "Flexible Production",
    description: "Support for prototypes, pilot batches and recurring builds.",
  },
  {
    icon: ClipboardCheck,
    title: "Process Discipline",
    description: "Documented work instructions, controlled soldering processes and inspection checkpoints.",
  },
  {
    icon: Lightbulb,
    title: "Engineering Mindset",
    description: "Assembly-readiness review and practical feedback when manufacturing issues are identified.",
  },
];

export function WhyAnvay() {
  return (
    <section className="bg-surface py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Why Anvay Electronics"
          title="A Practical Manufacturing Partner, Not Just a Production Line"
        />
        <ul className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {points.map((point, i) => (
            <Reveal as="li" key={point.title} delay={i * 0.06}>
              <div className="h-full rounded-2xl border border-border bg-white p-6">
                <point.icon className="h-6 w-6 text-accent" aria-hidden="true" />
                <h3 className="mt-4 text-base font-semibold text-text">{point.title}</h3>
                <p className="mt-2 text-sm leading-6 text-text-secondary">{point.description}</p>
              </div>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}
