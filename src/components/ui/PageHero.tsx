import { Container } from "@/components/ui/Container";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { PcbTraceOverlay } from "@/components/svg/PcbTraceOverlay";

export function PageHero({
  eyebrow,
  title,
  description,
  breadcrumb,
}: {
  eyebrow: string;
  title: string;
  description: string;
  breadcrumb: { label: string; href?: string }[];
}) {
  return (
    <section className="relative overflow-hidden border-b border-border bg-dark py-16 sm:py-20">
      <PcbTraceOverlay className="pointer-events-none absolute inset-0 h-full w-full text-white/10" />
      <Container className="relative">
        <Breadcrumb items={breadcrumb} />
        <p className="mt-6 text-xs font-semibold uppercase tracking-widest text-accent">
          {eyebrow}
        </p>
        <h1 className="mt-3 max-w-2xl text-3xl font-bold tracking-tight text-white sm:text-4xl">
          {title}
        </h1>
        <p className="mt-4 max-w-xl text-base leading-7 text-white/70">{description}</p>
      </Container>
    </section>
  );
}
