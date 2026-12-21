import { Link } from "@tanstack/react-router";
import { CHRISTMAS_PROMO_CONFIG } from "@/lib/christmas-promo.config";
import { isChristmasPromoUiActive } from "@/lib/christmas-promo.utils";
import { Button } from "@/components/ui/button";

export function ChristmasHeroBanner() {
  if (!isChristmasPromoUiActive()) return null;

  const {
    bannerDesktopSrc,
    bannerMobileSrc,
    bannerDesktopWidth,
    bannerDesktopHeight,
    bannerMobileWidth,
    bannerMobileHeight,
    discountPercent,
    offerEndDateLabel,
    couponCode,
    ctaPath,
  } = CHRISTMAS_PROMO_CONFIG;

  const code = couponCode.trim();
  const alt = `Twinklingz Christmas Special — Flat ${discountPercent}% off on all orders`;

  return (
    <section
      className="christmas-hero-poster relative bg-[#0B3D2E]"
      aria-labelledby="christmas-hero-heading"
    >
      <div className="relative mx-auto aspect-[1080/1350] w-full max-w-[1920px] md:aspect-[1920/700]">
        <picture className="absolute inset-0 block size-full">
          <source media="(min-width: 768px)" srcSet={bannerDesktopSrc} />
          <img
            src={bannerMobileSrc}
            alt={alt}
            width={bannerMobileWidth}
            height={bannerMobileHeight}
            className="size-full object-cover"
            fetchPriority="high"
            decoding="async"
            sizes="100vw"
          />
        </picture>
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#0B3D2E]/92 via-[#0B3D2E]/45 to-[#0B3D2E]/25 md:bg-gradient-to-r md:from-[#0B3D2E]/88 md:via-[#0B3D2E]/40 md:to-transparent"
          aria-hidden
        />
        <div className="absolute inset-0 flex flex-col items-center justify-end px-5 pb-10 text-center text-[#FFF8E7] md:items-start md:justify-center md:pb-0 md:pl-10 md:text-left lg:pl-16">
          <p className="text-[10px] font-semibold tracking-[0.28em] text-[#D4AF37] sm:text-xs">
            TWINKLINGZ
          </p>
          <h2
            id="christmas-hero-heading"
            className="mt-2 font-display text-4xl leading-tight sm:text-5xl lg:text-6xl"
          >
            Christmas Special
          </h2>
          <p className="mt-2 font-display text-xl text-[#FFF8E7] sm:text-2xl lg:text-3xl">
            Flat {discountPercent}% OFF on all orders
          </p>
          <p className="mt-3 text-sm text-[#FFF8E7]/90">Offer valid till {offerEndDateLabel}</p>
          {code ? (
            <p className="mt-1 text-sm font-medium tracking-wide text-[#D4AF37]">Use code {code}</p>
          ) : null}
          <Button
            asChild
            size="lg"
            className="mt-6 min-h-11 bg-[#B3202A] px-8 text-sm font-semibold tracking-[0.14em] text-[#FFF8E7] hover:bg-[#9a1b24]"
          >
            <Link to={ctaPath}>Shop Now</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
