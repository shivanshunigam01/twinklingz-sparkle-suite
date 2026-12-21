import { Link } from "@tanstack/react-router";
import { CHRISTMAS_PROMO_CONFIG } from "@/lib/christmas-promo.config";
import { isChristmasPromoUiActive } from "@/lib/christmas-promo.utils";
import { ChristmasCountdown } from "@/components/christmas/christmas-countdown";
import { Button } from "@/components/ui/button";

export function ChristmasCampaignSection() {
  if (!isChristmasPromoUiActive()) return null;

  const { promoOfferLine, ctaPath, offerEndDateLabel, couponCode } = CHRISTMAS_PROMO_CONFIG;
  const code = couponCode.trim();

  return (
    <section
      className="xmas-campaign-section relative overflow-hidden px-5 py-16 text-[var(--xmas-cream)] lg:px-12 lg:py-20"
      aria-labelledby="xmas-campaign-heading"
    >
      <div className="relative mx-auto flex max-w-6xl flex-col items-center text-center lg:flex-row lg:items-center lg:gap-16 lg:text-left">
        <div className="flex-1">
          <p className="text-[10px] font-semibold tracking-[0.32em] text-[var(--xmas-gold)] sm:text-xs">
            TWINKLINGZ HOLIDAY
          </p>
          <h2
            id="xmas-campaign-heading"
            className="mt-3 font-display text-4xl sm:text-5xl lg:text-6xl"
          >
            Christmas Special
          </h2>
          <p className="mt-4 font-display text-xl text-[var(--xmas-cream)] sm:text-2xl">
            {promoOfferLine}
          </p>
          <p className="mt-2 text-sm text-[var(--xmas-cream)]/85">
            Offer valid till {offerEndDateLabel}
          </p>
          {code ? <p className="mt-1 text-sm text-[var(--xmas-gold)]">Use code {code}</p> : null}
          <Button
            asChild
            size="lg"
            className="xmas-gold-button mt-8 min-h-11 bg-[var(--xmas-gold)] px-10 text-sm font-semibold tracking-[0.14em] text-[var(--xmas-emerald)] hover:opacity-95"
          >
            <Link to={ctaPath}>Shop Now</Link>
          </Button>
        </div>
        <div className="flex w-full flex-col items-center lg:w-auto lg:items-end">
          <ChristmasCountdown />
        </div>
      </div>
    </section>
  );
}
