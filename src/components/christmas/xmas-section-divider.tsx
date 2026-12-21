export function XmasSectionDivider() {
  return (
    <div className="xmas-only flex justify-center py-6" aria-hidden>
      <svg
        width="120"
        height="24"
        viewBox="0 0 120 24"
        className="text-[var(--xmas-gold)] opacity-70"
      >
        <path
          fill="currentColor"
          d="M60 2l1.8 5.5H67l-4.6 3.3 1.8 5.5L60 13l-4.2 3.3 1.8-5.5L53 7.5h5.2L60 2zm-28 8l1 3.2h3.2l-2.6 1.9.9 3.2-2.5-1.8-2.5 1.8.9-3.2-2.6-1.9h3.2L32 10zm56 0l1 3.2h3.2l-2.6 1.9.9 3.2-2.5-1.8-2.5 1.8.9-3.2-2.6-1.9h3.2L88 10z"
        />
        <circle cx="60" cy="20" r="1.5" fill="currentColor" />
      </svg>
    </div>
  );
}
