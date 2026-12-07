import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { pageMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Privacy Policy",
  description: "How Anvay Electronics handles information shared through this website.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Privacy Policy"
        description="How we handle information shared through this website."
        breadcrumb={[{ label: "Privacy Policy" }]}
      />
      <section className="py-16 sm:py-20">
        <Container className="max-w-2xl space-y-6 text-sm leading-6 text-text-secondary">
          <p>
            This website does not use a contact form or backend database. Information you
            choose to share — such as project files, phone numbers or email content — is sent
            directly to {site.name} via WhatsApp, phone or email, and is used only to respond
            to your enquiry and prepare a quotation.
          </p>
          <p>
            We do not sell or share your information with third parties. Files shared for a
            PCB assembly quote (Gerber, BOM, Pick-and-Place) are treated as confidential and
            used only for the purpose of reviewing and quoting your project.
          </p>
          <p>
            This is a placeholder policy for an early-stage business website. It will be
            reviewed and expanded as the company&rsquo;s data-handling practices are formalized.
          </p>
        </Container>
      </section>
    </>
  );
}
