export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      className={className}
      role="img"
      aria-label="CirqForge mark"
      fill="none"
    >
      <path
        d="M28 10.5A14 14 0 1 0 28 29.5"
        stroke="currentColor"
        strokeWidth="3.4"
        strokeLinecap="round"
      />
      <path
        d="M28 10.5H33.5"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        opacity="0.55"
      />
      <path
        d="M28 29.5H33.5"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        opacity="0.55"
      />
      <circle cx="28" cy="10.5" r="2.4" fill="currentColor" />
      <circle cx="28" cy="29.5" r="2.4" fill="currentColor" />
      <circle cx="6.1" cy="20" r="2.4" fill="currentColor" />
      <circle cx="33.5" cy="10.5" r="1.4" fill="currentColor" opacity="0.55" />
      <circle cx="33.5" cy="29.5" r="1.4" fill="currentColor" opacity="0.55" />
    </svg>
  );
}
