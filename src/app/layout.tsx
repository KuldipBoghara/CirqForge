import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppFloatingButton } from "@/components/layout/WhatsAppFloatingButton";
import { MobileCtaBar } from "@/components/layout/MobileCtaBar";
import { site } from "@/lib/site";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "PCB Assembly & SMT Services in Rajkot, Gujarat | Anvay Electronics",
    template: `%s | ${site.name}`,
  },
  description:
    "Anvay Electronics provides PCB assembly, SMT, through-hole and mixed-technology assembly services for prototypes, pilot builds and production in Rajkot, Gujarat.",
  keywords: [
    "PCB assembly Rajkot",
    "PCB assembly Gujarat",
    "SMT assembly Rajkot",
    "PCBA manufacturer Gujarat",
    "PCB assembly India",
    "SMT PCB assembly",
    "THT assembly",
    "PCB prototype assembly",
    "electronics manufacturing Rajkot",
  ],
  openGraph: {
    title: "PCB Assembly & SMT Services in Rajkot, Gujarat | Anvay Electronics",
    description:
      "Anvay Electronics provides PCB assembly, SMT, through-hole and mixed-technology assembly services for prototypes, pilot builds and production in Rajkot, Gujarat.",
    url: site.url,
    siteName: site.name,
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  description: site.descriptor,
  url: site.url,
  slogan: site.tagline,
  telephone: site.phoneE164,
  address: {
    "@type": "PostalAddress",
    addressLocality: site.locality,
    addressRegion: site.region,
    addressCountry: "IN",
  },
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: site.name,
  url: site.url,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} antialiased`}>
      <body className="flex min-h-screen flex-col font-sans">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-white"
        >
          Skip to content
        </a>
        <Navbar />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
        <WhatsAppFloatingButton />
        <MobileCtaBar />
      </body>
    </html>
  );
}
