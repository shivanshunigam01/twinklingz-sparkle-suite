import { useEffect } from "react";
import { ANNOUNCEMENT_BAR } from "@/lib/cms-settings";
import { PROMO_BAR_HEIGHT_PX } from "@/lib/christmas-promo.utils";
import { useSiteSettings } from "@/lib/use-site-settings";

/** Default CMS announcement when the Christmas promo bar is off. */
export function SiteAnnouncementBar() {
  const { data: settings } = useSiteSettings();
  const text = settings?.announcementBar?.trim() || ANNOUNCEMENT_BAR;

  useEffect(() => {
    document.documentElement.style.setProperty(
      "--twinklingz-promo-bar-height",
      `${PROMO_BAR_HEIGHT_PX}px`,
    );
    return () => {
      document.documentElement.style.setProperty("--twinklingz-promo-bar-height", "0px");
    };
  }, []);

  if (!text) return null;

  return (
    <div
      className="fixed inset-x-0 top-0 z-[60] flex h-9 min-h-9 items-center justify-center bg-primary px-4 text-center text-[10px] tracking-[0.14em] text-primary-foreground sm:text-xs"
      role="region"
      aria-label="Store announcement"
    >
      <p className="line-clamp-2">{text}</p>
    </div>
  );
}
