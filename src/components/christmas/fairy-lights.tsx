/** Thin gold fairy-light strand — decorative only. */
export function FairyLights({ className }: { className?: string }) {
  const bulbs = Array.from({ length: 18 }, (_, i) => i);
  return (
    <svg
      className={className}
      viewBox="0 0 720 24"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden
      role="presentation"
    >
      <path
        d="M0 14 Q90 6 180 14 T360 14 T540 14 T720 14"
        fill="none"
        stroke="var(--xmas-gold)"
        strokeOpacity="0.45"
        strokeWidth="1"
      />
      {bulbs.map((i) => (
        <g key={i} transform={`translate(${i * 40 + 8}, ${i % 2 === 0 ? 10 : 14})`}>
          <ellipse
            rx="3.5"
            ry="5"
            className="xmas-fairy-bulb"
            style={{ animationDelay: `${(i % 7) * 0.35}s` }}
            fill="var(--xmas-gold)"
            fillOpacity="0.85"
          />
        </g>
      ))}
    </svg>
  );
}
