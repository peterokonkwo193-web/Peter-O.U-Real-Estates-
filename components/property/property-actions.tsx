"use client";

import { Download, Heart, Printer, Scale, Share2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useFavorites } from "@/lib/hooks/use-favorites";
import { useCompare } from "@/lib/hooks/use-compare";
import { useToast } from "@/components/ui/toast";
import { Property } from "@/lib/types";

export function PropertyActions({ property }: { property: Property }) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const { isComparing, toggleCompare, maxReached } = useCompare();
  const { toast } = useToast();
  const saved = isFavorite(property.id);
  const comparing = isComparing(property.id);

  function handleShare() {
    const url = window.location.href;
    if (navigator.share) {
      navigator.share({ title: property.title, url }).catch(() => {});
    } else {
      navigator.clipboard.writeText(url);
      toast("Link copied", "Property link copied to your clipboard.");
    }
  }

  function handleCompare() {
    if (!comparing && maxReached) {
      toast("Compare list full", "Remove a property to add a new one (max 4).");
      return;
    }
    toggleCompare(property.id);
  }

  return (
    <div className="flex flex-wrap items-center gap-2">
      <Button
        variant="outline"
        size="sm"
        onClick={() => toggleFavorite(property.id)}
        className={cn(saved && "border-red-200 bg-red-50 text-red-500")}
      >
        <Heart className={cn("h-3.5 w-3.5", saved && "fill-current")} /> {saved ? "Saved" : "Save"}
      </Button>
      <Button variant="outline" size="sm" onClick={handleCompare} className={cn(comparing && "border-royal-300 bg-royal-50 text-royal-600")}>
        <Scale className="h-3.5 w-3.5" /> Compare
      </Button>
      <Button variant="outline" size="sm" onClick={handleShare}>
        <Share2 className="h-3.5 w-3.5" /> Share
      </Button>
      <Button variant="outline" size="sm" onClick={() => window.print()}>
        <Printer className="h-3.5 w-3.5" /> Print
      </Button>
      <Button variant="outline" size="sm" onClick={() => toast("Brochure ready", "Your PDF brochure download will start shortly.")}>
        <Download className="h-3.5 w-3.5" /> Brochure
      </Button>
    </div>
  );
}
