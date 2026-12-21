import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { LazyImage } from "@/components/ui/lazy-image";
import { siteSaleFromPercent } from "@/lib/promotions";
import { useSiteSettings } from "@/lib/use-site-settings";

function OfferBannerLink({
  src,
  alt,
  optimizeWidth,
  width,
  height,
  sizes,
  priority = false,
}: {
  src: string;
  alt: string;
  optimizeWidth: number;
  width: number;
  height: number;
  sizes: string;
  priority?: boolean;
}) {
  return (
    <Link
      to="/shop"
      className="block overflow-hidden rounded-sm ring-offset-background transition hover:opacity-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      <LazyImage
        src={src}
        alt={alt}
        optimizeWidth={optimizeWidth}
        width={width}
        height={height}
        sizes={sizes}
        priority={priority}
        className="mx-auto block h-auto w-full max-w-full"
      />
    </Link>
  );
}

function apiOfferBannerUrl(raw: string | undefined): string {
  return raw?.trim() ?? "";
}

function ChristmasOfferFallback({ sale }: { sale: ReturnType<typeof siteSaleFromPercent> }) {
  return (
    <section
      className="christmas-offer-banner relative overflow-hidden border-y border-champagne/40 px-5 py-10 lg:px-10 lg:py-12"
      aria-label={`${sale.label} — ${sale.shortLabel}`}
    >
      <div className="pointer-events-none absolute inset-0 opacity-40" aria-hidden>
        <span className="absolute -left-8 top-4 font-script text-6xl text-champagne/30 sm:text-8xl">✦</span>
        <span className="absolute bottom-2 right-6 font-script text-5xl text-champagne/25 sm:text-7xl">✦</span>
      </div>
      <div className="relative mx-auto flex max-w-4xl flex-col items-center text-center text-primary-foreground">
        <p className="text-[10px] font-semibold tracking-[0.28em] text-champagne sm:text-xs">CHRISTMAS AT TWINKLINGZ</p>
        <h2 className="mt-3 font-display text-3xl leading-tight sm:text-5xl">{sale.shortLabel} on all orders</h2>
        <p className="mt-4 max-w-xl text-sm leading-relaxed text-primary-foreground/90 sm:text-base">
          Unwrap extra sparkle on every piece — your festive discount is applied automatically at checkout. No code
          needed.
        </p>
        <Button
          asChild
          size="lg"
          className="mt-8 bg-champagne text-primary hover:bg-champagne/90"
        >
          <Link to="/shop">
            SHOP THE SALE <ArrowRight className="size-4" />
          </Link>
        </Button>
      </div>
    </section>
  );
}

/** Promo strip below the hero — URLs from GET /settings (Cloudinary via API). */
export function PromoOfferSection() {
  const { data: settings } = useSiteSettings();
  const sale = siteSaleFromPercent(Number(settings?.siteDiscountPercent) || 0);
  const desktopSrc = apiOfferBannerUrl(settings?.offerBannerImage);
  const mobileSrc = apiOfferBannerUrl(settings?.offerBannerImageMobile);

  if (!sale.active) return null;
  if (!desktopSrc && !mobileSrc) return <ChristmasOfferFallback sale={sale} />;

  const alt = `Twinklingz ${sale.shortLabel} on all orders — shop jewellery`;
  const aria = `${sale.label} — ${sale.shortLabel}`;

  return (
    <>
      {mobileSrc ? (
        <section className="bg-secondary py-6 md:hidden" aria-label={aria}>
          <div className="mx-auto max-w-lg px-4">
            <OfferBannerLink
              src={mobileSrc}
              alt={alt}
              optimizeWidth={800}
              width={600}
              height={900}
              sizes="100vw"
              priority
            />
          </div>
        </section>
      ) : null}

      {desktopSrc ? (
        <section className="hidden bg-secondary py-8 md:block md:py-10" aria-label={aria}>
          <div className="mx-auto max-w-[1500px] px-4 lg:px-8">
            <OfferBannerLink
              src={desktopSrc}
              alt={alt}
              optimizeWidth={1600}
              width={1500}
              height={420}
              sizes="(min-width: 1024px) 1500px, 100vw"
            />
          </div>
        </section>
      ) : null}
    </>
  );
}