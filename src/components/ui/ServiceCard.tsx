import Link from "next/link";
import {
  Cpu,
  PlugZap,
  Layers,
  FlaskConical,
  PackageSearch,
  Wrench,
  ArrowRight,
} from "lucide-react";
import type { Service } from "@/data/services";

const icons = {
  cpu: Cpu,
  "plug-zap": PlugZap,
  layers: Layers,
  "flask-conical": FlaskConical,
  "package-search": PackageSearch,
  wrench: Wrench,
} as const;

export function ServiceCard({ service }: { service: Service }) {
  const Icon = icons[service.icon];
  return (
    <div className="group flex h-full flex-col rounded-2xl border border-border bg-surface p-6 transition-colors duration-200 hover:border-accent">
      <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-lg bg-accent/10 text-accent">
        <Icon className="h-5 w-5" aria-hidden="true" />
      </div>
      <h3 className="text-lg font-semibold text-text">{service.title}</h3>
      <p className="mt-2 flex-1 text-sm leading-6 text-text-secondary">
        {service.shortDescription}
      </p>
      <Link
        href={service.href}
        className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-accent"
      >
        Learn more
        <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
      </Link>
    </div>
  );
}
