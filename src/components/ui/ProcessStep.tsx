import type { ProcessStepData } from "@/data/process";

export function ProcessStep({
  step,
  detailed = false,
}: {
  step: ProcessStepData;
  detailed?: boolean;
}) {
  return (
    <div className="relative flex flex-col rounded-2xl border border-border bg-surface p-6">
      <span className="text-sm font-bold tracking-wider text-accent">{step.number}</span>
      <h3 className="mt-2 text-lg font-semibold text-text">{step.title}</h3>
      <p className="mt-2 text-sm leading-6 text-text-secondary">{step.description}</p>
      {detailed && (
        <ul className="mt-4 space-y-1.5 border-t border-border pt-4">
          {step.details.map((d) => (
            <li key={d} className="flex items-start gap-2 text-sm text-text-secondary">
              <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" aria-hidden="true" />
              {d}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
