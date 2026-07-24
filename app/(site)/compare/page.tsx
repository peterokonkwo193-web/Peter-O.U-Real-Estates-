"use client";

import Image from "next/image";
import Link from "next/link";
import { Scale, X } from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { useCompare } from "@/lib/hooks/use-compare";
import { properties } from "@/lib/data/properties";
import { getAgentById } from "@/lib/data/agents";
import { formatNaira, formatNumber } from "@/lib/utils";

const ROWS: { label: string; render: (p: (typeof properties)[number]) => React.ReactNode }[] = [
  { label: "Price", render: (p) => formatNaira(p.price, { compact: true }) + (p.rentPeriod ? ` / ${p.rentPeriod}` : "") },
  { label: "Type", render: (p) => p.type },
  { label: "Purpose", render: (p) => p.purpose },
  { label: "Status", render: (p) => p.status },
  { label: "Location", render: (p) => `${p.neighborhood}, ${p.city}` },
  { label: "Bedrooms", render: (p) => p.bedrooms || "—" },
  { label: "Bathrooms", render: (p) => p.bathrooms || "—" },
  { label: "Parking", render: (p) => p.parkingSpaces || "—" },
  { label: "Size", render: (p) => `${formatNumber(p.landSizeSqm ?? p.sizeSqm)} sqm` },
  { label: "Year Built", render: (p) => p.yearBuilt ?? "—" },
  { label: "Investment Score", render: (p) => `${p.investmentScore} / 100` },
  { label: "Est. ROI", render: (p) => `${p.estimatedRoiPercent}%` },
  { label: "Agent", render: (p) => getAgentById(p.agentId)?.name ?? "—" },
];

export default function ComparePage() {
  const { compareIds, toggleCompare, clearCompare } = useCompare();
  const items = properties.filter((p) => compareIds.includes(p.id));

  return (
    <>
      <PageHeader
        eyebrow="Side by Side"
        title="Compare Properties"
        description="Compare up to 4 properties on price, size, and investment fundamentals."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Compare" }]}
      />

      <section className="py-16">
        <div className="container-fluid">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-navy-200 py-24 text-center">
              <Scale className="h-10 w-10 text-navy-200" />
              <p className="mt-4 font-display text-lg font-semibold text-navy-900">Nothing to compare yet</p>
              <p className="mt-2 max-w-sm text-sm text-muted-foreground">
                Add up to 4 properties from any listing card to compare them side by side.
              </p>
              <Button className="mt-6" asChild>
                <Link href="/listings">Browse Properties</Link>
              </Button>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <div className="mb-4 flex justify-end">
                <Button variant="outline" size="sm" onClick={clearCompare}>Clear All</Button>
              </div>
              <table className="w-full min-w-[720px] border-separate border-spacing-0 overflow-hidden rounded-2xl border border-navy-100 bg-white shadow-soft">
                <thead>
                  <tr>
                    <th className="w-40 border-b border-navy-100 bg-navy-50/60 p-4 text-left text-xs font-semibold uppercase text-muted-foreground">
                      Property
                    </th>
                    {items.map((p) => (
                      <th key={p.id} className="min-w-[220px] border-b border-navy-100 p-4 text-left">
                        <div className="relative mb-3 h-32 w-full overflow-hidden rounded-xl">
                          <Image src={p.images[0]?.url} alt={p.title} fill sizes="220px" className="object-cover" />
                          <button
                            onClick={() => toggleCompare(p.id)}
                            className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-full bg-white/90 text-navy-700 hover:bg-white"
                            aria-label="Remove from compare"
                          >
                            <X className="h-3.5 w-3.5" />
                          </button>
                        </div>
                        <Link href={`/listings/${p.slug}`} className="line-clamp-2 text-sm font-semibold text-navy-900 hover:text-gold-600">
                          {p.title}
                        </Link>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {ROWS.map((row, i) => (
                    <tr key={row.label} className={i % 2 === 0 ? "bg-white" : "bg-navy-50/30"}>
                      <td className="border-b border-navy-100 p-4 text-sm font-semibold text-navy-800">{row.label}</td>
                      {items.map((p) => (
                        <td key={p.id} className="border-b border-navy-100 p-4 text-sm text-navy-700">
                          {row.render(p)}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
