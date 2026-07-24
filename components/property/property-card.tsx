"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Bath, Bed, Car, Heart, Maximize, Scale, Share2, ShieldCheck } from "lucide-react";
import { Property } from "@/lib/types";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { formatNaira, formatNumber, cn } from "@/lib/utils";
import { useFavorites } from "@/lib/hooks/use-favorites";
import { useCompare } from "@/lib/hooks/use-compare";
import { useToast } from "@/components/ui/toast";
import { getAgentById } from "@/lib/data/agents";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

const statusVariant: Record<Property["status"], "success" | "danger" | "warning" | "info" | "soft"> = {
  Available: "success",
  Sold: "danger",
  Rented: "danger",
  "Under Offer": "warning",
  "Coming Soon": "info",
};

export function PropertyCard({ property, index = 0 }: { property: Property; index?: number }) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const { isComparing, toggleCompare, maxReached } = useCompare();
  const { toast } = useToast();
  const agent = getAgentById(property.agentId);
  const saved = isFavorite(property.id);
  const comparing = isComparing(property.id);

  function handleShare(e: React.MouseEvent) {
    e.preventDefault();
    const url = `${window.location.origin}/listings/${property.slug}`;
    if (navigator.share) {
      navigator.share({ title: property.title, url }).catch(() => {});
    } else {
      navigator.clipboard.writeText(url);
      toast("Link copied", "Property link copied to your clipboard.");
    }
  }

  function handleSave(e: React.MouseEvent) {
    e.preventDefault();
    toggleFavorite(property.id);
    toast(saved ? "Removed from saved" : "Saved!", property.title);
  }

  function handleCompare(e: React.MouseEvent) {
    e.preventDefault();
    if (!comparing && maxReached) {
      toast("Compare list full", "Remove a property to add a new one (max 4).");
      return;
    }
    toggleCompare(property.id);
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay: Math.min(index, 6) * 0.06, ease: [0.16, 1, 0.3, 1] }}
      className="group"
    >
      <Link
        href={`/listings/${property.slug}`}
        className="flex h-full flex-col overflow-hidden rounded-2xl border border-navy-100/70 bg-white shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-lift"
      >
        <div className="relative aspect-[4/3] w-full overflow-hidden">
          <Image
            src={property.images[0]?.url}
            alt={property.images[0]?.alt ?? property.title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-x-0 top-0 flex items-start justify-between p-3">
            <div className="flex flex-wrap gap-1.5">
              <Badge variant={statusVariant[property.status]}>{property.status}</Badge>
              {property.featured && <Badge variant="gold">Featured</Badge>}
            </div>
            <div className="flex flex-col gap-1.5">
              <Tooltip>
                <TooltipTrigger asChild>
                  <button
                    onClick={handleSave}
                    aria-label="Save property"
                    className={cn(
                      "flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-navy-700 shadow-soft backdrop-blur transition-colors hover:bg-white",
                      saved && "text-red-500"
                    )}
                  >
                    <Heart className={cn("h-4 w-4", saved && "fill-current")} />
                  </button>
                </TooltipTrigger>
                <TooltipContent side="left">{saved ? "Saved" : "Save property"}</TooltipContent>
              </Tooltip>
              <Tooltip>
                <TooltipTrigger asChild>
                  <button
                    onClick={handleCompare}
                    aria-label="Add to compare"
                    className={cn(
                      "flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-navy-700 shadow-soft backdrop-blur transition-colors hover:bg-white",
                      comparing && "text-royal-600"
                    )}
                  >
                    <Scale className="h-4 w-4" />
                  </button>
                </TooltipTrigger>
                <TooltipContent side="left">{comparing ? "Added to compare" : "Compare"}</TooltipContent>
              </Tooltip>
              <Tooltip>
                <TooltipTrigger asChild>
                  <button
                    onClick={handleShare}
                    aria-label="Share property"
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-navy-700 shadow-soft backdrop-blur transition-colors hover:bg-white"
                  >
                    <Share2 className="h-4 w-4" />
                  </button>
                </TooltipTrigger>
                <TooltipContent side="left">Share</TooltipContent>
              </Tooltip>
            </div>
          </div>
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy-950/80 to-transparent p-3 pt-8">
            <p className="font-display text-lg font-bold text-white">
              {formatNaira(property.price, { compact: property.price > 50_000_000 })}
              {property.rentPeriod && <span className="text-xs font-normal text-white/70"> / {property.rentPeriod}</span>}
            </p>
          </div>
        </div>

        <div className="flex flex-1 flex-col p-5">
          <div className="mb-1.5 flex items-center gap-2 text-xs font-medium uppercase tracking-wide text-gold-600">
            <span>{property.type}</span>
            <span className="h-1 w-1 rounded-full bg-gold-400" />
            <span>{property.purpose}</span>
            {property.verified && (
              <span className="ml-auto flex items-center gap-1 text-navy-500">
                <ShieldCheck className="h-3.5 w-3.5" /> Verified
              </span>
            )}
          </div>
          <h3 className="font-display text-base font-semibold leading-snug text-navy-900 line-clamp-2">
            {property.title}
          </h3>
          <p className="mt-1 text-sm text-muted-foreground">
            {property.neighborhood}, {property.city}
          </p>

          <div className="mt-4 flex items-center gap-4 border-t border-navy-100 pt-4 text-sm text-navy-700">
            {property.bedrooms > 0 && (
              <span className="flex items-center gap-1.5">
                <Bed className="h-4 w-4 text-navy-400" /> {property.bedrooms}
              </span>
            )}
            {property.bathrooms > 0 && (
              <span className="flex items-center gap-1.5">
                <Bath className="h-4 w-4 text-navy-400" /> {property.bathrooms}
              </span>
            )}
            {property.parkingSpaces > 0 && (
              <span className="flex items-center gap-1.5">
                <Car className="h-4 w-4 text-navy-400" /> {property.parkingSpaces}
              </span>
            )}
            <span className="ml-auto flex items-center gap-1.5">
              <Maximize className="h-4 w-4 text-navy-400" />
              {formatNumber(property.landSizeSqm ?? property.sizeSqm)} sqm
            </span>
          </div>

          {agent && (
            <div className="mt-4 flex items-center gap-2.5 border-t border-navy-100 pt-4">
              <Avatar className="h-8 w-8">
                <AvatarImage src={agent.photo} alt={agent.name} />
                <AvatarFallback>{agent.name[0]}</AvatarFallback>
              </Avatar>
              <div className="min-w-0">
                <p className="truncate text-xs font-semibold text-navy-800">{agent.name}</p>
                <p className="truncate text-[0.68rem] text-muted-foreground">{agent.title}</p>
              </div>
            </div>
          )}
        </div>
      </Link>
    </motion.div>
  );
}
