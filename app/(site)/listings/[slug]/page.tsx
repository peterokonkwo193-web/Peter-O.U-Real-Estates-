import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import {
  Bath,
  Bed,
  Building2,
  Calendar,
  Car,
  CheckCircle2,
  ChevronRight,
  GraduationCap,
  Hospital,
  Landmark,
  Maximize,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  TrainFront,
} from "lucide-react";
import { properties, getPropertyBySlug, relatedProperties } from "@/lib/data/properties";
import { getAgentById } from "@/lib/data/agents";
import { formatDate, formatNaira, formatNumber } from "@/lib/utils";
import { GallerySlider } from "@/components/property/gallery-slider";
import { PropertyActions } from "@/components/property/property-actions";
import { Badge } from "@/components/ui/badge";
import { MortgageCalculator } from "@/components/property/mortgage-calculator";
import { InvestmentScoreCard } from "@/components/property/investment-score";
import { FloorPlanDiagram } from "@/components/property/floor-plan-diagram";
import { VideoTourSection } from "@/components/property/video-tour";
import { PropertyMapEmbed } from "@/components/property/property-map-embed";
import { AgentCard } from "@/components/property/agent-card";
import { InquiryForm } from "@/components/shared/inquiry-form";
import { InspectionWidget } from "@/components/property/inspection-widget";
import { RelatedProperties } from "@/components/property/related-properties";
import { NearbyPlace } from "@/lib/types";

const NEARBY_ICONS: Record<NearbyPlace["category"], typeof GraduationCap> = {
  School: GraduationCap,
  Hospital: Hospital,
  Shopping: ShoppingBag,
  Transport: TrainFront,
  Recreation: Landmark,
};

export function generateStaticParams() {
  return properties.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const property = getPropertyBySlug(params.slug);
  if (!property) return {};
  return {
    title: property.title,
    description: property.description.slice(0, 155),
    openGraph: {
      title: property.title,
      description: property.description.slice(0, 155),
      images: property.images.slice(0, 1).map((img) => ({ url: img.url })),
    },
  };
}

export default function PropertyDetailsPage({ params }: { params: { slug: string } }) {
  const property = getPropertyBySlug(params.slug);
  if (!property) notFound();

  const agent = getAgentById(property.agentId);
  const related = relatedProperties(property, 4);

  return (
    <>
      <div className="border-b border-navy-100 bg-navy-50/40 py-4">
        <div className="container-fluid flex items-center gap-1.5 text-xs text-muted-foreground">
          <Link href="/" className="hover:text-navy-900">Home</Link>
          <ChevronRight className="h-3 w-3" />
          <Link href="/listings" className="hover:text-navy-900">Listings</Link>
          <ChevronRight className="h-3 w-3" />
          <span className="text-navy-800">{property.title}</span>
        </div>
      </div>

      <div className="container-fluid py-8">
        <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
          <div>
            <div className="mb-2 flex flex-wrap items-center gap-2">
              <Badge variant="success">{property.status}</Badge>
              {property.featured && <Badge variant="gold">Featured</Badge>}
              {property.verified && (
                <Badge variant="soft" className="flex items-center gap-1">
                  <ShieldCheck className="h-3 w-3" /> Verified Listing
                </Badge>
              )}
              <Badge variant="outline">{property.type}</Badge>
            </div>
            <h1 className="font-display text-2xl font-bold text-navy-950 sm:text-3xl">{property.title}</h1>
            <p className="mt-1.5 text-sm text-muted-foreground">{property.address}</p>
          </div>
          <div className="shrink-0 text-left sm:text-right">
            <p className="font-display text-2xl font-bold text-navy-950 sm:text-3xl">
              {formatNaira(property.price)}
              {property.rentPeriod && <span className="text-sm font-normal text-muted-foreground"> / {property.rentPeriod}</span>}
            </p>
          </div>
        </div>

        <PropertyActions property={property} />

        <div className="mt-8">
          <GallerySlider images={property.images} title={property.title} />
        </div>

        <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_360px]">
          <div className="space-y-10">
            <section className="grid grid-cols-2 gap-4 rounded-2xl border border-navy-100 bg-white p-6 shadow-soft sm:grid-cols-4">
              {property.bedrooms > 0 && (
                <div className="flex flex-col items-center gap-1.5 text-center">
                  <Bed className="h-5 w-5 text-gold-600" />
                  <span className="font-display text-lg font-bold text-navy-950">{property.bedrooms}</span>
                  <span className="text-xs text-muted-foreground">Bedrooms</span>
                </div>
              )}
              {property.bathrooms > 0 && (
                <div className="flex flex-col items-center gap-1.5 text-center">
                  <Bath className="h-5 w-5 text-gold-600" />
                  <span className="font-display text-lg font-bold text-navy-950">{property.bathrooms}</span>
                  <span className="text-xs text-muted-foreground">Bathrooms</span>
                </div>
              )}
              {property.parkingSpaces > 0 && (
                <div className="flex flex-col items-center gap-1.5 text-center">
                  <Car className="h-5 w-5 text-gold-600" />
                  <span className="font-display text-lg font-bold text-navy-950">{property.parkingSpaces}</span>
                  <span className="text-xs text-muted-foreground">Parking</span>
                </div>
              )}
              <div className="flex flex-col items-center gap-1.5 text-center">
                <Maximize className="h-5 w-5 text-gold-600" />
                <span className="font-display text-lg font-bold text-navy-950">
                  {formatNumber(property.landSizeSqm ?? property.sizeSqm)}
                </span>
                <span className="text-xs text-muted-foreground">Sqm</span>
              </div>
            </section>

            <section>
              <h2 className="font-display text-xl font-bold text-navy-950">Description</h2>
              <p className="mt-3 leading-relaxed text-muted-foreground">{property.description}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {property.highlights.map((h) => (
                  <span key={h} className="flex items-center gap-1.5 rounded-full bg-gold-50 px-3 py-1.5 text-xs font-medium text-gold-700">
                    <Sparkles className="h-3 w-3" /> {h}
                  </span>
                ))}
              </div>
              <div className="mt-4 flex flex-wrap gap-4 text-xs text-muted-foreground">
                {property.yearBuilt && (
                  <span className="flex items-center gap-1.5"><Calendar className="h-3.5 w-3.5" /> Built {property.yearBuilt}</span>
                )}
                <span className="flex items-center gap-1.5"><Building2 className="h-3.5 w-3.5" /> {property.category}</span>
                <span className="flex items-center gap-1.5"><Calendar className="h-3.5 w-3.5" /> Available {formatDate(property.availableFrom)}</span>
              </div>
            </section>

            <section>
              <h2 className="font-display text-xl font-bold text-navy-950">Features &amp; Amenities</h2>
              <div className="mt-4 grid grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-3">
                {property.amenities.map((a) => (
                  <span key={a} className="flex items-center gap-2 text-sm text-navy-700">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500" /> {a}
                  </span>
                ))}
              </div>
            </section>

            <section>
              <h2 className="font-display text-xl font-bold text-navy-950">Nearby</h2>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {property.nearbyPlaces.map((place) => {
                  const Icon = NEARBY_ICONS[place.category];
                  return (
                    <div key={place.name} className="flex items-center gap-3 rounded-xl border border-navy-100 p-3">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-navy-50 text-navy-600">
                        <Icon className="h-4 w-4" />
                      </div>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium text-navy-800">{place.name}</p>
                        <p className="text-xs text-muted-foreground">{place.category} · {place.distanceKm} km away</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            <section>
              <h2 className="font-display text-xl font-bold text-navy-950">Location</h2>
              <div className="mt-4">
                <PropertyMapEmbed coordinates={property.coordinates} address={property.address} />
              </div>
            </section>

            <section>
              <h2 className="font-display text-xl font-bold text-navy-950">Floor Plan</h2>
              <div className="mt-4">
                <FloorPlanDiagram bedrooms={property.bedrooms} bathrooms={property.bathrooms} sizeSqm={property.sizeSqm} />
              </div>
            </section>

            <section>
              <h2 className="font-display text-xl font-bold text-navy-950">Tours</h2>
              <div className="mt-4">
                <VideoTourSection videoTourUrl={property.videoTourUrl} virtualTourUrl={property.virtualTourUrl} />
              </div>
            </section>

            <section id="inspection">
              <h2 className="font-display text-xl font-bold text-navy-950">Schedule an Inspection</h2>
              <p className="mt-2 text-sm text-muted-foreground">
                Pick a date and time that works for you — our team will confirm within 24 hours.
              </p>
              <div className="mt-4 rounded-2xl border border-navy-100 bg-white p-6 shadow-soft">
                <InspectionWidget propertyId={property.id} propertyTitle={property.title} />
              </div>
            </section>

            <section id="contact">
              <h2 className="font-display text-xl font-bold text-navy-950">Contact About This Property</h2>
              <div className="mt-4 rounded-2xl border border-navy-100 bg-white p-6 shadow-soft">
                <InquiryForm
                  propertyId={property.id}
                  type="Property Inquiry"
                  defaultMessage={`Hi, I'm interested in "${property.title}" in ${property.neighborhood}. Please share more details.`}
                  submitLabel="Send Inquiry"
                />
              </div>
            </section>
          </div>

          <aside className="space-y-6">
            {agent && <AgentCard agent={agent} />}
            <InvestmentScoreCard score={property.investmentScore} roi={property.estimatedRoiPercent} />
            <MortgageCalculator price={property.price} />
          </aside>
        </div>
      </div>

      <RelatedProperties properties={related} />
    </>
  );
}
