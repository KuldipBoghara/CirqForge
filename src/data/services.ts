export type Service = {
  slug: string;
  title: string;
  shortDescription: string;
  icon: "cpu" | "plug-zap" | "layers" | "flask-conical" | "package-search" | "wrench";
  href: string;
};

export const services: Service[] = [
  {
    slug: "smt-assembly",
    title: "SMT Assembly",
    shortDescription:
      "Surface-mount component placement and reflow assembly for compact, production-ready PCBs.",
    icon: "cpu",
    href: "/services#smt",
  },
  {
    slug: "through-hole-assembly",
    title: "Through-Hole Assembly",
    shortDescription:
      "Manual or supported through-hole assembly for connectors, terminals and larger components.",
    icon: "plug-zap",
    href: "/services#tht",
  },
  {
    slug: "mixed-technology",
    title: "Mixed Technology",
    shortDescription: "SMT and through-hole assembly for boards requiring both technologies.",
    icon: "layers",
    href: "/services#mixed",
  },
  {
    slug: "prototype-pilot-builds",
    title: "Prototype & Pilot Builds",
    shortDescription:
      "Flexible support for prototypes, engineering samples and pilot production.",
    icon: "flask-conical",
    href: "/services#prototype",
  },
  {
    slug: "component-sourcing",
    title: "Component Sourcing",
    shortDescription: "Support with BOM review and component procurement where required.",
    icon: "package-search",
    href: "/capabilities#sourcing",
  },
  {
    slug: "rework-support",
    title: "Rework & Assembly Support",
    shortDescription: "Controlled rework and assembly assistance for suitable boards.",
    icon: "wrench",
    href: "/capabilities#rework",
  },
];
