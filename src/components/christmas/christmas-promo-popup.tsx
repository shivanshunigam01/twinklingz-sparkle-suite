import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { CHRISTMAS_PROMO_CONFIG } from "@/lib/christmas-promo.config";
import { isChristmasPromoUiActive } from "@/lib/christmas-promo.utils";
import {
  isPopupInCooldown,
  readPopupDismissedAt,
  writePopupDismissedAt,
} from "@/lib/christmas-promo.storage";

export function ChristmasPromoPopup() {
  if (!CHRISTMAS_PROMO_CONFIG.showPromoPopup) return null;
  const active = isChristmasPromoUiActive();
  const [open, setOpen] = useState(false);
  const shownRef = useRef(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const persistDismiss = () => {
    writePopupDismissedAt(CHRISTMAS_PROMO_CONFIG.storageKeys.popupDismissedAt);
    setOpen(false);
  };

  useEffect(() => {
    if (!active) return;

    const dismissedAt = readPopupDismissedAt(CHRISTMAS_PROMO_CONFIG.storageKeys.popupDismissedAt);
    if (isPopupInCooldown(dismissedAt, CHRISTMAS_PROMO_CONFIG.popupDismissDays)) return;

    const tryOpen = () => {
      if (shownRef.current) return;
      shownRef.current = true;
      setOpen(true);
    };

    timerRef.current = setTimeout(tryOpen, CHRISTMAS_PROMO_CONFIG.popupDelayMs);

    const onMouseOut = (event: MouseEvent) => {
      if (
        window.matchMedia("(pointer: fine)").matches &&
        event.clientY <= 0 &&
        !event.relatedTarget
      ) {
        tryOpen();
      }
    };
    document.addEventListener("mouseout", onMouseOut);

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
      document.removeEventListener("mouseout", onMouseOut);
    };
  }, [active]);

  if (!active) return null;

  const { promoOfferLine, ctaPath, couponCode } = CHRISTMAS_PROMO_CONFIG;
  const code = couponCode.trim();

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        if (!next) persistDismiss();
        else setOpen(true);
      }}
    >
      <DialogContent
        className="max-w-md border-[#D4AF37]/40 bg-[#FFF8E7] text-[#21191B] sm:rounded-sm"
        aria-describedby="christmas-popup-desc"
        onEscapeKeyDown={persistDismiss}
        onPointerDownOutside={persistDismiss}
      >
        <DialogHeader className="text-center sm:text-left">
          <DialogTitle className="font-display text-3xl text-[#0B3D2E]">
            Christmas Special
          </DialogTitle>
          <DialogDescription id="christmas-popup-desc" className="text-base text-[#21191B]/90">
            {promoOfferLine}
            {code ? ` — use code ${code}` : " — applied automatically at checkout"}
          </DialogDescription>
        </DialogHeader>
        <Button
          asChild
          className="min-h-11 w-full bg-[#B3202A] text-[#FFF8E7] hover:bg-[#9a1b24]"
          onClick={persistDismiss}
        >
          <Link to={ctaPath}>Shop Now</Link>
        </Button>
      </DialogContent>
    </Dialog>
  );
}
