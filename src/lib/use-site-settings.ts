import { useQuery } from "@tanstack/react-query";
import { apiFetch, type PublicSiteSettings } from "@/lib/api";
import { ANNOUNCEMENT_BAR, BRAND, RETURN_REFUND_POLICY, SOCIAL, STORY_COPY } from "@/lib/cms-settings";
import { CHRISTMAS_PROMO_CONFIG } from "@/lib/christmas-promo.config";

const fallback: PublicSiteSettings = {
  brandName: BRAND.name,
  subBrand: BRAND.subBrand,
  tagline: BRAND.tagline,
  announcementBar: ANNOUNCEMENT_BAR,
  contact: {
    email: "",
    phone: "",
    whatsapp: "",
    addressLine1: "",
    addressLine2: "",
    city: "",
    state: "",
    pinCode: "",
    country: "India",
  },
  social: { ...SOCIAL },
  returnRefundPolicy: RETURN_REFUND_POLICY,
  storyCopy: { ...STORY_COPY },
  offerBannerImage: "",
  offerBannerImageMobile: "",
  heroVideoDesktop: "",
  heroVideoMobile: "",
  siteDiscountPercent: CHRISTMAS_PROMO_CONFIG.discountPercent,
};

export async function fetchPublicSiteSettings(): Promise<PublicSiteSettings> {
  try {
    const res = await apiFetch<{ settings: PublicSiteSettings }>("/settings");
    return res.settings;
  } catch {
    return fallback;
  }
}

export function useSiteSettings() {
  return useQuery({
    queryKey: ["public", "settings"],
    queryFn: fetchPublicSiteSettings,
    staleTime: 60_000,
    /** Placeholder only — must refetch on mount so API offer banners are not stuck empty. */
    placeholderData: fallback,
    refetchOnMount: "always",
  });
}

export function formatContactAddress(contact: PublicSiteSettings["contact"]) {
  return [
    contact.addressLine1,
    contact.addressLine2,
    [contact.city, contact.state, contact.pinCode].filter(Boolean).join(", "),
    contact.country,
  ]
    .filter(Boolean)
    .join("\n");
}
