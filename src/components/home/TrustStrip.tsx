import { FlaskConical, Layers, PackageSearch, MapPin } from "lucide-react";
import { Container } from "@/components/ui/Container";

const items = [
  { icon: FlaskConical, label: "Prototype & Low-Volume Friendly" },
  { icon: Layers, label: "SMT + Through-Hole Assembly" },
  { icon: PackageSearch, label: "Component Sourcing Support" },
  { icon: MapPin, label: "Rajkot, Gujarat Based" },
];

export function TrustStrip() {
  return (
    <section className="border-y border-border bg-surface py-8">
      <Container>
        <ul className="grid grid-cols-2 gap-6 lg:grid-cols-4">
          {items.map(({ icon: Icon, label }) => (
            <li key={label} className="flex items-center gap-3">
              <Icon className="h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
              <span className="text-sm font-medium text-text">{label}</span>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
