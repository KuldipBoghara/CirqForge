import { Hero } from "@/components/home/Hero";
import { TrustStrip } from "@/components/home/TrustStrip";
import { ServicesPreview } from "@/components/home/ServicesPreview";
import { WhyAnvay } from "@/components/home/WhyAnvay";
import { ProcessPreview } from "@/components/home/ProcessPreview";
import { IndustriesPreview } from "@/components/home/IndustriesPreview";
import { CtaSection } from "@/components/home/CtaSection";
import { ContactPreview } from "@/components/home/ContactPreview";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "PCB Assembly & SMT Services in Rajkot, Gujarat | Anvay Electronics",
  description:
    "Anvay Electronics provides PCB assembly, SMT, through-hole and mixed-technology assembly services for prototypes, pilot builds and production in Rajkot, Gujarat.",
  path: "/",
});

export default function Home() {
  return (
    <>
      <Hero />
      <TrustStrip />
      <ServicesPreview />
      <WhyAnvay />
      <ProcessPreview />
      <IndustriesPreview />
      <CtaSection />
      <ContactPreview />
    </>
  );
}
