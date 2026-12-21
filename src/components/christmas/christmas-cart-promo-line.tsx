import { useSiteSettings } from "@/lib/use-site-settings";
import { formatChristmasCartPromoLine } from "@/lib/christmas-promo.utils";
import { cn } from "@/lib/utils";

export function ChristmasCartPromoLine({ className }: { className?: string }) {
  const { data: settings } = useSiteSettings();
  const line = formatChristmasCartPromoLine(settings?.siteDiscountPercent);
  if (!line) return null;
  return (
    <p
      className={cn(
        "rounded-sm border border-[#0B3D2E]/15 bg-[#FFF8E7] px-3 py-2 text-sm font-medium text-[#0B3D2E]",
        className,
      )}
      role="status"
    >
      {line}
    </p>
  );
}
