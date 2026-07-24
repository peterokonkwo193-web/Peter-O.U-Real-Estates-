"use client";

import * as React from "react";
import { PropertyCard } from "@/components/property/property-card";
import { SectionHeading } from "@/components/shared/section-heading";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { properties } from "@/lib/data/properties";

export function FeaturedListings() {
  const featured = properties.filter((p) => p.featured);
  const forSale = featured.filter((p) => p.purpose === "For Sale").slice(0, 6);
  const forRent = featured.filter((p) => p.purpose === "For Rent");
  const rentFallback =
    forRent.length >= 3
      ? forRent.slice(0, 6)
      : [...forRent, ...properties.filter((p) => p.purpose === "For Rent" && !p.featured)].slice(0, 6);

  return (
    <section className="py-20 sm:py-24">
      <div className="container-fluid">
        <SectionHeading
          eyebrow="Handpicked for You"
          title="Featured Luxury Listings"
          description="A curated selection of our most sought-after verified properties across Lagos and Owerri."
          cta={{ label: "View all listings", href: "/listings" }}
        />

        <Tabs defaultValue="sale" className="mt-10">
          <TabsList>
            <TabsTrigger value="sale">For Sale</TabsTrigger>
            <TabsTrigger value="rent">For Rent</TabsTrigger>
          </TabsList>
          <TabsContent value="sale">
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {forSale.map((property, i) => (
                <PropertyCard key={property.id} property={property} index={i} />
              ))}
            </div>
          </TabsContent>
          <TabsContent value="rent">
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {rentFallback.map((property, i) => (
                <PropertyCard key={property.id} property={property} index={i} />
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
}
