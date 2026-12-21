import { Link } from "@tanstack/react-router";
import { BrandLogo } from "@/components/brand-logo";
import { isChristmasPromoUiActive } from "@/lib/christmas-promo.utils";

export function SiteFooter() {
  const xmas = isChristmasPromoUiActive();
  return (
    <footer
      className={`mb-16 bg-background px-5 py-14 md:mb-0 lg:px-12 ${xmas ? "border-t border-[var(--xmas-gold)]/35" : "border-t border-border"}`}
    >
      <p className="xmas-only mx-auto max-w-7xl pb-6 text-center font-script text-lg text-[var(--xmas-gold)]">
        Merry Christmas from Twinklingz 🎄
      </p>
      <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-4">
        <div>
          <BrandLogo />
          <p className="mt-5 max-w-xs text-sm leading-6 text-muted-foreground">
            Premium fashion jewellery for every chapter of your story.
          </p>
        </div>
        <FooterColumn
          title="SHOP"
          links={[
            ["New Arrivals", "/new-arrivals"],
            ["Bestsellers", "/bestsellers"],
            ["All Jewellery", "/shop"],
            ["Collections", "/collections"],
          ]}
        />
        <FooterColumn
          title="ABOUT"
          links={[
            ["Our Story", "/about"],
            ["Jewellery Care", "/jewellery-care"],
            ["FAQ", "/faq"],
            ["Contact", "/contact"],
          ]}
        />
        <FooterColumn
          title="CUSTOMER CARE"
          links={[
            ["Track Order", "/track-order"],
            ["Shipping Policy", "/shipping-policy"],
            ["Sales Policy", "/return-policy"],
            ["Terms & Conditions", "/terms"],
            ["Privacy Policy", "/privacy"],
          ]}
        />
      </div>
      <div
        className={`mx-auto mt-12 flex max-w-7xl justify-between pt-6 text-xs text-muted-foreground ${xmas ? "border-t border-[var(--xmas-gold)]/25" : "border-t border-border"}`}
      >
        <span>© 2026 Twinklingz by Priya Kaur</span>
        <span>Secure online payments</span>
      </div>
    </footer>
  );
}
function FooterColumn({ title, links }: { title: string; links: [string, string][] }) {
  return (
    <div>
      <h3 className="text-xs font-semibold tracking-[0.2em]">{title}</h3>
      <div className="mt-5 flex flex-col gap-3">
        {links.map(([label, to]) => (
          <Link key={to} to={to} className="text-sm text-muted-foreground hover:text-primary">
            {label}
          </Link>
        ))}
      </div>
    </div>
  );
}
