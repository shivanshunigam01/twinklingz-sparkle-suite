import { useEffect, useState } from "react";
import { ChristmasSnow } from "@/components/christmas-snow";
import { isChristmasPromoUiActive, shouldRunChristmasSnowEffects } from "@/lib/christmas-promo.utils";
import { useRouterState } from "@tanstack/react-router";

/** Sitewide festive overlay when the Christmas promo UI is enabled. */
export function ChristmasCampaignLayer() {
  const isAdmin = useRouterState({ select: (s) => s.location.pathname.startsWith("/admin") });
  const [showSnow, setShowSnow] = useState(false);

  useEffect(() => {
    setShowSnow(isChristmasPromoUiActive() && shouldRunChristmasSnowEffects());
  }, []);

  if (isAdmin || !showSnow) return null;
  return <ChristmasSnow />;
}