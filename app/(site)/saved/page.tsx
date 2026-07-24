"use client";

import Link from "next/link";
import { Heart } from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { PropertyCard } from "@/components/property/property-card";
import { Button } from "@/components/ui/button";
import { useFavorites } from "@/lib/hooks/use-favorites";
import { properties } from "@/lib/data/properties";

export default function SavedPropertiesPage() {
  const { favorites } = useFavorites();
  const saved = properties.filter((p) => favorites.includes(p.id));

  return (
    <>
      <PageHeader
        eyebrow="Your Shortlist"
        title="Saved Properties"
        description="Properties you've saved for later, stored right in your browser."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Saved Properties" }]}
      />

      <section className="py-16">
        <div className="container-fluid">
          {saved.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-navy-200 py-24 text-center">
              <Heart className="h-10 w-10 text-navy-200" />
              <p className="mt-4 font-display text-lg font-semibold text-navy-900">No saved properties yet</p>
              <p className="mt-2 max-w-sm text-sm text-muted-foreground">
                Tap the heart icon on any listing to save it here for easy comparison later.
              </p>
              <Button className="mt-6" asChild>
                <Link href="/listings">Browse Properties</Link>
              </Button>
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {saved.map((property, i) => (
                <PropertyCard key={property.id} property={property} index={i} />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
