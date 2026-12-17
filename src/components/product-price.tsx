import { formatPrice } from "@/lib/catalog";
import type { Product } from "@/lib/catalog";
import {
  getOfferPrice,
  getOriginalListPrice,
  hasPromoDiscount,
  promoPercentOff,
  promoSavings,
} from "@/lib/promotions";
import { cn } from "@/lib/utils";

type ProductPriceProps = {
  product: Product;
  className?: string;
  size?: "sm" | "md" | "lg";
  layout?: "inline" | "stacked";
};

export function ProductPrice({
  product,
  className,
  size = "sm",
  layout = "stacked",
}: ProductPriceProps) {
  const onSale = hasPromoDiscount(product);
  const offer = getOfferPrice(product);
  const original = getOriginalListPrice(product);
  const savings = promoSavings(product);
  const percentOff = promoPercentOff(product);
  const shortLabel = percentOff > 0 ? `FLAT ${percentOff}% OFF` : "";

  const offerClass =
    size === "lg"
      ? "text-3xl font-semibold tracking-tight text-primary"
      : size === "md"
        ? "text-lg font-semibold text-primary"
        : "text-sm font-semibold text-primary";

  const mrpClass =
    size === "lg" ? "text-base text-muted-foreground" : "text-xs sm:text-sm text-muted-foreground";

  if (!onSale) {
    return (
      <strong
        className={cn(
          size === "lg" ? "text-3xl font-semibold tracking-tight" : size === "md" ? "text-lg font-semibold" : "text-sm",
          className,
        )}
      >
        {formatPrice(offer)}
      </strong>
    );
  }

  if (layout === "inline") {
    return (
      <div className={cn("flex flex-wrap items-center gap-x-1.5 gap-y-1", className)}>
        <span className={cn(mrpClass, "line-through decoration-2")}>{formatPrice(original)}</span>
        <strong className={offerClass}>{formatPrice(offer)}</strong>
        {shortLabel ? (
          <span className="rounded-sm bg-emerald-600/10 px-1.5 py-0.5 text-[10px] font-semibold text-emerald-800">
            {shortLabel}
          </span>
        ) : null}
      </div>
    );
  }

  return (
    <div className={cn("space-y-1", className)}>
      <div className={cn("flex flex-wrap items-baseline gap-x-2", mrpClass)}>
        <span className="uppercase tracking-wide">M.R.P.</span>
        <span className="line-through decoration-2">{formatPrice(original)}</span>
      </div>
      <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
        <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground">Deal price</span>
        <strong className={offerClass}>{formatPrice(offer)}</strong>
      </div>
      <p className="text-xs font-medium text-emerald-800">
        You save {formatPrice(savings)}
        {percentOff > 0 ? ` (${percentOff}% off)` : ""}
      </p>
    </div>
  );
}
