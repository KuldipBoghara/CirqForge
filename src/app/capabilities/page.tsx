import { CheckCircle2, Circle, HelpCircle, XCircle } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { CtaSection } from "@/components/home/CtaSection";
import { pageMetadata } from "@/lib/metadata";
import { capabilities, capabilityStatusLabel, type CapabilityStatus } from "@/data/capabilities";

export const metadata = pageMetadata({
  title: "PCB Assembly Capabilities",
  description:
    "Anvay Electronics' PCB assembly capabilities: SMT, through-hole, mixed technology, prototype and low-volume production, component sourcing and DFM review.",
  path: "/capabilities",
});

const statusStyles: Record<CapabilityStatus, { icon: typeof CheckCircle2; className: string }> = {
  available: { icon: CheckCircle2, className: "text-accent" },
  core: { icon: CheckCircle2, className: "text-accent" },
  support: { icon: Circle, className: "text-text-secondary" },
  subject: { icon: HelpCircle, className: "text-amber-600" },
  "not-offered": { icon: XCircle, className: "text-text-secondary/60" },
};

export default function CapabilitiesPage() {
  return (
    <>
      <PageHero
        eyebrow="Capabilities"
        title="PCB Assembly Capabilities"
        description="From prototype builds to recurring production, Anvay Electronics provides practical assembly services designed around your board, volume and production requirements."
        breadcrumb={[{ label: "Capabilities" }]}
      />

      <section className="py-16 sm:py-20">
        <Container>
          <div className="overflow-x-auto rounded-2xl border border-border">
            <table className="w-full min-w-150 border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-border bg-surface">
                  <th className="px-5 py-4 font-semibold text-text">Capability</th>
                  <th className="px-5 py-4 font-semibold text-text">Status</th>
                  <th className="px-5 py-4 font-semibold text-text">Notes</th>
                </tr>
              </thead>
              <tbody>
                {capabilities.map((cap) => {
                  const { icon: Icon, className } = statusStyles[cap.status];
                  return (
                    <tr key={cap.name} className="border-b border-border last:border-0 odd:bg-white even:bg-surface/50">
                      <td className="px-5 py-4 font-medium text-text">{cap.name}</td>
                      <td className="px-5 py-4">
                        <span className={`inline-flex items-center gap-1.5 font-medium ${className}`}>
                          <Icon className="h-4 w-4" aria-hidden="true" />
                          {capabilityStatusLabel[cap.status]}
                        </span>
                      </td>
                      <td className="px-5 py-4 text-text-secondary">{cap.note}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p className="mt-6 max-w-2xl text-sm text-text-secondary">
            Capabilities marked &ldquo;Subject to Review&rdquo; depend on your specific board
            design and are confirmed during engineering review. AOI, SPI and X-ray inspection
            are not currently installed and are not offered.
          </p>
        </Container>
      </section>

      <CtaSection />
    </>
  );
}
