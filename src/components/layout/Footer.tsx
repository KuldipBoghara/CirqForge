import Link from "next/link";
import { Phone, MessageCircle, MapPin } from "lucide-react";
import { Logo } from "@/components/svg/Logo";
import { Container } from "@/components/ui/Container";
import { navLinks, footerLegalLinks, site } from "@/lib/site";
import { whatsappUrl, telUrl } from "@/lib/whatsapp";

export function Footer() {
  return (
    <footer className="border-t border-border bg-dark pb-28 pt-16 text-white/70 sm:pb-16">
      <Container>
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Logo textClassName="text-white" />
            <p className="mt-4 max-w-xs text-sm leading-6">{site.descriptor}</p>
            <p className="mt-4 flex items-center gap-2 text-sm">
              <MapPin className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
              {site.location}
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white">Site</h3>
            <ul className="mt-4 space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white">Get in touch</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a href={telUrl()} className="inline-flex items-center gap-2 hover:text-white">
                  <Phone className="h-4 w-4 text-accent" aria-hidden="true" />
                  {site.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={whatsappUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-white"
                >
                  <MessageCircle className="h-4 w-4 text-accent" aria-hidden="true" />
                  WhatsApp Us
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white">Legal</h3>
            <ul className="mt-4 space-y-2.5">
              {footerLegalLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-6 text-xs text-white/50">
          © {new Date().getFullYear()} {site.name}. All rights reserved.
        </div>
      </Container>
    </footer>
  );
}
