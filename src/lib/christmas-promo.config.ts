/**
 * Christmas promotion — edit this file to enable/disable and update copy, dates, images & links.
 * Pricing: sitewide % is applied by twinklingz-backend (`siteDiscountPercent` in Admin → Discount).
 */

export const CHRISTMAS_PROMO_CONFIG = {
  /** Master switch for festive UI (`data-xmas` on <html> + all campaign sections). */
  enabled: true,

  discountPercent: 15,

  /** Canonical offer line — keep wording identical across bar, hero, popup, badges, cart. */
  promoOfferLine: "Flat 15% OFF on all orders",

  offerEndDateLabel: "31 December 2026",

  /** ISO date (end of day UTC) — promo UI auto-hides after this when set. */
  offerEndDateIso: "2026-12-31",

  couponCode: "",

  ctaPath: "/shop" as const,

  announcementText:
    "🎄 Christmas Special: Flat 15% OFF on all orders · Free shipping on selected orders",

  bannerDesktopSrc: "/images/christmas-banner-desktop.jpg",
  bannerMobileSrc: "/images/christmas-banner-mobile.jpg",

  bannerDesktopWidth: 1920,
  bannerDesktopHeight: 700,
  bannerMobileWidth: 1080,
  bannerMobileHeight: 1350,

  elfVideoSrc: "/videos/christmas-elf.mp4",
  elfPosterSrc: "/images/christmas-elf-poster.jpg",

  /** Set true and mount `ChristmasPromoPopup` in `__root.tsx` to re-enable. */
  showPromoPopup: false,

  popupDelayMs: 5000,
  popupDismissDays: 7,

  showSnowEffect: true,
  snowMaxParticlesDesktop: 40,
  snowMaxParticlesMobile: 15,

  storageKeys: {
    announcementDismissed: "twinklingz.christmas.announcement.dismissed",
    popupDismissedAt: "twinklingz.christmas.popup.dismissedAt",
  },
} as const;

export type ChristmasPromoConfig = typeof CHRISTMAS_PROMO_CONFIG;