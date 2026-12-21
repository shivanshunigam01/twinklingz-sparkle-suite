import { CHRISTMAS_PROMO_CONFIG } from "@/lib/christmas-promo.config";

export function isPromoPastEndDate(now = new Date()): boolean {
  const iso = CHRISTMAS_PROMO_CONFIG.offerEndDateIso?.trim();
  if (!iso) return false;
  const end = new Date(`${iso}T23:59:59.999Z`);
  if (Number.isNaN(end.getTime())) return false;
  return now.getTime() > end.getTime();
}

/** Storefront Christmas UI (bar, banner, popup, snow, data-xmas). */
export function isChristmasPromoUiActive(now = new Date()): boolean {
  return CHRISTMAS_PROMO_CONFIG.enabled && !isPromoPastEndDate(now);
}

export function promoHeadlineBadge(): string {
  return `Christmas Special · ${CHRISTMAS_PROMO_CONFIG.promoOfferLine}`;
}

export function isAutomaticDiscountLive(siteDiscountPercent: number | undefined): boolean {
  return isChristmasPromoUiActive() && Number(siteDiscountPercent) > 0;
}

export function formatChristmasCartPromoLine(
  siteDiscountPercent: number | undefined,
): string | null {
  if (!isChristmasPromoUiActive()) return null;
  if (isAutomaticDiscountLive(siteDiscountPercent)) {
    return `🎁 Christmas Special: ${CHRISTMAS_PROMO_CONFIG.promoOfferLine} applied`;
  }
  const code = CHRISTMAS_PROMO_CONFIG.couponCode.trim();
  if (code) return `🎁 Christmas Special: Use code ${code}`;
  return `🎁 Christmas Special: ${CHRISTMAS_PROMO_CONFIG.promoOfferLine}`;
}

export function promoProductBadgeLabel(percentOff: number): string {
  if (percentOff > 0) return CHRISTMAS_PROMO_CONFIG.promoOfferLine;
  return "";
}

/** Skip heavy snow on save-data / very low core count. */
export function shouldRunChristmasSnowEffects(): boolean {
  if (!CHRISTMAS_PROMO_CONFIG.showSnowEffect) return false;
  if (typeof window === "undefined") return false;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  if (document.visibilityState === "hidden") return false;
  const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
  if (conn?.saveData) return false;
  if (typeof navigator.hardwareConcurrency === "number" && navigator.hardwareConcurrency <= 2) {
    return false;
  }
  return true;
}

export const PROMO_BAR_HEIGHT_PX = 36;
export const FAIRY_LIGHTS_HEIGHT_PX = 24;