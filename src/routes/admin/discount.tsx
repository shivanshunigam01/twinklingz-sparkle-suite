import { createFileRoute } from "@tanstack/react-router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useEffect, useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { apiFetch, type PublicSiteSettings } from "@/lib/api";
import { getAdminToken } from "@/lib/admin-auth";
import { formatPrice } from "@/lib/catalog";
import { toast } from "sonner";

export const Route = createFileRoute("/admin/discount")({
  head: () => ({ meta: [{ title: "Discount | Twinklingz Admin" }] }),
  component: DiscountPage,
});

function DiscountPage() {
  const token = getAdminToken();
  const qc = useQueryClient();
  const { data, isLoading } = useQuery({
    queryKey: ["admin", "settings"],
    queryFn: () =>
      apiFetch<{ settings: PublicSiteSettings & { _id?: string } }>("/admin/settings", { token }),
  });

  const [percent, setPercent] = useState("0");

  useEffect(() => {
    if (data?.settings) {
      setPercent(String(Number(data.settings.siteDiscountPercent) || 0));
    }
  }, [data]);

  const previewPct = useMemo(() => {
    const n = Number(percent);
    if (!Number.isFinite(n) || n <= 0) return 0;
    return Math.min(100, Math.round(n));
  }, [percent]);

  const sampleOriginal = 1000;
  const sampleOffer =
    previewPct > 0 ? Math.round(sampleOriginal * (1 - previewPct / 100)) : sampleOriginal;

  const save = useMutation({
    mutationFn: () =>
      apiFetch("/admin/settings", {
        method: "PUT",
        body: JSON.stringify({ siteDiscountPercent: previewPct }),
        token,
      }),
    onSuccess: () => {
      toast.success(
        previewPct > 0
          ? `Sitewide ${previewPct}% discount is live on all products`
          : "Sitewide discount turned off",
      );
      qc.invalidateQueries({ queryKey: ["admin", "settings"] });
      qc.invalidateQueries({ queryKey: ["public", "settings"] });
      qc.invalidateQueries({ queryKey: ["public", "products"] });
    },
    onError: (e: Error) => toast.error(e.message),
  });

  if (isLoading) {
    return <p className="text-sm text-muted-foreground">Loading discount settings…</p>;
  }

  return (
    <div className="max-w-xl space-y-8">
      <div>
        <h2 className="font-display text-4xl">Discount</h2>
        <p className="mt-2 text-muted-foreground">
          Set one percentage off for the whole catalogue. Shoppers see the original price struck
          through and the discounted deal price on every product. Catalog prices in admin stay the
          same.
        </p>
      </div>

      <section className="space-y-5 border border-border bg-background p-5">
        <div className="space-y-2">
          <Label htmlFor="site-discount-percent">Discount percentage</Label>
          <div className="flex items-center gap-2">
            <Input
              id="site-discount-percent"
              type="number"
              min={0}
              max={100}
              step={1}
              value={percent}
              onChange={(e) => setPercent(e.target.value)}
              className="max-w-[8rem]"
              aria-describedby="discount-help"
            />
            <span className="text-sm text-muted-foreground">%</span>
          </div>
          <p id="discount-help" className="text-xs text-muted-foreground">
            Enter <strong>0</strong> to turn the sitewide sale off. Example: <strong>15</strong>{" "}
            means ₹1,000 shows as <span className="line-through">₹1,000</span> → ₹850.
          </p>
        </div>

        <div className="rounded-md bg-muted/40 px-4 py-3 text-sm">
          <p className="font-medium">Preview</p>
          {previewPct > 0 ? (
            <p className="mt-2 text-muted-foreground">
              Sample product{" "}
              <span className="line-through decoration-2">{formatPrice(sampleOriginal)}</span>{" "}
              <strong className="text-foreground">{formatPrice(sampleOffer)}</strong>{" "}
              <span className="text-emerald-800">({previewPct}% off)</span>
            </p>
          ) : (
            <p className="mt-2 text-muted-foreground">
              No sitewide discount — products show their regular catalogue price only.
            </p>
          )}
        </div>

        <Button type="button" onClick={() => save.mutate()} disabled={save.isPending}>
          {save.isPending ? "Saving…" : "Save discount"}
        </Button>
      </section>
    </div>
  );
}
