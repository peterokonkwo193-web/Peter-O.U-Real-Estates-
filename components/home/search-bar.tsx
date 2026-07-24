"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Search, MapPin, Home as HomeIcon, Wallet } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { neighborhoods } from "@/lib/data/neighborhoods";

const PRICE_BANDS = [
  { label: "Any Budget", min: undefined, max: undefined },
  { label: "Under ₦20M", min: undefined, max: 20_000_000 },
  { label: "₦20M – ₦50M", min: 20_000_000, max: 50_000_000 },
  { label: "₦50M – ₦150M", min: 50_000_000, max: 150_000_000 },
  { label: "₦150M – ₦500M", min: 150_000_000, max: 500_000_000 },
  { label: "Above ₦500M", min: 500_000_000, max: undefined },
];

export function HeroSearchBar({ className }: { className?: string }) {
  const router = useRouter();
  const [purpose, setPurpose] = React.useState<"For Sale" | "For Rent">("For Sale");
  const [keyword, setKeyword] = React.useState("");
  const [neighborhood, setNeighborhood] = React.useState<string>("");
  const [priceBand, setPriceBand] = React.useState("0");

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    const params = new URLSearchParams();
    params.set("purpose", purpose);
    if (keyword) params.set("q", keyword);
    if (neighborhood) params.set("neighborhood", neighborhood);
    const band = PRICE_BANDS[Number(priceBand)];
    if (band.min) params.set("minPrice", String(band.min));
    if (band.max) params.set("maxPrice", String(band.max));
    router.push(`/listings?${params.toString()}`);
  }

  return (
    <form
      onSubmit={handleSearch}
      className={
        className ??
        "w-full max-w-4xl rounded-2xl border border-white/15 bg-white/95 p-3 shadow-lift backdrop-blur sm:rounded-3xl sm:p-4"
      }
    >
      <Tabs value={purpose} onValueChange={(v) => setPurpose(v as "For Sale" | "For Rent")}>
        <TabsList className="mb-3 bg-navy-50">
          <TabsTrigger value="For Sale">Buy</TabsTrigger>
          <TabsTrigger value="For Rent">Rent</TabsTrigger>
        </TabsList>
      </Tabs>

      <div className="grid gap-2.5 sm:grid-cols-[1.3fr_1fr_1fr_auto]">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-navy-400" />
          <Input
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            placeholder="Search by title, city, or keyword"
            className="pl-10"
          />
        </div>

        <Select value={neighborhood} onValueChange={setNeighborhood}>
          <SelectTrigger>
            <MapPin className="mr-1.5 h-4 w-4 shrink-0 text-navy-400" />
            <SelectValue placeholder="Any Location" />
          </SelectTrigger>
          <SelectContent>
            {neighborhoods.map((n) => (
              <SelectItem key={n.slug} value={n.name}>
                {n.name}, {n.city}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select value={priceBand} onValueChange={setPriceBand}>
          <SelectTrigger>
            <Wallet className="mr-1.5 h-4 w-4 shrink-0 text-navy-400" />
            <SelectValue placeholder="Any Budget" />
          </SelectTrigger>
          <SelectContent>
            {PRICE_BANDS.map((band, i) => (
              <SelectItem key={band.label} value={String(i)}>
                {band.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Button type="submit" variant="gold" size="lg" className="sm:px-6">
          <Search className="h-4 w-4" />
          <span className="sm:hidden">Search Properties</span>
          <span className="hidden sm:inline">Search</span>
        </Button>
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-2 px-1 text-xs text-navy-500">
        <HomeIcon className="h-3.5 w-3.5" />
        <span>Popular:</span>
        {["Ikoyi", "Lekki Phase 1", "Banana Island", "New Owerri", "Aladinma"].map((p) => (
          <button
            key={p}
            type="button"
            onClick={() => setNeighborhood(p)}
            className="rounded-full border border-navy-100 px-2.5 py-1 transition-colors hover:border-gold-400 hover:text-gold-700"
          >
            {p}
          </button>
        ))}
      </div>
    </form>
  );
}
