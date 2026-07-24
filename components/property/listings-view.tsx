"use client";

import * as React from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { LayoutGrid, List, Map as MapIcon, SlidersHorizontal } from "lucide-react";
import { FiltersPanel, ListingFiltersState, MAX_PRICE } from "@/components/property/filters-panel";
import { PropertyCard } from "@/components/property/property-card";
import { PropertyListItem } from "@/components/property/property-list-item";
import { MapView } from "@/components/property/map-view";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { PaginatedResult, Property } from "@/lib/types";
import { cn } from "@/lib/utils";

type ViewMode = "grid" | "list" | "map";

const SORT_OPTIONS = [
  { value: "newest", label: "Newest First" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "size-desc", label: "Largest First" },
  { value: "popular", label: "Most Viewed" },
];

function buildDefaultFilters(params: URLSearchParams): ListingFiltersState {
  return {
    q: params.get("q") ?? "",
    city: (params.get("city") as ListingFiltersState["city"]) ?? undefined,
    neighborhood: params.get("neighborhood") ?? undefined,
    type: (params.get("type") as ListingFiltersState["type"]) ?? undefined,
    purpose: (params.get("purpose") as ListingFiltersState["purpose"]) ?? undefined,
    category: (params.get("category") as ListingFiltersState["category"]) ?? undefined,
    minPrice: Number(params.get("minPrice") ?? 0),
    maxPrice: Number(params.get("maxPrice") ?? MAX_PRICE),
    minBedrooms: params.get("minBedrooms") ? Number(params.get("minBedrooms")) : undefined,
    minBathrooms: params.get("minBathrooms") ? Number(params.get("minBathrooms")) : undefined,
  };
}

export function ListingsView() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [viewMode, setViewMode] = React.useState<ViewMode>("grid");
  const [sort, setSort] = React.useState(searchParams.get("sort") ?? "newest");
  const [page, setPage] = React.useState(1);
  const [mobileFiltersOpen, setMobileFiltersOpen] = React.useState(false);
  const [filters, setFilters] = React.useState<ListingFiltersState>(() =>
    buildDefaultFilters(searchParams)
  );

  React.useEffect(() => {
    setPage(1);
  }, [filters, sort]);

  const queryString = React.useMemo(() => {
    const params = new URLSearchParams();
    if (filters.q) params.set("q", filters.q);
    if (filters.city) params.set("city", filters.city);
    if (filters.neighborhood) params.set("neighborhood", filters.neighborhood);
    if (filters.type) params.set("type", filters.type);
    if (filters.purpose) params.set("purpose", filters.purpose);
    if (filters.category) params.set("category", filters.category);
    if (filters.minPrice) params.set("minPrice", String(filters.minPrice));
    if (filters.maxPrice && filters.maxPrice !== MAX_PRICE) params.set("maxPrice", String(filters.maxPrice));
    if (filters.minBedrooms) params.set("minBedrooms", String(filters.minBedrooms));
    if (filters.minBathrooms) params.set("minBathrooms", String(filters.minBathrooms));
    params.set("sort", sort);
    params.set("page", String(page));
    params.set("pageSize", viewMode === "map" ? "200" : "12");
    return params.toString();
  }, [filters, sort, page, viewMode]);

  React.useEffect(() => {
    router.replace(`/listings?${queryString}`, { scroll: false });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [queryString]);

  const { data, isLoading } = useQuery<PaginatedResult<Property>>({
    queryKey: ["properties", queryString],
    queryFn: async () => {
      const res = await fetch(`/api/properties?${queryString}`);
      if (!res.ok) throw new Error("Failed to load properties");
      return res.json();
    },
  });

  function handleFilterChange(next: Partial<ListingFiltersState>) {
    setFilters((prev) => ({ ...prev, ...next }));
  }

  function handleReset() {
    setFilters({ q: "", minPrice: 0, maxPrice: MAX_PRICE });
  }

  const results = data?.items ?? [];
  const total = data?.total ?? 0;
  const totalPages = data?.totalPages ?? 1;

  return (
    <div className="container-fluid py-10">
      <div className="grid gap-8 lg:grid-cols-[300px_1fr]">
        <aside className="hidden lg:block">
          <div className="sticky top-24">
            <FiltersPanel filters={filters} onChange={handleFilterChange} onReset={handleReset} />
          </div>
        </aside>

        <div>
          <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm text-muted-foreground">
                {isLoading ? "Loading properties…" : `${total} propert${total === 1 ? "y" : "ies"} found`}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <Sheet open={mobileFiltersOpen} onOpenChange={setMobileFiltersOpen}>
                <SheetTrigger asChild>
                  <Button variant="outline" size="sm" className="lg:hidden">
                    <SlidersHorizontal className="h-3.5 w-3.5" /> Filters
                  </Button>
                </SheetTrigger>
                <SheetContent side="left" className="w-[85vw] overflow-y-auto sm:w-96">
                  <SheetHeader>
                    <SheetTitle>Filters</SheetTitle>
                  </SheetHeader>
                  <div className="mt-4">
                    <FiltersPanel filters={filters} onChange={handleFilterChange} onReset={handleReset} />
                  </div>
                </SheetContent>
              </Sheet>

              <Select value={sort} onValueChange={setSort}>
                <SelectTrigger className="w-48">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {SORT_OPTIONS.map((opt) => (
                    <SelectItem key={opt.value} value={opt.value}>
                      {opt.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <div className="flex items-center rounded-full border border-navy-100 bg-white p-1">
                {(
                  [
                    { mode: "grid", icon: LayoutGrid },
                    { mode: "list", icon: List },
                    { mode: "map", icon: MapIcon },
                  ] as const
                ).map(({ mode, icon: Icon }) => (
                  <button
                    key={mode}
                    onClick={() => setViewMode(mode)}
                    aria-label={`${mode} view`}
                    className={cn(
                      "flex h-8 w-8 items-center justify-center rounded-full transition-colors",
                      viewMode === mode ? "bg-navy-900 text-white" : "text-navy-400 hover:text-navy-800"
                    )}
                  >
                    <Icon className="h-4 w-4" />
                  </button>
                ))}
              </div>
            </div>
          </div>

          {isLoading ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="shimmer-bg h-96 rounded-2xl" />
              ))}
            </div>
          ) : results.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-navy-200 py-20 text-center">
              <p className="font-display text-lg font-semibold text-navy-900">No properties match your filters</p>
              <p className="mt-2 max-w-sm text-sm text-muted-foreground">
                Try widening your price range or clearing a few filters to see more results.
              </p>
              <Button className="mt-6" onClick={handleReset}>Reset Filters</Button>
            </div>
          ) : viewMode === "grid" ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {results.map((property, i) => (
                <PropertyCard key={property.id} property={property} index={i} />
              ))}
            </div>
          ) : viewMode === "list" ? (
            <div className="flex flex-col gap-5">
              {results.map((property) => (
                <PropertyListItem key={property.id} property={property} />
              ))}
            </div>
          ) : (
            <MapView properties={results} />
          )}

          {viewMode !== "map" && totalPages > 1 && (
            <div className="mt-10 flex items-center justify-center gap-2">
              <Button
                variant="outline"
                size="sm"
                disabled={page <= 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
              >
                Previous
              </Button>
              {Array.from({ length: totalPages }).map((_, i) => (
                <button
                  key={i}
                  onClick={() => setPage(i + 1)}
                  className={cn(
                    "h-9 w-9 rounded-full text-sm font-medium transition-colors",
                    page === i + 1 ? "bg-navy-900 text-white" : "text-navy-600 hover:bg-navy-50"
                  )}
                >
                  {i + 1}
                </button>
              ))}
              <Button
                variant="outline"
                size="sm"
                disabled={page >= totalPages}
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              >
                Next
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
