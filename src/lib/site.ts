export const site = {
  name: "Anvay Electronics",
  descriptor: "PCB Assembly & Electronics Manufacturing",
  tagline: "Precision in Every Connection.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://anvayelectronics.com",
  locality: "Rajkot",
  region: "Gujarat",
  country: "India",
  location: "Rajkot, Gujarat, India",
  phoneDisplay: "+91 91069 11156",
  phoneE164: "+919106911156",
  whatsappNumber: "919106911156",
  email: "bogharakuldip@gmail.com",
  whatsappDefaultMessage:
    "Hello Anvay Electronics, I would like to discuss PCB assembly for my project. I can share the Gerber, BOM and Pick-and-Place files.",
} as const;

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "Capabilities", href: "/capabilities" },
  { label: "Services", href: "/services" },
  { label: "Process", href: "/process" },
  { label: "Quality", href: "/quality" },
  { label: "Industries", href: "/industries" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;

export const footerLegalLinks = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
] as const;
