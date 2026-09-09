export function PcbTraceOverlay({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 800 600"
      fill="none"
      aria-hidden="true"
      preserveAspectRatio="xMidYMid slice"
    >
      <g stroke="currentColor" strokeWidth="1.5" opacity="0.5">
        <path d="M0 80 H180 L210 110 V220 L250 260 H420" />
        <path d="M60 0 V40 L100 80 H260 L300 40 V0" />
        <path d="M800 140 H620 L580 180 V320 L540 360 H360" />
        <path d="M740 600 V520 L700 480 H520" />
        <path d="M0 420 H120 L150 450 V600" />
        <path d="M800 460 H660 L630 490 V600" />
      </g>
      <g fill="currentColor">
        <circle cx="180" cy="80" r="4" />
        <circle cx="420" cy="260" r="4" />
        <circle cx="300" cy="0" r="4" />
        <circle cx="620" cy="140" r="4" />
        <circle cx="360" cy="360" r="4" />
        <circle cx="520" cy="480" r="4" />
        <circle cx="120" cy="420" r="4" />
        <circle cx="660" cy="460" r="4" />
      </g>
    </svg>
  );
}
