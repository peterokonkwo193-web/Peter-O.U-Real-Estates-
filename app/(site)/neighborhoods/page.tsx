import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, TrendingUp } from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { SectionHeading } from "@/components/shared/section-heading";
import { Badge } from "@/components/ui/badge";
import { neighborhoods, neighborhoodsByCity } from "@/lib/data/neighborhoods";
import { formatNaira } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Neighborhood Guide",
  description:
    "Explore lifestyle, average prices, and investment potential across 23 neighborhoods in Lagos and Owerri.",
};

function NeighborhoodGrid({ city }: { city: "Lagos" | "Owerri" }) {
  const list = neighborhoodsByCity(city);
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {list.map((n) => (
        <Link
          key={n.slug}
          href={`/neighborhoods/${n.slug}`}
          className="group overflow-hidden rounded-2xl border border-navy-100 bg-white shadow-soft transition-shadow hover:shadow-card"
        >
          <div className="relative h-44 w-full overflow-hidden">
            <Image src={n.heroImage} alt={n.name} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover transition-transform duration-700 group-hover:scale-110" />
            <div className="absolute inset-0 bg-gradient-to-t from-navy-950/70 to-transparent" />
            <div className="absolute bottom-3 left-4 flex items-center gap-1.5 text-white">
              <h3 className="font-display text-lg font-bold">{n.name}</h3>
              <ArrowUpRight className="h-4 w-4 opacity-0 transition-opacity group-hover:opacity-100" />
            </div>
          </div>
          <div className="p-5">
            <p className="line-clamp-2 text-sm text-muted-foreground">{n.description}</p>
            <div className="mt-4 flex items-center justify-between">
              <div>
                <p className="text-xs text-muted-foreground">Avg. Price</p>
                <p className="font-display text-sm font-bold text-navy-900">{formatNaira(n.averagePrice, { compact: true })}</p>
              </div>
              <Badge variant="soft" className="flex items-center gap-1">
                <TrendingUp className="h-3 w-3" /> {n.investmentPotential}
              </Badge>
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
}

export default function NeighborhoodsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Neighborhood Guide"
        title="Explore Where You'll Live"
        description={`Deep-dive lifestyle, pricing, and investment data across ${neighborhoods.length} neighborhoods in Lagos and Owerri.`}
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Neighborhoods" }]}
      />

      <section className="py-20">
        <div className="container-fluid space-y-16">
          <div>
            <SectionHeading eyebrow="Lagos" title="Lagos Neighborhoods" />
            <div className="mt-8">
              <NeighborhoodGrid city="Lagos" />
            </div>
          </div>
          <div>
            <SectionHeading eyebrow="Owerri" title="Owerri Neighborhoods" />
            <div className="mt-8">
              <NeighborhoodGrid city="Owerri" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
