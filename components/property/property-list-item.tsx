"use client";

import Image from "next/image";
import Link from "next/link";
import { Bath, Bed, Car, Heart, Maximize, Scale, ShieldCheck } from "lucide-react";
import { Property } from "@/lib/types";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatNaira, formatNumber, cn } from "@/lib/utils";
import { useFavorites } from "@/lib/hooks/use-favorites";
import { useCompare } from "@/lib/hooks/use-compare";
import { getAgentById } from "@/lib/data/agents";

export function PropertyListItem({ property }: { property: Property }) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const { isComparing, toggleCompare } = useCompare();
  const agent = getAgentById(property.agentId);
  const saved = isFavorite(property.id);
  const comparing = isComparing(property.id);

  return (
    <div className="flex flex-col overflow-hidden rounded-2xl border border-navy-100 bg-white shadow-soft transition-shadow hover:shadow-card sm:flex-row">
      <Link href={`/listings/${property.slug}`} className="relative h-56 shrink-0 sm:h-auto sm:w-72">
        <Image
          src={property.images[0]?.url}
          alt={property.title}
          fill
          sizes="(max-width: 768px) 100vw, 288px"
          className="object-cover"
        />
        <div className="absolute left-3 top-3 flex gap-1.5">
          <Badge variant="success">{property.status}</Badge>
          {property.featured && <Badge variant="gold">Featured</Badge>}
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="mb-1 flex items-center gap-2 text-xs font-medium uppercase tracking-wide text-gold-600">
              <span>{property.type}</span>
              <span className="h-1 w-1 rounded-full bg-gold-400" />
              <span>{property.purpose}</span>
              {property.verified && (
                <span className="flex items-center gap-1 text-navy-500">
                  <ShieldCheck className="h-3.5 w-3.5" /> Verified
                </span>
              )}
            </div>
            <Link href={`/listings/${property.slug}`}>
              <h3 className="font-display text-lg font-semibold text-navy-900 hover:text-gold-600">
                {property.title}
              </h3>
            </Link>
            <p className="mt-1 text-sm text-muted-foreground">
              {property.neighborhood}, {property.city}
            </p>
          </div>
          <p className="shrink-0 text-right font-display text-xl font-bold text-navy-900">
            {formatNaira(property.price, { compact: property.price > 50_000_000 })}
            {property.rentPeriod && (
              <span className="block text-xs font-normal text-muted-foreground">/ {property.rentPeriod}</span>
            )}
          </p>
        </div>

        <p className="mt-3 line-clamp-2 text-sm text-muted-foreground">{property.description}</p>

        <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-navy-700">
          {property.bedrooms > 0 && (
            <span className="flex items-center gap-1.5"><Bed className="h-4 w-4 text-navy-400" /> {property.bedrooms} Beds</span>
          )}
          {property.bathrooms > 0 && (
            <span className="flex items-center gap-1.5"><Bath className="h-4 w-4 text-navy-400" /> {property.bathrooms} Baths</span>
          )}
          {property.parkingSpaces > 0 && (
            <span className="flex items-center gap-1.5"><Car className="h-4 w-4 text-navy-400" /> {property.parkingSpaces} Parking</span>
          )}
          <span className="flex items-center gap-1.5">
            <Maximize className="h-4 w-4 text-navy-400" /> {formatNumber(property.landSizeSqm ?? property.sizeSqm)} sqm
          </span>
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-navy-100 pt-4">
          {agent && <p className="text-xs text-muted-foreground">Listed by <span className="font-semibold text-navy-800">{agent.name}</span></p>}
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => toggleFavorite(property.id)}
              className={cn(saved && "border-red-200 text-red-500")}
            >
              <Heart className={cn("h-3.5 w-3.5", saved && "fill-current")} /> Save
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => toggleCompare(property.id)}
              className={cn(comparing && "border-royal-300 text-royal-600")}
            >
              <Scale className="h-3.5 w-3.5" /> Compare
            </Button>
            <Button size="sm" asChild>
              <Link href={`/listings/${property.slug}`}>View Details</Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
