import type { Product } from "@/lib/catalog";
import { CHRISTMAS_PROMO_CONFIG } from "@/lib/christmas-promo.config";

export type SiteSale = {
  active: boolean;
  percentOff: number;
  code: string;
  label: string;
  shortLabel: string;
};

/** Build sale labels from a site-wide discount percent (0 = off). */
export function siteSaleFromPercent(percentOff: number): SiteSale {
  const pct = Number.isFinite(percentOff) ? Math.min(100, Math.max(0, Math.round(percentOff))) : 0;
  return {
    active: pct > 0,
    percentOff: pct,
    code: pct > 0 ? `SITE${pct}` : "",
    label: pct > 0 ? CHRISTMAS_PROMO_CONFIG.promoOfferLine : "",
    shortLabel: pct > 0 ? CHRISTMAS_PROMO_CONFIG.promoOfferLine : "",
  };
}

/** Fallback when settings have not loaded yet (API is source of truth for prices). */
export const SITE_SALE = siteSaleFromPercent(0);

export const SITE_ANNOUNCEMENT_BAR = CHRISTMAS_PROMO_CONFIG.announcementText;

/** Apply sitewide promo for static catalog fallback. Skip if API already set mrp > price. */
export function applySitePricing(product: Product, percentOff = 0): Product {
  if (product.mrp != null && product.mrp > product.price) return product;
  const pct = Math.min(100, Math.max(0, Math.round(Number(percentOff) || 0)));
  if (!pct) return product;
  const original = product.price;
  const offer = Math.round(original * (1 - pct / 100));
  if (offer >= original) return product;
  return { ...product, mrp: original, price: offer };
}

export function applySitePricingList(products: Product[], percentOff = 0): Product[] {
  return products.map((p) => applySitePricing(p, percentOff));
}

/** Original catalog price (shown struck through during promo). */
export function getOriginalListPrice(product: Product): number {
  if (product.mrp && product.mrp > product.price) return product.mrp;
  return product.price;
}

export function getOfferPrice(product: Product): number {
  return product.price;
}

/** Dual-price UI whenever offer is below list/MRP (API or static promo). */
export function hasPromoDiscount(product: Product) {
  return Boolean(product.mrp && product.mrp > product.price);
}

export function promoSavings(product: Product): number {
  if (!hasPromoDiscount(product)) return 0;
  return getOriginalListPrice(product) - getOfferPrice(product);
}

export function promoPercentOff(product: Product): number {
  const original = getOriginalListPrice(product);
  const offer = getOfferPrice(product);
  if (!(original > 0) || offer >= original) return 0;
  return Math.round((1 - offer / original) * 100);
}
