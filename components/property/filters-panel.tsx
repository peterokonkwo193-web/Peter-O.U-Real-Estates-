"use client";

import * as React from "react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { neighborhoods } from "@/lib/data/neighborhoods";
import { formatNaira } from "@/lib/utils";
import { PropertyType, PropertyPurpose, PropertyCategory } from "@/lib/types";
import { RotateCcw } from "lucide-react";

export interface ListingFiltersState {
  q: string;
  city?: "Lagos" | "Owerri";
  neighborhood?: string;
  type?: PropertyType;
  purpose?: PropertyPurpose;
  category?: PropertyCategory;
  minPrice: number;
  maxPrice: number;
  minBedrooms?: number;
  minBathrooms?: number;
}

export const PROPERTY_TYPES: PropertyType[] = [
  "Apartment",
  "Duplex",
  "Detached House",
  "Semi-Detached House",
  "Terrace House",
  "Commercial Building",
  "Land",
  "Office Space",
  "Student Hostel",
  "Luxury Villa",
  "Penthouse",
  "Bungalow",
];

export const MAX_PRICE = 1_500_000_000;

export function FiltersPanel({
  filters,
  onChange,
  onReset,
}: {
  filters: ListingFiltersState;
  onChange: (next: Partial<ListingFiltersState>) => void;
  onReset: () => void;
}) {
  return (
    <div className="rounded-2xl border border-navy-100 bg-white p-5 shadow-soft">
      <div className="mb-2 flex items-center justify-between">
        <h3 className="font-display text-base font-semibold text-navy-900">Filters</h3>
        <Button variant="ghost" size="sm" onClick={onReset} className="text-xs text-muted-foreground">
          <RotateCcw className="h-3.5 w-3.5" /> Reset
        </Button>
      </div>

      <Accordion type="multiple" defaultValue={["location", "type", "price"]}>
        <AccordionItem value="location">
          <AccordionTrigger>Location</AccordionTrigger>
          <AccordionContent>
            <div className="mb-3 flex gap-2">
              {(["Lagos", "Owerri"] as const).map((c) => (
                <button
                  key={c}
                  onClick={() => onChange({ city: filters.city === c ? undefined : c, neighborhood: undefined })}
                  className={`flex-1 rounded-xl border px-3 py-2 text-xs font-semibold transition-colors ${
                    filters.city === c
                      ? "border-navy-900 bg-navy-900 text-white"
                      : "border-navy-100 text-navy-700 hover:border-navy-300"
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
            <div className="max-h-48 space-y-1 overflow-y-auto pr-1">
              {neighborhoods
                .filter((n) => !filters.city || n.city === filters.city)
                .map((n) => (
                  <label
                    key={n.slug}
                    className="flex cursor-pointer items-center gap-2 rounded-lg px-2 py-1.5 text-sm text-navy-700 hover:bg-navy-50"
                  >
                    <Checkbox
                      checked={filters.neighborhood === n.name}
                      onCheckedChange={(checked) =>
                        onChange({ neighborhood: checked ? n.name : undefined })
                      }
                    />
                    {n.name}
                  </label>
                ))}
            </div>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="purpose">
          <AccordionTrigger>Purpose</AccordionTrigger>
          <AccordionContent>
            <div className="flex flex-wrap gap-2">
              {(["For Sale", "For Rent", "Short Let"] as PropertyPurpose[]).map((p) => (
                <button
                  key={p}
                  onClick={() => onChange({ purpose: filters.purpose === p ? undefined : p })}
                  className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors ${
                    filters.purpose === p
                      ? "border-gold-500 bg-gold-50 text-gold-700"
                      : "border-navy-100 text-navy-700 hover:border-navy-300"
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="type">
          <AccordionTrigger>Property Type</AccordionTrigger>
          <AccordionContent>
            <div className="grid grid-cols-2 gap-1.5">
              {PROPERTY_TYPES.map((t) => (
                <label
                  key={t}
                  className="flex cursor-pointer items-center gap-2 rounded-lg px-2 py-1.5 text-xs text-navy-700 hover:bg-navy-50"
                >
                  <Checkbox
                    checked={filters.type === t}
                    onCheckedChange={(checked) => onChange({ type: checked ? t : undefined })}
                  />
                  {t}
                </label>
              ))}
            </div>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="category">
          <AccordionTrigger>Category</AccordionTrigger>
          <AccordionContent>
            <div className="flex flex-wrap gap-2">
              {(["Residential", "Commercial", "Land"] as PropertyCategory[]).map((c) => (
                <button
                  key={c}
                  onClick={() => onChange({ category: filters.category === c ? undefined : c })}
                  className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors ${
                    filters.category === c
                      ? "border-gold-500 bg-gold-50 text-gold-700"
                      : "border-navy-100 text-navy-700 hover:border-navy-300"
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="price">
          <AccordionTrigger>Price Range</AccordionTrigger>
          <AccordionContent>
            <Slider
              min={0}
              max={MAX_PRICE}
              step={1_000_000}
              value={[filters.minPrice, filters.maxPrice]}
              onValueChange={([min, max]) => onChange({ minPrice: min, maxPrice: max })}
            />
            <div className="mt-3 flex items-center justify-between text-xs text-muted-foreground">
              <span>{formatNaira(filters.minPrice, { compact: true })}</span>
              <span>{formatNaira(filters.maxPrice, { compact: true })}{filters.maxPrice === MAX_PRICE ? "+" : ""}</span>
            </div>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="rooms">
          <AccordionTrigger>Bedrooms &amp; Bathrooms</AccordionTrigger>
          <AccordionContent>
            <div className="space-y-3">
              <div>
                <Label className="mb-2 block text-xs">Minimum Bedrooms</Label>
                <div className="flex gap-1.5">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <button
                      key={n}
                      onClick={() =>
                        onChange({ minBedrooms: filters.minBedrooms === n ? undefined : n })
                      }
                      className={`h-8 w-8 rounded-lg border text-xs font-semibold transition-colors ${
                        filters.minBedrooms === n
                          ? "border-navy-900 bg-navy-900 text-white"
                          : "border-navy-100 text-navy-700 hover:border-navy-300"
                      }`}
                    >
                      {n}+
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <Label className="mb-2 block text-xs">Minimum Bathrooms</Label>
                <div className="flex gap-1.5">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <button
                      key={n}
                      onClick={() =>
                        onChange({ minBathrooms: filters.minBathrooms === n ? undefined : n })
                      }
                      className={`h-8 w-8 rounded-lg border text-xs font-semibold transition-colors ${
                        filters.minBathrooms === n
                          ? "border-navy-900 bg-navy-900 text-white"
                          : "border-navy-100 text-navy-700 hover:border-navy-300"
                      }`}
                    >
                      {n}+
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="keyword">
          <AccordionTrigger>Keyword</AccordionTrigger>
          <AccordionContent>
            <Input
              placeholder="e.g. pool, waterfront, hostel"
              value={filters.q}
              onChange={(e) => onChange({ q: e.target.value })}
            />
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  );
}
