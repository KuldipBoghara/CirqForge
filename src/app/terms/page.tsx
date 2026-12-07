import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { pageMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Terms",
  description: "Terms of use for the Anvay Electronics website.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Terms"
        description="Terms of use for this website."
        breadcrumb={[{ label: "Terms" }]}
      />
      <section className="py-16 sm:py-20">
        <Container className="max-w-2xl space-y-6 text-sm leading-6 text-text-secondary">
          <p>
            This website describes {site.name}&rsquo;s planned and current PCB assembly
            capabilities. Capabilities marked as planned or subject to review are not yet
            confirmed and should not be relied upon until verified directly with our team.
          </p>
          <p>
            Requesting a quote through WhatsApp, phone or email does not create a binding
            order. Pricing, lead times and capacity are confirmed in writing on a per-project
            basis after engineering review.
          </p>
          <p>
            This is a placeholder terms page for an early-stage business website and will be
            reviewed as the company&rsquo;s commercial terms are finalized.
          </p>
        </Container>
      </section>
    </>
  );
}
