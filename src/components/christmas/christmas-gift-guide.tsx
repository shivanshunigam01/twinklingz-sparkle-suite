import { Link } from "@tanstack/react-router";
import { useMemo } from "react";
import { LazyImage } from "@/components/ui/lazy-image";
import { categoryHeroImage } from "@/lib/catalog";
import { categoryImageFromProducts } from "@/lib/marketing-images";
import { categoryToSlug, usePublicProducts } from "@/lib/use-public-products";
import { isChristmasPromoUiActive } from "@/lib/christmas-promo.utils";

function GiftTile({
  title,
  subtitle,
  image,
  children,
}: {
  title: string;
  subtitle: string;
  image: string;
  children: React.ReactNode;
}) {
  return (
    <div className="group relative aspect-[4/5] overflow-hidden rounded-sm border border-transparent transition hover:border-[var(--xmas-gold)]">
      {children}
      <LazyImage
        src={image}
        alt=""
        optimizeWidth={480}
        width={480}
        height={600}
        className="absolute inset-0 -z-[1] h-full w-full object-cover transition duration-700 group-hover:scale-105"
      />
      <div
        className="absolute inset-0 -z-[1] bg-gradient-to-t from-[var(--xmas-emerald)]/88 via-[var(--xmas-burgundy)]/25 to-transparent"
        aria-hidden
      />
      <span
        className="xmas-gift-ribbon pointer-events-none absolute right-0 top-0 size-10"
        aria-hidden
      />
      <div className="absolute inset-0 flex flex-col justify-end p-5 text-left text-[var(--xmas-cream)]">
        <h3 className="font-display text-2xl">{title}</h3>
        <p className="mt-1 text-xs tracking-wide text-[var(--xmas-cream)]/85">{subtitle}</p>
      </div>
    </div>
  );
}

export function ChristmasGiftGuide() {
  const { data: products = [] } = usePublicProducts();

  const under500Count = useMemo(
    () => products.filter((p) => p.price > 0 && p.price <= 499).length,
    [products],
  );

  const earringsSlug = categoryToSlug("Earrings");
  const setsSlug = categoryToSlug("Jewellery Sets");

  if (!isChristmasPromoUiActive()) return null;

  return (
    <section
      className="bg-background px-5 py-16 lg:px-12 lg:py-20"
      aria-labelledby="gift-guide-heading"
    >
      <div className="mx-auto max-w-6xl">
        <p className="text-center text-[10px] font-semibold tracking-[0.28em] text-[var(--xmas-gold)]">
          HOLIDAY GIFT GUIDE
        </p>
        <h2
          id="gift-guide-heading"
          className="mt-2 text-center font-display text-4xl text-primary sm:text-5xl"
        >
          Gifts that sparkle
        </h2>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          <GiftTile
            title="Gifts for Her"
            subtitle="Most loved pieces"
            image={categoryImageFromProducts(products, "Necklaces", categoryHeroImage("Necklaces"))}
          >
            <Link to="/bestsellers" className="absolute inset-0" aria-label="Gifts for Her" />
          </GiftTile>
          <GiftTile
            title="Under ₹500"
            subtitle={under500Count > 0 ? `${under500Count} styles` : "Festive finds"}
            image={categoryImageFromProducts(products, "Earrings", categoryHeroImage("Earrings"))}
          >
            <Link
              to="/shop"
              search={{ price: "under-500" }}
              className="absolute inset-0"
              aria-label="Shop jewellery under 500 rupees"
            />
          </GiftTile>
          <GiftTile
            title="Statement Earrings"
            subtitle="Party-ready sparkle"
            image={categoryImageFromProducts(products, "Earrings", categoryHeroImage("Earrings"))}
          >
            <Link
              to="/collections/$slug"
              params={{ slug: earringsSlug }}
              className="absolute inset-0"
              aria-label="Statement Earrings"
            />
          </GiftTile>
          <GiftTile
            title="Gift Sets / Gifting"
            subtitle="Ready to wrap"
            image={categoryImageFromProducts(
              products,
              "Jewellery Sets",
              categoryHeroImage("Jewellery Sets"),
            )}
          >
            <Link
              to="/collections/$slug"
              params={{ slug: setsSlug }}
              className="absolute inset-0"
              aria-label="Gift Sets and Gifting"
            />
          </GiftTile>
        </div>
      </div>
    </section>
  );
}
