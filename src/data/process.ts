export type ProcessStepData = {
  number: string;
  title: string;
  description: string;
  details: string[];
};

export const processSteps: ProcessStepData[] = [
  {
    number: "01",
    title: "Enquiry",
    description: "Share your design files and requirements for an initial review.",
    details: [
      "Gerber files",
      "BOM",
      "Pick-and-Place / Centroid file",
      "PCB specifications",
      "Quantity",
      "Assembly requirements",
    ],
  },
  {
    number: "02",
    title: "Engineering Review",
    description: "We review your files for completeness and manufacturability.",
    details: [
      "BOM completeness",
      "Component availability",
      "PCB assembly method",
      "Package/footprint concerns",
      "Manufacturing constraints",
    ],
  },
  {
    number: "03",
    title: "Sourcing & Kitting",
    description: "Components are arranged according to your project's sourcing model.",
    details: [
      "Customer-supplied components",
      "Turnkey sourcing",
      "Partial sourcing",
      "Component substitution approval",
    ],
  },
  {
    number: "04",
    title: "PCB Assembly",
    description: "Boards move through a controlled assembly flow.",
    details: [
      "PCB preparation",
      "Solder paste application",
      "Component placement",
      "Reflow soldering",
      "Through-hole assembly",
      "Touch-up / rework",
    ],
  },
  {
    number: "05",
    title: "Inspection & Testing",
    description:
      "Boards are inspected at defined process checkpoints, with additional testing performed according to the customer's requirements and available test equipment.",
    details: ["Process checkpoints", "Visual inspection", "Customer-defined testing"],
  },
  {
    number: "06",
    title: "Packing & Delivery",
    description: "Boards are inspected, documented, packed and dispatched.",
    details: ["Final inspection", "Documentation", "Packaging", "Dispatch"],
  },
];
