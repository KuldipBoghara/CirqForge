import { LogoMark } from "@/components/svg/LogoMark";

export function Logo({
  className,
  markClassName = "text-accent",
  textClassName = "text-text",
}: {
  className?: string;
  markClassName?: string;
  textClassName?: string;
}) {
  return (
    <span className={`inline-flex items-center gap-2 ${className ?? ""}`}>
      <LogoMark className={`h-8 w-8 shrink-0 ${markClassName}`} />
      <span className={`text-lg font-bold tracking-tight ${textClassName}`}>
        Anvay <span className="text-accent">Electronics</span>
      </span>
    </span>
  );
}
