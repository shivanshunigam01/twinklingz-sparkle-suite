import { useEffect, useRef } from "react";
import { CHRISTMAS_PROMO_CONFIG } from "@/lib/christmas-promo.config";
import { shouldRunChristmasSnowEffects } from "@/lib/christmas-promo.utils";

/** Lightweight canvas snow — pauses when tab is hidden. */
export function ChristmasSnow() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!shouldRunChristmasSnowEffects()) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const mobile = window.matchMedia("(max-width: 767px)").matches;
    const count = mobile
      ? CHRISTMAS_PROMO_CONFIG.snowMaxParticlesMobile
      : CHRISTMAS_PROMO_CONFIG.snowMaxParticlesDesktop;

    let w = 0;
    let h = 0;
    const flakes = Array.from({ length: count }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: 0.8 + Math.random() * 1.8,
      v: 0.15 + Math.random() * 0.35,
      drift: (Math.random() - 0.5) * 0.2,
    }));

    const resize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w;
      canvas.height = h;
    };
    resize();
    window.addEventListener("resize", resize);

    let raf = 0;
    const draw = () => {
      if (document.visibilityState === "hidden") {
        raf = requestAnimationFrame(draw);
        return;
      }
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = "rgba(255, 248, 231, 0.55)";
      for (const f of flakes) {
        f.y += f.v / h;
        f.x += f.drift / w;
        if (f.y > 1) {
          f.y = -0.02;
          f.x = Math.random();
        }
        ctx.beginPath();
        ctx.arc(f.x * w, f.y * h, f.r, 0, Math.PI * 2);
        ctx.fill();
      }
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="christmas-snow pointer-events-none fixed inset-0 z-[44]"
      aria-hidden
    />
  );
}
