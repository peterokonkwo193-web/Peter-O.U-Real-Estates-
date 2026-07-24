"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { MapPin, X } from "lucide-react";
import { Property } from "@/lib/types";
import { formatNaira } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

function project(properties: Property[]) {
  const lats = properties.map((p) => p.coordinates.lat);
  const lngs = properties.map((p) => p.coordinates.lng);
  const padding = 0.02;
  const minLat = Math.min(...lats) - padding;
  const maxLat = Math.max(...lats) + padding;
  const minLng = Math.min(...lngs) - padding;
  const maxLng = Math.max(...lngs) + padding;

  return properties.map((p) => ({
    property: p,
    // lat increases northward -> invert for top offset
    top: ((maxLat - p.coordinates.lat) / (maxLat - minLat || 1)) * 100,
    left: ((p.coordinates.lng - minLng) / (maxLng - minLng || 1)) * 100,
  }));
}

function CityMap({ city, properties }: { city: string; properties: Property[] }) {
  const [active, setActive] = React.useState<Property | null>(null);
  const points = project(properties);

  return (
    <div className="overflow-hidden rounded-2xl border border-navy-100 bg-white shadow-soft">
      <div className="flex items-center justify-between border-b border-navy-100 px-5 py-3">
        <h3 className="flex items-center gap-2 font-display text-sm font-semibold text-navy-900">
          <MapPin className="h-4 w-4 text-gold-600" /> {city} ({properties.length})
        </h3>
      </div>
      <div className="relative h-[420px] w-full overflow-hidden bg-[radial-gradient(circle_at_20%_20%,#eef1f6_0,#e2e7f0_45%,#d7deea_100%)]">
        <svg className="absolute inset-0 h-full w-full opacity-40" aria-hidden="true">
          <defs>
            <pattern id={`grid-${city}`} width="32" height="32" patternUnits="userSpaceOnUse">
              <path d="M 32 0 L 0 0 0 32" fill="none" stroke="#c7d0e0" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill={`url(#grid-${city})`} />
        </svg>

        {points.map(({ property, top, left }) => (
          <button
            key={property.id}
            onClick={() => setActive(property)}
            style={{ top: `${top}%`, left: `${left}%` }}
            className="group absolute -translate-x-1/2 -translate-y-full"
          >
            <span className="flex flex-col items-center">
              <span className="rounded-full bg-navy-900 px-2 py-1 text-[0.65rem] font-bold text-white shadow-md transition-transform group-hover:scale-110">
                {formatNaira(property.price, { compact: true })}
              </span>
              <MapPin className="-mt-0.5 h-5 w-5 fill-gold-500 text-navy-900" />
            </span>
          </button>
        ))}

        {active && (
          <div className="absolute bottom-4 left-4 right-4 z-10 flex gap-3 rounded-xl border border-navy-100 bg-white p-3 shadow-lift sm:w-80">
            <div className="relative h-16 w-20 shrink-0 overflow-hidden rounded-lg">
              <Image src={active.images[0]?.url} alt={active.title} fill className="object-cover" sizes="80px" />
            </div>
            <div className="min-w-0 flex-1">
              <Badge variant="soft" className="mb-1">{active.type}</Badge>
              <Link href={`/listings/${active.slug}`} className="block truncate text-sm font-semibold text-navy-900 hover:text-gold-600">
                {active.title}
              </Link>
              <p className="text-xs text-muted-foreground">{active.neighborhood}</p>
              <p className="mt-0.5 text-sm font-bold text-navy-900">{formatNaira(active.price, { compact: true })}</p>
            </div>
            <button onClick={() => setActive(null)} aria-label="Close" className="h-5 w-5 shrink-0 text-navy-400 hover:text-navy-800">
              <X className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export function MapView({ properties }: { properties: Property[] }) {
  if (properties.length === 0) {
    return (
      <div className="flex h-72 items-center justify-center rounded-2xl border border-dashed border-navy-200 text-sm text-muted-foreground">
        No properties match your filters yet.
      </div>
    );
  }

  const byCity = properties.reduce<Record<string, Property[]>>((acc, p) => {
    acc[p.city] = acc[p.city] ?? [];
    acc[p.city].push(p);
    return acc;
  }, {});

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {Object.entries(byCity).map(([city, list]) => (
        <CityMap key={city} city={city} properties={list} />
      ))}
    </div>
  );
}
