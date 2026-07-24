"use client";

import { PropertyCard } from "@/components/property/property-card";
import { SectionHeading } from "@/components/shared/section-heading";
import { latestProperties } from "@/lib/data/properties";

export function RecentProperties() {
  const recent = latestProperties(8);

  return (
    <section className="py-20 sm:py-24">
      <div className="container-fluid">
        <SectionHeading
          eyebrow="Fresh on the Market"
          title="Recently Added Properties"
          description="New listings added by our team this month across Lagos and Owerri."
          cta={{ label: "View all listings", href: "/listings?sort=newest" }}
        />

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {recent.map((property, i) => (
            <PropertyCard key={property.id} property={property} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
