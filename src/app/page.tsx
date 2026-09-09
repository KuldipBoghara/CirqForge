import { Hero } from "@/components/home/Hero";
import { TrustStrip } from "@/components/home/TrustStrip";
import { ServicesPreview } from "@/components/home/ServicesPreview";
import { WhyCirqForge } from "@/components/home/WhyCirqForge";
import { ProcessPreview } from "@/components/home/ProcessPreview";
import { IndustriesPreview } from "@/components/home/IndustriesPreview";
import { CtaSection } from "@/components/home/CtaSection";
import { ContactPreview } from "@/components/home/ContactPreview";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "PCB Assembly & SMT Services in Rajkot, Gujarat | CirqForge",
  description:
    "CirqForge provides PCB assembly, SMT, through-hole and mixed-technology assembly services for prototypes, pilot builds and production in Rajkot, Gujarat.",
  path: "/",
});

export default function Home() {
  return (
    <>
      <Hero />
      <TrustStrip />
      <ServicesPreview />
      <WhyCirqForge />
      <ProcessPreview />
      <IndustriesPreview />
      <CtaSection />
      <ContactPreview />
    </>
  );
}
