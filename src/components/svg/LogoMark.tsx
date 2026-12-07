// "A" drawn as two PCB traces meeting at one solder node (anvay = connection).
// Keep src/app/icon.svg in sync when changing this shape.
export function LogoMark({
  className,
  color = "currentColor",
  size,
}: {
  className?: string;
  color?: string;
  size?: number;
}) {
  return (
    <svg
      viewBox="0 0 40 40"
      width={size}
      height={size}
      className={className}
      role="img"
      aria-label="Anvay Electronics mark"
      fill="none"
    >
      <path
        d="M8 33 L20 7.5 L32 33"
        stroke={color}
        strokeWidth="3.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M12.6 24 H27.4" stroke={color} strokeWidth="2.6" strokeLinecap="round" opacity="0.7" />
      <circle cx="20" cy="7.5" r="3.4" fill={color} />
      <circle cx="8" cy="33" r="2.4" fill={color} />
      <circle cx="32" cy="33" r="2.4" fill={color} />
    </svg>
  );
}
