import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Image from "next/image";
import { Home, MapPin, TrendingUp, Wallet } from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { SectionHeading } from "@/components/shared/section-heading";
import { PropertyCard } from "@/components/property/property-card";
import { PropertyMapEmbed } from "@/components/property/property-map-embed";
import { neighborhoods, getNeighborhood } from "@/lib/data/neighborhoods";
import { properties } from "@/lib/data/properties";
import { formatNaira } from "@/lib/utils";

export function generateStaticParams() {
  return neighborhoods.map((n) => ({ slug: n.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const n = getNeighborhood(params.slug);
  if (!n) return {};
  return { title: `${n.name} Neighborhood Guide`, description: n.description };
}

export default function NeighborhoodDetailPage({ params }: { params: { slug: string } }) {
  const neighborhood = getNeighborhood(params.slug);
  if (!neighborhood) notFound();

  const listings = properties.filter((p) => p.neighborhood === neighborhood.name);

  return (
    <>
      <PageHeader
        eyebrow={neighborhood.city}
        title={neighborhood.name}
        description={neighborhood.description}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Neighborhoods", href: "/neighborhoods" },
          { label: neighborhood.name },
        ]}
      />

      <section className="py-16">
        <div className="container-fluid grid gap-10 lg:grid-cols-[1fr_360px]">
          <div className="space-y-10">
            <div className="relative aspect-video w-full overflow-hidden rounded-2xl shadow-lift">
              <Image src={neighborhood.heroImage} alt={neighborhood.name} fill className="object-cover" sizes="(max-width: 1024px) 100vw, 700px" />
            </div>

            <div>
              <h2 className="font-display text-xl font-bold text-navy-950">Lifestyle</h2>
              <p className="mt-3 leading-relaxed text-muted-foreground">{neighborhood.lifestyle}</p>
            </div>

            <div>
              <h2 className="font-display text-xl font-bold text-navy-950">Gallery</h2>
              <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {neighborhood.gallery.map((src, i) => (
                  <div key={src + i} className="relative aspect-square overflow-hidden rounded-xl">
                    <Image src={src} alt={`${neighborhood.name} photo ${i + 1}`} fill sizes="200px" className="object-cover" />
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h2 className="font-display text-xl font-bold text-navy-950">Nearby Attractions</h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {neighborhood.nearbyAttractions.map((a) => (
                  <span key={a} className="flex items-center gap-1.5 rounded-full border border-navy-100 px-3 py-1.5 text-sm text-navy-700">
                    <MapPin className="h-3.5 w-3.5 text-gold-500" /> {a}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <h2 className="font-display text-xl font-bold text-navy-950">Map</h2>
              <div className="mt-4">
                <PropertyMapEmbed coordinates={neighborhood.center} address={neighborhood.name} />
              </div>
            </div>
          </div>

          <aside className="space-y-4">
            <div className="rounded-2xl border border-navy-100 bg-white p-6 shadow-soft">
              <h3 className="font-display text-base font-semibold text-navy-900">Market Snapshot</h3>
              <div className="mt-4 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Wallet className="h-4 w-4 text-gold-500" /> Average Price
                  </span>
                  <span className="font-display text-sm font-bold text-navy-900">{formatNaira(neighborhood.averagePrice, { compact: true })}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Home className="h-4 w-4 text-gold-500" /> Rental Demand
                  </span>
                  <span className="font-display text-sm font-bold text-navy-900">{neighborhood.rentalDemand}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2 text-sm text-muted-foreground">
                    <TrendingUp className="h-4 w-4 text-gold-500" /> Investment Potential
                  </span>
                  <span className="font-display text-sm font-bold text-navy-900">{neighborhood.investmentPotential}</span>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {listings.length > 0 && (
        <section className="border-t border-navy-100 bg-navy-50/60 py-16">
          <div className="container-fluid">
            <SectionHeading title={`Available Properties in ${neighborhood.name}`} cta={{ label: "View all listings", href: "/listings" }} />
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {listings.map((property, i) => (
                <PropertyCard key={property.id} property={property} index={i} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
