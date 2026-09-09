export type Industry = {
  slug: string;
  title: string;
  description: string;
};

export const industries: Industry[] = [
  {
    slug: "industrial-automation",
    title: "Industrial Automation",
    description: "Control boards, sensor interfaces, controllers and machine electronics.",
  },
  {
    slug: "iot-smart-devices",
    title: "IoT & Smart Devices",
    description: "Connected devices, gateways, sensor products and embedded electronics.",
  },
  {
    slug: "consumer-electronics",
    title: "Consumer Electronics",
    description: "Electronic modules and control boards.",
  },
  {
    slug: "power-control",
    title: "Power & Control",
    description: "Power control, interfaces and industrial control electronics.",
  },
  {
    slug: "instrumentation",
    title: "Instrumentation",
    description: "Measurement and monitoring electronics.",
  },
  {
    slug: "embedded-systems",
    title: "Embedded Systems",
    description: "Embedded boards and controller modules for connected products.",
  },
  {
    slug: "automotive-ancillary",
    title: "Automotive Ancillary",
    description:
      "Suitable non-safety-critical electronic modules, subject to customer requirements.",
  },
];
