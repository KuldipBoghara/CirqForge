import Link from "next/link";
import type { ReactNode } from "react";

type CommonProps = {
  href: string;
  children: ReactNode;
  icon?: ReactNode;
  external?: boolean;
  className?: string;
};

const base =
  "inline-flex items-center justify-center gap-2 rounded-lg px-6 py-3 text-sm font-semibold transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2";

export function CTAButton({ href, children, icon, external, className = "" }: CommonProps) {
  return (
    <Link
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className={`${base} bg-accent text-white hover:bg-accent-dark ${className}`}
    >
      {icon}
      {children}
    </Link>
  );
}

export function SecondaryButton({
  href,
  children,
  icon,
  external,
  className = "",
  inverted = false,
}: CommonProps & { inverted?: boolean }) {
  const variant = inverted
    ? "border border-white/25 bg-transparent text-white hover:border-accent hover:text-accent"
    : "border border-border bg-white text-text hover:border-accent hover:text-accent";
  return (
    <Link
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className={`${base} ${variant} ${className}`}
    >
      {icon}
      {children}
    </Link>
  );
}
