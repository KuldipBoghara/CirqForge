import { site } from "@/lib/site";

export function whatsappUrl(message: string = site.whatsappDefaultMessage): string {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function telUrl(): string {
  return `tel:${site.phoneE164}`;
}

export function mailUrl(subject?: string): string {
  return `mailto:${site.email}${subject ? `?subject=${encodeURIComponent(subject)}` : ""}`;
}
