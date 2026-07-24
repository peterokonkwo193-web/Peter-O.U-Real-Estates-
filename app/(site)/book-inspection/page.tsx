"use client";

import * as React from "react";
import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { CalendarCheck2, Car, MapPin, ShieldCheck } from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { InspectionWidget } from "@/components/property/inspection-widget";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { properties } from "@/lib/data/properties";

const PERKS = [
  { icon: ShieldCheck, text: "Accompanied by a verified Peter O.U agent" },
  { icon: Car, text: "Free inspection logistics within Lagos & Owerri metro" },
  { icon: CalendarCheck2, text: "Confirmation by phone or WhatsApp within 24 hours" },
];

function BookInspectionContent() {
  const searchParams = useSearchParams();
  const preselected = searchParams.get("property") ?? undefined;
  const [propertyId, setPropertyId] = React.useState(preselected ?? "");
  const selected = properties.find((p) => p.id === propertyId || p.slug === propertyId);

  return (
    <section className="py-16">
      <div className="container-fluid grid gap-10 lg:grid-cols-[1fr_1.1fr]">
        <div>
          <h2 className="font-display text-xl font-bold text-navy-950">Why Book With Us</h2>
          <div className="mt-6 space-y-5">
            {PERKS.map((perk) => (
              <div key={perk.text} className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gold-50 text-gold-600">
                  <perk.icon className="h-5 w-5" />
                </div>
                <p className="mt-1.5 text-sm text-navy-700">{perk.text}</p>
              </div>
            ))}
          </div>

          {selected && (
            <div className="mt-8 rounded-2xl border border-navy-100 bg-white p-5 shadow-soft">
              <p className="text-xs uppercase tracking-wide text-muted-foreground">Selected Property</p>
              <p className="mt-1 font-display text-base font-semibold text-navy-900">{selected.title}</p>
              <p className="mt-1 flex items-center gap-1.5 text-sm text-muted-foreground">
                <MapPin className="h-3.5 w-3.5" /> {selected.neighborhood}, {selected.city}
              </p>
            </div>
          )}
        </div>

        <div className="rounded-2xl border border-navy-100 bg-white p-6 shadow-soft sm:p-8">
          <h2 className="font-display text-xl font-bold text-navy-950">Book an Inspection</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Choose a property (optional) and your preferred date and time.
          </p>

          <div className="mt-6">
            <Label className="mb-1.5 block text-xs">Property (optional)</Label>
            <Select value={propertyId} onValueChange={setPropertyId}>
              <SelectTrigger>
                <SelectValue placeholder="General inquiry — no specific property" />
              </SelectTrigger>
              <SelectContent>
                {properties.slice(0, 30).map((p) => (
                  <SelectItem key={p.id} value={p.id}>
                    {p.title}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="mt-6">
            <InspectionWidget propertyId={selected?.id} propertyTitle={selected?.title} />
          </div>
        </div>
      </div>
    </section>
  );
}

export default function BookInspectionPage() {
  return (
    <>
      <PageHeader
        eyebrow="Book an Inspection"
        title="Schedule a Property Inspection"
        description="Pick a date and time that works for you — we'll confirm within 24 hours."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Book Inspection" }]}
      />
      <Suspense fallback={<div className="container-fluid py-20 text-center text-muted-foreground">Loading…</div>}>
        <BookInspectionContent />
      </Suspense>
    </>
  );
}
