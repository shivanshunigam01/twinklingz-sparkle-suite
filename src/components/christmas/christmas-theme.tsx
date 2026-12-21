import { useEffect } from "react";
import { isChristmasPromoUiActive } from "@/lib/christmas-promo.utils";

/** Sets `data-xmas="on"` on <html> when the promo UI is active — gates all festive CSS. */
export function ChristmasTheme() {
  useEffect(() => {
    const root = document.documentElement;
    const apply = () => {
      if (isChristmasPromoUiActive()) root.setAttribute("data-xmas", "on");
      else root.removeAttribute("data-xmas");
    };
    apply();
    const id = window.setInterval(apply, 60_000);
    return () => {
      window.clearInterval(id);
      root.removeAttribute("data-xmas");
    };
  }, []);
  return null;
}
