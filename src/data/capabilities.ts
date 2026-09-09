export type CapabilityStatus = "available" | "core" | "support" | "subject" | "not-offered";

export type Capability = {
  name: string;
  status: CapabilityStatus;
  note: string;
};

export const capabilityStatusLabel: Record<CapabilityStatus, string> = {
  available: "Available",
  core: "Core Offering",
  support: "Support",
  subject: "Subject to Review",
  "not-offered": "Not Yet Offered",
};

export const capabilities: Capability[] = [
  { name: "SMT Assembly", status: "available", note: "Surface-mount placement and reflow soldering." },
  { name: "Through-Hole Assembly", status: "available", note: "Manual and supported through-hole insertion." },
  { name: "Mixed Technology", status: "available", note: "Combined SMT and through-hole on one board." },
  { name: "Single-Sided Assembly", status: "available", note: "Single-sided boards, either technology." },
  { name: "Double-Sided Assembly", status: "subject", note: "Subject to current process capability for your board." },
  { name: "Prototype Builds", status: "core", note: "Single-unit and small engineering-sample builds." },
  { name: "Pilot Production", status: "core", note: "Small-batch runs ahead of full production." },
  { name: "Low-Volume Production", status: "core", note: "Recurring low-to-medium volume assembly." },
  { name: "Component Sourcing", status: "support", note: "BOM review and procurement assistance." },
  { name: "Rework", status: "subject", note: "Subject to board design and component type." },
  { name: "DFM / Assembly-Readiness Review", status: "available", note: "Practical feedback before production begins." },
  { name: "Testing", status: "subject", note: "Defined per project, based on available test equipment." },
  { name: "AOI", status: "not-offered", note: "Not yet installed — not currently offered." },
  { name: "SPI", status: "not-offered", note: "Not yet installed — not currently offered." },
  { name: "X-Ray Inspection", status: "not-offered", note: "Not yet installed — not currently offered." },
];
