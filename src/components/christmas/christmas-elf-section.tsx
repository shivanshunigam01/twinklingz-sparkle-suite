import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { CHRISTMAS_PROMO_CONFIG } from "@/lib/christmas-promo.config";
import { isChristmasPromoUiActive } from "@/lib/christmas-promo.utils";
import { Button } from "@/components/ui/button";

export function ChristmasElfSection() {
  const active = isChristmasPromoUiActive();
  const videoRef = useRef<HTMLVideoElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const [shouldPlay, setShouldPlay] = useState(false);

  useEffect(() => {
    if (!active) return;
    const el = wrapRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        setShouldPlay(entry.isIntersecting);
      },
      { rootMargin: "0px", threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [active]);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    if (shouldPlay) void v.play().catch(() => undefined);
    else v.pause();
  }, [shouldPlay]);

  if (!active) return null;

  const { elfVideoSrc, elfPosterSrc, ctaPath } = CHRISTMAS_PROMO_CONFIG;

  return (
    <section
      className="bg-secondary px-5 py-16 lg:px-12 lg:py-24"
      aria-labelledby="elf-section-heading"
    >
      <div
        ref={wrapRef}
        className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-2 lg:gap-14"
      >
        <div className="mx-auto w-full max-w-[280px] lg:max-w-xs">
          <div className="xmas-elf-frame overflow-hidden rounded-2xl border-2 border-[var(--xmas-gold)]/50 bg-[var(--xmas-emerald)] shadow-lg">
            <video
              ref={videoRef}
              className="aspect-[9/16] w-full object-cover"
              src={elfVideoSrc}
              poster={elfPosterSrc}
              muted
              loop
              playsInline
              preload="metadata"
              aria-label="Twinklingz Christmas elf delivering sparkle"
            />
          </div>
          <p className="mt-3 text-center font-script text-lg text-muted-foreground">
            Our little elf is delivering sparkle
          </p>
        </div>
        <div className="text-center lg:text-left">
          <h2 id="elf-section-heading" className="font-display text-4xl text-primary sm:text-5xl">
            Unwrap the sparkle.
          </h2>
          <p className="mt-4 text-muted-foreground">
            Curated pieces for gifting — with {CHRISTMAS_PROMO_CONFIG.promoOfferLine.toLowerCase()}{" "}
            this season.
          </p>
          <Button asChild size="lg" className="xmas-gold-button mt-8 min-h-11 tracking-[0.12em]">
            <Link to={ctaPath}>Shop the Christmas Special</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
