import { useEffect, useState } from "react";
import { CHRISTMAS_PROMO_CONFIG } from "@/lib/christmas-promo.config";
import { isPromoPastEndDate } from "@/lib/christmas-promo.utils";

type Parts = { days: number; hours: number; minutes: number; seconds: number };

function getParts(): Parts | null {
  const iso = CHRISTMAS_PROMO_CONFIG.offerEndDateIso?.trim();
  if (!iso || isPromoPastEndDate()) return null;
  const end = new Date(`${iso}T23:59:59.999Z`).getTime();
  const diff = end - Date.now();
  if (diff <= 0) return null;
  return {
    days: Math.floor(diff / 86_400_000),
    hours: Math.floor((diff / 3_600_000) % 24),
    minutes: Math.floor((diff / 60_000) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

function Box({ label, value }: { label: string; value: number }) {
  return (
    <div className="xmas-countdown-box flex min-w-[4.25rem] flex-1 flex-col items-center rounded-sm border border-[var(--xmas-gold)]/35 bg-black/20 px-2 py-2 sm:min-w-[5rem] sm:px-3 sm:py-3">
      <span className="font-display text-2xl leading-none text-[var(--xmas-cream)] sm:text-3xl">
        {String(value).padStart(2, "0")}
      </span>
      <span className="mt-1 text-[9px] font-semibold tracking-[0.2em] text-[var(--xmas-gold)] sm:text-[10px]">
        {label}
      </span>
    </div>
  );
}

export function ChristmasCountdown() {
  const [parts, setParts] = useState<Parts | null>(() => getParts());

  useEffect(() => {
    const tick = () => setParts(getParts());
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  if (!parts) return null;

  return (
    <div
      className="mt-8 flex w-full max-w-md gap-2 sm:gap-3"
      role="timer"
      aria-live="polite"
      aria-label="Time remaining on Christmas offer"
    >
      <Box label="DAYS" value={parts.days} />
      <Box label="HRS" value={parts.hours} />
      <Box label="MINS" value={parts.minutes} />
      <Box label="SECS" value={parts.seconds} />
    </div>
  );
}
