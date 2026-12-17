import { createFileRoute, Link } from "@tanstack/react-router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useEffect, useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, Pencil, Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { LazyImage } from "@/components/ui/lazy-image";
import { Input } from "@/components/ui/input";
import { apiFetch, type ApiProduct } from "@/lib/api";
import { getAdminToken } from "@/lib/admin-auth";
import { isCloudinaryUrl } from "@/lib/product-images";
import { ProductsSubnav } from "@/components/admin/products-subnav";
import { PRODUCT_CATEGORIES, adminCategoryOptions } from "@/lib/admin-product-form";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/admin/products/")({
  head: () => ({ meta: [{ title: "Products | Twinklingz Admin" }] }),
  component: ProductsListPage,
});

const PAGE_SIZE_OPTIONS = [10, 25, 50, 100] as const;
const DEFAULT_PAGE_SIZE = 10;

const SORT_OPTIONS = [
  { value: "newest", label: "Newest updated" },
  { value: "oldest", label: "Oldest updated" },
  { value: "price_asc", label: "Price: low to high" },
  { value: "price_desc", label: "Price: high to low" },
  { value: "name_asc", label: "Name: A–Z" },
  { value: "name_desc", label: "Name: Z–A" },
] as const;

type SortValue = (typeof SORT_OPTIONS)[number]["value"];

type ProductsListResponse = {
  products: ApiProduct[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    hasNextPage: boolean;
    hasPrevPage: boolean;
  };
};

function buildPageItems(current: number, totalPages: number): Array<number | "ellipsis"> {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }

  const items: Array<number | "ellipsis"> = [1];
  const start = Math.max(2, current - 1);
  const end = Math.min(totalPages - 1, current + 1);

  if (start > 2) items.push("ellipsis");
  for (let p = start; p <= end; p++) items.push(p);
  if (end < totalPages - 1) items.push("ellipsis");
  items.push(totalPages);

  return items;
}

function ProductsListPage() {
  const token = getAdminToken();
  const qc = useQueryClient();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [priceMin, setPriceMin] = useState("");
  const [priceMax, setPriceMax] = useState("");
  const [sort, setSort] = useState<SortValue>("newest");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(DEFAULT_PAGE_SIZE);

  const { data, isLoading, isFetching } = useQuery({
    queryKey: ["admin", "products", search, category, priceMin, priceMax, sort, page, pageSize],
    queryFn: () => {
      const params = new URLSearchParams({
        page: String(page),
        limit: String(pageSize),
        sort,
      });
      if (search.trim()) params.set("q", search.trim());
      if (category) params.set("category", category);
      if (priceMin.trim() !== "") params.set("priceMin", priceMin.trim());
      if (priceMax.trim() !== "") params.set("priceMax", priceMax.trim());
      return apiFetch<ProductsListResponse>(`/admin/products?${params}`, { token });
    },
    placeholderData: (prev) => prev,
  });

  const pagination = data?.pagination;
  const products = data?.products ?? [];
  const total = pagination?.total ?? 0;
  const totalPages = pagination?.totalPages ?? 1;
  const currentPage = pagination?.page ?? page;

  useEffect(() => {
    if (!pagination) return;
    if (page > pagination.totalPages) setPage(pagination.totalPages);
  }, [pagination, page]);

  const pageItems = useMemo(
    () => buildPageItems(currentPage, totalPages),
    [currentPage, totalPages],
  );

  const rangeStart = total === 0 ? 0 : (currentPage - 1) * pageSize + 1;
  const rangeEnd = Math.min(currentPage * pageSize, total);
  const hasActiveFilters = Boolean(search.trim() || category || priceMin || priceMax || sort !== "newest");

  const deleteMutation = useMutation({
    mutationFn: (id: string) => apiFetch(`/admin/products/${id}`, { method: "DELETE", token }),
    onSuccess: () => {
      toast.success("Product deleted");
      qc.invalidateQueries({ queryKey: ["admin", "products"] });
      qc.invalidateQueries({ queryKey: ["public", "products"] });
    },
    onError: (e: Error) => toast.error(e.message),
  });

  const categoryMutation = useMutation({
    mutationFn: ({ id, category: nextCategory }: { id: string; category: string }) =>
      apiFetch<{ product: ApiProduct }>(`/admin/products/${id}`, {
        method: "PUT",
        body: JSON.stringify({ category: nextCategory }),
        token,
      }),
    onSuccess: () => {
      toast.success("Category updated");
      qc.invalidateQueries({ queryKey: ["admin", "products"] });
      qc.invalidateQueries({ queryKey: ["public", "products"] });
    },
    onError: (e: Error) => toast.error(e.message),
  });

  function confirmDelete(p: ApiProduct) {
    const id = p._id || p.id!;
    if (!window.confirm(`Delete “${p.name}”? This cannot be undone.`)) return;
    deleteMutation.mutate(id);
  }

  function resetToFirstPage() {
    setPage(1);
  }

  function onSearchChange(value: string) {
    setSearch(value);
    resetToFirstPage();
  }

  function onCategoryChange(value: string) {
    setCategory(value);
    resetToFirstPage();
  }

  function onSortChange(value: SortValue) {
    setSort(value);
    resetToFirstPage();
  }

  function onPageSizeChange(value: number) {
    setPageSize(value);
    resetToFirstPage();
  }

  function clearFilters() {
    setSearch("");
    setCategory("");
    setPriceMin("");
    setPriceMax("");
    setSort("newest");
    setPage(1);
  }

  const selectClass =
    "h-9 border border-input bg-background px-2 text-sm text-foreground disabled:opacity-60";

  return (
    <div className="space-y-8">
      <ProductsSubnav />
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h2 className="font-display text-4xl">Products</h2>
          <p className="mt-2 text-muted-foreground">
            Browse, search, and manage your catalogue. Add new items or edit existing ones.
          </p>
        </div>
        <Button asChild className="shrink-0">
          <Link to="/admin/products/new">
            <Plus className="size-4" /> Add product
          </Link>
        </Button>
      </div>

      <section className="border border-border bg-background">
        <div className="space-y-3 border-b border-border px-4 py-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <h3 className="font-display text-xl">
              All products ({total}
              {isFetching && !isLoading ? "…" : ""})
            </h3>
            <label className="flex items-center gap-2 text-sm text-muted-foreground">
              <span className="whitespace-nowrap">Rows</span>
              <select
                className={selectClass}
                value={pageSize}
                onChange={(e) => onPageSizeChange(Number(e.target.value))}
                aria-label="Products per page"
              >
                {PAGE_SIZE_OPTIONS.map((size) => (
                  <option key={size} value={size}>
                    {size}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-6">
            <Input
              placeholder="Search name, SKU, slug…"
              value={search}
              onChange={(e) => onSearchChange(e.target.value)}
              className="lg:col-span-2"
              aria-label="Search products"
            />

            <select
              className={selectClass}
              value={category}
              onChange={(e) => onCategoryChange(e.target.value)}
              aria-label="Filter by category"
            >
              <option value="">All categories</option>
              {PRODUCT_CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>

            <select
              className={selectClass}
              value={sort}
              onChange={(e) => onSortChange(e.target.value as SortValue)}
              aria-label="Sort products"
            >
              {SORT_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>

            <Input
              type="number"
              min={0}
              step={1}
              placeholder="Min ₹"
              value={priceMin}
              onChange={(e) => {
                setPriceMin(e.target.value);
                resetToFirstPage();
              }}
              aria-label="Minimum price"
            />

            <Input
              type="number"
              min={0}
              step={1}
              placeholder="Max ₹"
              value={priceMax}
              onChange={(e) => {
                setPriceMax(e.target.value);
                resetToFirstPage();
              }}
              aria-label="Maximum price"
            />
          </div>

          {hasActiveFilters && (
            <div className="flex justify-end">
              <Button type="button" variant="ghost" size="sm" onClick={clearFilters}>
                Clear filters
              </Button>
            </div>
          )}
        </div>

        {isLoading && <p className="px-4 py-8 text-sm text-muted-foreground">Loading…</p>}

        {!isLoading && products.length === 0 && (
          <div className="px-4 py-16 text-center">
            <p className="text-muted-foreground">No products match your filters.</p>
            {hasActiveFilters ? (
              <Button type="button" className="mt-4" variant="outline" onClick={clearFilters}>
                Clear filters
              </Button>
            ) : (
              <Button asChild className="mt-4" variant="outline">
                <Link to="/admin/products/new">Create your first product</Link>
              </Button>
            )}
          </div>
        )}

        {!isLoading && products.length > 0 && (
          <>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[720px] text-left text-sm">
                <thead className="border-b border-border bg-muted/40 text-xs uppercase tracking-wide text-muted-foreground">
                  <tr>
                    <th className="px-4 py-3 font-medium">Product</th>
                    <th className="px-4 py-3 font-medium">SKU</th>
                    <th className="px-4 py-3 font-medium">Category</th>
                    <th className="px-4 py-3 font-medium">Price</th>
                    <th className="px-4 py-3 font-medium">Status</th>
                    <th className="px-4 py-3 font-medium text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {products.map((p) => {
                    const id = p._id || p.id!;
                    const imgs = (p.images?.length ? p.images : [p.image]).filter(Boolean);
                    const cover = imgs[0];
                    const cloudCount = imgs.filter(isCloudinaryUrl).length;
                    return (
                      <tr key={id} className="hover:bg-muted/20">
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-3">
                            {cover ? (
                              <LazyImage
                                src={cover}
                                alt=""
                                optimizeWidth={96}
                                className="size-12 shrink-0 border border-border object-cover"
                              />
                            ) : (
                              <div className="size-12 shrink-0 bg-muted" />
                            )}
                            <div className="min-w-0">
                              <p className="truncate font-medium">{p.name}</p>
                              <p className="truncate text-xs text-muted-foreground">
                                {cloudCount}/{imgs.length} photos · /{p.slug}
                              </p>
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-3 text-muted-foreground">{p.sku}</td>
                        <td className="px-4 py-3">
                          <select
                            className="max-w-[11rem] border border-input bg-background px-2 py-1.5 text-xs"
                            value={p.category}
                            disabled={categoryMutation.isPending}
                            aria-label={`Category for ${p.name}`}
                            onChange={(e) =>
                              categoryMutation.mutate({ id: String(id), category: e.target.value })
                            }
                          >
                            {adminCategoryOptions(p.category).map((c) => (
                              <option key={c} value={c}>
                                {c}
                              </option>
                            ))}
                          </select>
                        </td>
                        <td className="px-4 py-3">₹{p.price}</td>
                        <td className="px-4 py-3">
                          <span
                            className={
                              p.published === false
                                ? "text-muted-foreground"
                                : "text-green-700 dark:text-green-400"
                            }
                          >
                            {p.published === false ? "Draft" : "Live"}
                          </span>
                          {!p.inStock && (
                            <span className="ml-2 text-xs text-amber-700 dark:text-amber-400">
                              Out of stock
                            </span>
                          )}
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex justify-end gap-2">
                            <Button size="sm" variant="outline" asChild>
                              <Link to="/admin/products/$id" params={{ id: String(id) }}>
                                <Pencil className="size-3.5" /> Edit
                              </Link>
                            </Button>
                            <Button
                              size="sm"
                              variant="destructive"
                              onClick={() => confirmDelete(p)}
                              disabled={deleteMutation.isPending}
                            >
                              <Trash2 className="size-3.5" />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            <div className="flex flex-col gap-3 border-t border-border px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm text-muted-foreground">
                Showing {rangeStart}–{rangeEnd} of {total}
              </p>
              <div className="flex flex-wrap items-center gap-1">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  disabled={currentPage <= 1 || isFetching}
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  aria-label="Previous page"
                >
                  <ChevronLeft className="size-4" />
                  Prev
                </Button>

                {pageItems.map((item, index) =>
                  item === "ellipsis" ? (
                    <span
                      key={`ellipsis-${index}`}
                      className="px-2 text-sm text-muted-foreground"
                      aria-hidden
                    >
                      …
                    </span>
                  ) : (
                    <Button
                      key={item}
                      type="button"
                      size="sm"
                      variant={item === currentPage ? "default" : "outline"}
                      className={cn("min-w-9")}
                      disabled={isFetching}
                      onClick={() => setPage(item)}
                      aria-label={`Page ${item}`}
                      aria-current={item === currentPage ? "page" : undefined}
                    >
                      {item}
                    </Button>
                  ),
                )}

                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  disabled={currentPage >= totalPages || isFetching}
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  aria-label="Next page"
                >
                  Next
                  <ChevronRight className="size-4" />
                </Button>
              </div>
            </div>
          </>
        )}
      </section>
    </div>
  );
}
