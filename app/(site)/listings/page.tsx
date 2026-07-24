import { Suspense } from "react";
import type { Metadata } from "next";
import { PageHeader } from "@/components/shared/page-header";
import { ListingsView } from "@/components/property/listings-view";

export const metadata: Metadata = {
  title: "Property Listings",
  description:
    "Browse verified properties for sale and rent across Lagos and Owerri — apartments, duplexes, land, offices, and luxury villas.",
};

export default function ListingsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Browse Properties"
        title="Find Your Next Property"
        description="Filter by location, type, budget, and more to discover verified listings across Lagos and Owerri."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Listings" }]}
      />
      <Suspense fallback={<div className="container-fluid py-20 text-center text-muted-foreground">Loading listings…</div>}>
        <ListingsView />
      </Suspense>
    </>
  );
}
