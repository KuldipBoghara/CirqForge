import type { Industry } from "@/data/industries";

export function IndustryCard({ industry }: { industry: Industry }) {
  return (
    <div className="rounded-2xl border border-border bg-surface p-6">
      <h3 className="text-base font-semibold text-text">{industry.title}</h3>
      <p className="mt-2 text-sm leading-6 text-text-secondary">{industry.description}</p>
    </div>
  );
}
