"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { CTAButton, SecondaryButton } from "@/components/ui/Button";
import { PcbTraceOverlay } from "@/components/svg/PcbTraceOverlay";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-white pcb-grid-bg">
      <PcbTraceOverlay className="pointer-events-none absolute inset-0 h-full w-full text-accent/20" />
      <Container className="relative grid grid-cols-1 items-center gap-12 py-16 sm:py-20 lg:grid-cols-2 lg:py-28">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <p className="text-xs font-semibold uppercase tracking-widest text-accent">
            PCB Assembly &amp; Electronics Manufacturing
          </p>
          <h1 className="mt-4 text-4xl font-bold tracking-tight text-text sm:text-5xl">
            Precision PCB Assembly for Prototypes, Pilot Builds &amp; Production
          </h1>
          <p className="mt-5 max-w-lg text-base leading-7 text-text-secondary">
            Anvay Electronics helps electronics companies turn PCB designs into reliable assembled
            boards through controlled SMT, through-hole and mixed-technology assembly.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <CTAButton href="/contact" icon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}>
              Get a PCB Assembly Quote
            </CTAButton>
            <SecondaryButton href="/capabilities">Explore Capabilities</SecondaryButton>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, ease: "easeOut", delay: 0.15 }}
          className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-border shadow-xl"
        >
          <Image
            src="/images/pcb-assembly-hero.webp"
            alt="Close-up of an assembled printed circuit board with surface-mount components"
            fill
            priority
            sizes="(min-width: 1024px) 44vw, 90vw"
            className="object-cover"
          />
        </motion.div>
      </Container>
    </section>
  );
}
