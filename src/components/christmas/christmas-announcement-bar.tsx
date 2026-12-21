import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { X } from "lucide-react";
import { CHRISTMAS_PROMO_CONFIG } from "@/lib/christmas-promo.config";
import { FairyLights } from "@/components/christmas/fairy-lights";
import {
  FAIRY_LIGHTS_HEIGHT_PX,
  isChristmasPromoUiActive,
  PROMO_BAR_HEIGHT_PX,
} from "@/lib/christmas-promo.utils";
import { readSessionFlag, writeSessionFlag } from "@/lib/christmas-promo.storage";
import { cn } from "@/lib/utils";

export function ChristmasAnnouncementBar() {
  const active = isChristmasPromoUiActive();
  const [dismissed, setDismissed] = useState(true);

  useEffect(() => {
    if (!active) {
      setDismissed(true);
      return;
    }
    setDismissed(readSessionFlag(CHRISTMAS_PROMO_CONFIG.storageKeys.announcementDismissed));
  }, [active]);

  const visible = active && !dismissed;
  const [showLights, setShowLights] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 390px)");
    const sync = () => setShowLights(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  const lightsH = visible && showLights ? FAIRY_LIGHTS_HEIGHT_PX : 0;
  const totalTop = visible ? PROMO_BAR_HEIGHT_PX + lightsH : 0;

  useEffect(() => {
    document.documentElement.style.setProperty("--twinklingz-promo-bar-height", `${totalTop}px`);
    document.documentElement.style.setProperty("--twinklingz-fairy-lights-height", `${lightsH}px`);
    return () => {
      document.documentElement.style.setProperty("--twinklingz-promo-bar-height", "0px");
      document.documentElement.style.setProperty("--twinklingz-fairy-lights-height", "0px");
    };
  }, [totalTop, lightsH]);

  if (!visible) return null;

  const dismiss = () => {
    writeSessionFlag(CHRISTMAS_PROMO_CONFIG.storageKeys.announcementDismissed);
    setDismissed(true);
  };

  return (
    <>
      <div
        className={cn(
          "fixed inset-x-0 top-0 z-[60] flex h-9 min-h-9 items-center justify-center gap-1 border-b border-[var(--xmas-gold)]/40 px-11",
          "christmas-announcement-bar text-[10px] font-semibold leading-tight tracking-[0.06em] text-[var(--xmas-cream)] sm:text-xs sm:tracking-[0.08em]",
        )}
        role="region"
        aria-label="Christmas promotion"
      >
        <Link
          to={CHRISTMAS_PROMO_CONFIG.ctaPath}
          className="line-clamp-2 text-center text-[var(--xmas-gold)] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--xmas-gold)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--xmas-emerald)]"
        >
          {CHRISTMAS_PROMO_CONFIG.announcementText}
        </Link>
        <button
          type="button"
          onClick={dismiss}
          className="absolute right-1 top-1/2 flex size-11 min-h-11 min-w-11 -translate-y-1/2 items-center justify-center rounded-sm text-[var(--xmas-cream)] hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--xmas-gold)]"
          aria-label="Dismiss Christmas promotion banner"
        >
          <X className="size-4" aria-hidden />
        </button>
      </div>
      {showLights ? (
        <div
          className="pointer-events-none fixed inset-x-0 z-[59] hidden h-6 bg-[var(--xmas-emerald)] sm:block"
          style={{ top: PROMO_BAR_HEIGHT_PX }}
          aria-hidden
        >
          <FairyLights className="h-full w-full opacity-90" />
        </div>
      ) : null}
    </>
  );
}
