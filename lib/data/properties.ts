import {
  Property,
  PropertyType,
  PropertyPurpose,
  PropertyCategory,
  PropertyStatus,
  NearbyPlace,
} from "@/lib/types";
import { neighborhoods, getNeighborhood } from "@/lib/data/neighborhoods";
import { slugify } from "@/lib/utils";
import {
  EXTERIOR_IMAGES,
  INTERIOR_IMAGES,
  OFFICE_IMAGES,
  LAND_IMAGES,
  VILLA_IMAGES,
  HOSTEL_IMAGES,
} from "@/lib/data/images";

interface Blueprint {
  n: string;
  t: string;
  ty: PropertyType;
  p: PropertyPurpose;
  price: number;
  bd?: number;
  ba?: number;
  pk?: number;
  sz?: number;
  land?: number;
  yr?: number;
  featured?: boolean;
  status?: PropertyStatus;
  agent: string;
  rentPeriod?: "per annum" | "per month";
}

const blueprints: Blueprint[] = [
  // Ikoyi
  { n: "ikoyi", t: "Waterfront 4-Bedroom Penthouse, Bourdillon Road", ty: "Penthouse", p: "For Sale", price: 480_000_000, bd: 4, ba: 5, pk: 4, sz: 620, yr: 2023, featured: true, agent: "agt-02" },
  { n: "ikoyi", t: "Classic 5-Bedroom Detached Villa, Old Ikoyi", ty: "Luxury Villa", p: "For Sale", price: 620_000_000, bd: 5, ba: 6, pk: 6, sz: 780, land: 950, yr: 2021, featured: true, agent: "agt-06" },
  { n: "ikoyi", t: "Serviced 3-Bedroom Apartment, Parkview Estate", ty: "Apartment", p: "For Rent", price: 18_000_000, bd: 3, ba: 4, pk: 2, sz: 240, yr: 2019, agent: "agt-02" },
  // Victoria Island
  { n: "victoria-island", t: "Luxury 2-Bedroom Serviced Apartment, Adeola Odeku", ty: "Apartment", p: "For Rent", price: 14_500_000, bd: 2, ba: 3, pk: 2, sz: 165, yr: 2020, agent: "agt-02" },
  { n: "victoria-island", t: "Grade-A Office Floor, Ademola Adetokunbo", ty: "Office Space", p: "For Rent", price: 45_000_000, bd: 0, ba: 2, pk: 10, sz: 850, yr: 2018, featured: true, agent: "agt-02" },
  { n: "victoria-island", t: "4-Bedroom Penthouse with Ocean View, Kingsway Road", ty: "Penthouse", p: "For Sale", price: 395_000_000, bd: 4, ba: 5, pk: 4, sz: 540, yr: 2022, status: "Under Offer", agent: "agt-06" },
  // Lekki Phase 1
  { n: "lekki-phase-1", t: "Modern 4-Bedroom Terrace Duplex, Chevron Drive Extension", ty: "Terrace House", p: "For Sale", price: 145_000_000, bd: 4, ba: 5, pk: 3, sz: 310, land: 350, yr: 2022, featured: true, agent: "agt-03" },
  { n: "lekki-phase-1", t: "3-Bedroom Apartment with Pool, Admiralty Way", ty: "Apartment", p: "For Rent", price: 9_500_000, bd: 3, ba: 3, pk: 2, sz: 180, yr: 2021, agent: "agt-03" },
  { n: "lekki-phase-1", t: "5-Bedroom Fully Detached Duplex, Fola Osibo", ty: "Duplex", p: "For Sale", price: 210_000_000, bd: 5, ba: 6, pk: 4, sz: 420, land: 500, yr: 2020, status: "Sold", agent: "agt-03" },
  // Banana Island
  { n: "banana-island", t: "Waterfront 6-Bedroom Mansion with Private Jetty", ty: "Luxury Villa", p: "For Sale", price: 1_450_000_000, bd: 6, ba: 8, pk: 8, sz: 980, land: 1200, yr: 2023, featured: true, agent: "agt-06" },
  { n: "banana-island", t: "Contemporary 5-Bedroom Smart Villa, Ocean Parade", ty: "Luxury Villa", p: "For Sale", price: 980_000_000, bd: 5, ba: 7, pk: 6, sz: 820, land: 1000, yr: 2022, featured: true, agent: "agt-01" },
  { n: "banana-island", t: "Exclusive 4-Bedroom Penthouse Suite", ty: "Penthouse", p: "For Sale", price: 720_000_000, bd: 4, ba: 5, pk: 4, sz: 560, yr: 2021, agent: "agt-06" },
  // Ajah
  { n: "ajah", t: "3-Bedroom Terrace House, Abraham Adesanya", ty: "Terrace House", p: "For Sale", price: 68_000_000, bd: 3, ba: 4, pk: 2, sz: 190, land: 220, yr: 2021, agent: "agt-03" },
  { n: "ajah", t: "4-Bedroom Semi-Detached Duplex, Thomas Estate", ty: "Semi-Detached House", p: "For Sale", price: 82_000_000, bd: 4, ba: 5, pk: 3, sz: 260, land: 300, yr: 2020, status: "Under Offer", agent: "agt-03" },
  { n: "ajah", t: "Prime Residential Land, Sangotedo", ty: "Land", p: "For Sale", price: 35_000_000, land: 650, agent: "agt-03" },
  // Chevron
  { n: "chevron", t: "4-Bedroom Duplex with BQ, Chevron Drive", ty: "Duplex", p: "For Rent", price: 12_000_000, bd: 4, ba: 5, pk: 3, sz: 320, yr: 2019, agent: "agt-03" },
  { n: "chevron", t: "3-Bedroom Semi-Detached House, Northern Foreshore", ty: "Semi-Detached House", p: "For Sale", price: 128_000_000, bd: 3, ba: 4, pk: 2, sz: 240, land: 280, yr: 2020, agent: "agt-03" },
  // Ibeju Lekki
  { n: "ibeju-lekki", t: "Prime Investment Land, Alaro City Frontage", ty: "Land", p: "For Sale", price: 32_000_000, land: 600, featured: true, agent: "agt-03" },
  { n: "ibeju-lekki", t: "Beachfront Land, Free Trade Zone Axis", ty: "Land", p: "For Sale", price: 24_000_000, land: 500, agent: "agt-03" },
  { n: "ibeju-lekki", t: "5-Bedroom Resort-Style Villa, La Campagne Road", ty: "Luxury Villa", p: "For Sale", price: 310_000_000, bd: 5, ba: 6, pk: 6, sz: 640, land: 900, yr: 2023, featured: true, agent: "agt-01" },
  // Eko Atlantic
  { n: "eko-atlantic", t: "3-Bedroom Waterfront Apartment, Eko Pearl Towers", ty: "Apartment", p: "For Sale", price: 285_000_000, bd: 3, ba: 4, pk: 2, sz: 220, yr: 2022, featured: true, agent: "agt-02" },
  { n: "eko-atlantic", t: "Premium Office Suite, Eko Atlantic Financial District", ty: "Office Space", p: "For Rent", price: 60_000_000, bd: 0, ba: 2, pk: 12, sz: 900, yr: 2023, agent: "agt-02" },
  { n: "eko-atlantic", t: "4-Bedroom Penthouse, Kingsway Towers", ty: "Penthouse", p: "For Sale", price: 540_000_000, bd: 4, ba: 5, pk: 4, sz: 480, yr: 2023, status: "Coming Soon", agent: "agt-01" },
  // Yaba
  { n: "yaba", t: "2-Bedroom Apartment near Tech Hub, Herbert Macaulay Way", ty: "Apartment", p: "For Rent", price: 3_200_000, bd: 2, ba: 2, pk: 1, sz: 95, yr: 2018, agent: "agt-05" },
  { n: "yaba", t: "Commercial Building, Sabo Yaba", ty: "Commercial Building", p: "For Sale", price: 165_000_000, bd: 0, ba: 4, pk: 6, sz: 480, land: 400, yr: 2015, agent: "agt-05" },
  // Ikeja GRA
  { n: "ikeja-gra", t: "5-Bedroom Detached House, Oduduwa Crescent", ty: "Detached House", p: "For Sale", price: 240_000_000, bd: 5, ba: 6, pk: 4, sz: 460, land: 600, yr: 2017, agent: "agt-05" },
  { n: "ikeja-gra", t: "Office Space, Isaac John Street", ty: "Office Space", p: "For Rent", price: 22_000_000, bd: 0, ba: 2, pk: 8, sz: 380, yr: 2016, agent: "agt-05" },
  // Maryland
  { n: "maryland", t: "2-Bedroom Apartment, Ikorodu Road", ty: "Apartment", p: "For Rent", price: 4_000_000, bd: 2, ba: 2, pk: 1, sz: 105, yr: 2017, agent: "agt-05" },
  { n: "maryland", t: "Commercial Shop Complex, Maryland Mall Axis", ty: "Commercial Building", p: "For Rent", price: 18_000_000, bd: 0, ba: 3, pk: 5, sz: 320, yr: 2014, status: "Rented", agent: "agt-05" },
  // Magodo
  { n: "magodo", t: "4-Bedroom Duplex, Magodo GRA Phase 2", ty: "Duplex", p: "For Sale", price: 135_000_000, bd: 4, ba: 5, pk: 3, sz: 340, land: 400, yr: 2019, agent: "agt-05" },
  { n: "magodo", t: "5-Bedroom Detached House, Shangisha", ty: "Detached House", p: "For Sale", price: 158_000_000, bd: 5, ba: 6, pk: 4, sz: 400, land: 480, yr: 2018, agent: "agt-05" },
  // Surulere
  { n: "surulere", t: "3-Bedroom Bungalow, Adeniran Ogunsanya", ty: "Bungalow", p: "For Sale", price: 62_000_000, bd: 3, ba: 3, pk: 2, sz: 180, land: 250, yr: 2010, agent: "agt-05" },
  { n: "surulere", t: "2-Bedroom Apartment, Bode Thomas Street", ty: "Apartment", p: "For Rent", price: 2_800_000, bd: 2, ba: 2, pk: 1, sz: 90, yr: 2015, agent: "agt-05" },
  // New Owerri
  { n: "new-owerri", t: "5-Bedroom Duplex, New Owerri Golf Estate", ty: "Duplex", p: "For Sale", price: 95_000_000, bd: 5, ba: 6, pk: 4, sz: 420, land: 550, yr: 2021, featured: true, agent: "agt-04" },
  { n: "new-owerri", t: "4-Bedroom Detached House, Government Lodge Area", ty: "Detached House", p: "For Sale", price: 78_000_000, bd: 4, ba: 5, pk: 3, sz: 340, land: 450, yr: 2019, agent: "agt-04" },
  { n: "new-owerri", t: "Residential Plot, New Owerri Extension", ty: "Land", p: "For Sale", price: 18_000_000, land: 500, agent: "agt-04" },
  // Ikenegbu
  { n: "ikenegbu", t: "Commercial Building, Ikenegbu Layout", ty: "Commercial Building", p: "For Sale", price: 72_000_000, bd: 0, ba: 4, pk: 6, sz: 380, land: 350, yr: 2012, agent: "agt-04" },
  { n: "ikenegbu", t: "2-Bedroom Flat, Ikenegbu Extension", ty: "Apartment", p: "For Rent", price: 1_800_000, bd: 2, ba: 2, pk: 1, sz: 85, yr: 2016, agent: "agt-04" },
  // Aladinma
  { n: "aladinma", t: "5-Bedroom Duplex, Aladinma Extension", ty: "Duplex", p: "For Sale", price: 88_000_000, bd: 5, ba: 6, pk: 4, sz: 400, land: 500, yr: 2020, featured: true, agent: "agt-04" },
  { n: "aladinma", t: "3-Bedroom Bungalow, Housing Estate Aladinma", ty: "Bungalow", p: "For Sale", price: 48_000_000, bd: 3, ba: 3, pk: 2, sz: 190, land: 300, yr: 2014, agent: "agt-04" },
  // Works Layout
  { n: "works-layout", t: "3-Bedroom Bungalow for Rent, Wetheral Road", ty: "Bungalow", p: "For Rent", price: 2_200_000, bd: 3, ba: 3, pk: 2, sz: 170, yr: 2011, agent: "agt-04" },
  { n: "works-layout", t: "4-Bedroom Semi-Detached House, Works Layout", ty: "Semi-Detached House", p: "For Sale", price: 58_000_000, bd: 4, ba: 4, pk: 2, sz: 260, land: 320, yr: 2015, agent: "agt-04" },
  // World Bank Housing Estate
  { n: "world-bank-housing-estate", t: "5-Bedroom Duplex, World Bank Estate", ty: "Duplex", p: "For Sale", price: 92_000_000, bd: 5, ba: 6, pk: 4, sz: 390, land: 480, yr: 2018, agent: "agt-04" },
  { n: "world-bank-housing-estate", t: "4-Bedroom Detached House for Rent, World Bank Estate", ty: "Detached House", p: "For Rent", price: 4_500_000, bd: 4, ba: 4, pk: 3, sz: 300, yr: 2013, agent: "agt-04" },
  // Federal Housing Estate
  { n: "federal-housing-estate", t: "3-Bedroom Bungalow, Federal Housing Estate", ty: "Bungalow", p: "For Sale", price: 44_000_000, bd: 3, ba: 3, pk: 2, sz: 160, land: 280, yr: 2009, agent: "agt-04" },
  { n: "federal-housing-estate", t: "2-Bedroom Flat for Rent, Umuguma Road", ty: "Apartment", p: "For Rent", price: 1_400_000, bd: 2, ba: 2, pk: 1, sz: 80, yr: 2012, agent: "agt-04" },
  // IMSU Area
  { n: "imsu-area", t: "Purpose-Built Student Hostel, 40 Rooms, IMSU Gate", ty: "Student Hostel", p: "For Sale", price: 65_000_000, bd: 40, ba: 40, pk: 4, sz: 900, land: 700, yr: 2019, featured: true, agent: "agt-07" },
  { n: "imsu-area", t: "Self-Contained Room, IMSU Area", ty: "Student Hostel", p: "For Rent", price: 350_000, bd: 1, ba: 1, pk: 0, sz: 18, yr: 2017, status: "Rented", agent: "agt-07" },
  { n: "imsu-area", t: "2-Bedroom Flat near IMSU", ty: "Apartment", p: "For Rent", price: 1_200_000, bd: 2, ba: 2, pk: 1, sz: 75, yr: 2015, agent: "agt-07" },
  // FUTO Axis
  { n: "futo-axis", t: "Purpose-Built Hostel, 30 Rooms, Obinze Junction", ty: "Student Hostel", p: "For Rent", price: 320_000, bd: 30, ba: 30, pk: 3, sz: 650, land: 500, yr: 2020, agent: "agt-07" },
  { n: "futo-axis", t: "Investment Land, FUTO Frontage", ty: "Land", p: "For Sale", price: 14_000_000, land: 450, agent: "agt-07" },
  // Control Post
  { n: "control-post", t: "Commercial Building, Port Harcourt Road", ty: "Commercial Building", p: "For Sale", price: 95_000_000, bd: 0, ba: 5, pk: 8, sz: 520, land: 450, yr: 2016, agent: "agt-04" },
  { n: "control-post", t: "Mixed-Use Land, Control Post Junction", ty: "Land", p: "For Sale", price: 26_000_000, land: 550, agent: "agt-04" },
  // Orji
  { n: "orji", t: "5-Bedroom Detached House, Egbu Road", ty: "Detached House", p: "For Sale", price: 52_000_000, bd: 5, ba: 5, pk: 4, sz: 380, land: 600, yr: 2020, agent: "agt-04" },
  { n: "orji", t: "Large Residential Plot, Orji", ty: "Land", p: "For Sale", price: 12_000_000, land: 700, agent: "agt-04" },
];

function categoryForType(type: PropertyType): PropertyCategory {
  if (type === "Land") return "Land";
  if (type === "Commercial Building" || type === "Office Space") return "Commercial";
  return "Residential";
}

function imagesForType(type: PropertyType): string[] {
  switch (type) {
    case "Land":
      return LAND_IMAGES;
    case "Office Space":
    case "Commercial Building":
      return OFFICE_IMAGES;
    case "Luxury Villa":
    case "Penthouse":
      return VILLA_IMAGES;
    case "Student Hostel":
      return HOSTEL_IMAGES;
    default:
      return EXTERIOR_IMAGES;
  }
}

const HIGHLIGHT_POOL = [
  "Prime, easily accessible location",
  "Verified title documents",
  "24/7 estate security",
  "Move-in ready condition",
  "Strong rental yield potential",
  "Walking distance to major landmarks",
  "Recently renovated finishes",
  "Excellent long-term resale value",
  "Serene, low-density environment",
  "Close to major expressway access",
];

const RESIDENTIAL_AMENITIES = [
  "24/7 Electricity (Solar Backup)",
  "Borehole Water Supply",
  "Fitted Kitchen",
  "CCTV Surveillance",
  "Gated Estate with 24hr Security",
  "Swimming Pool",
  "Gymnasium",
  "Children's Playground",
  "Ample Parking Space",
  "Air Conditioning Throughout",
  "Fitted Wardrobes",
  "Elevator / Lift",
  "Rooftop Terrace",
  "Smart Home System",
  "Landscaped Garden",
  "Boys' Quarters",
  "Standby Generator",
];

const COMMERCIAL_AMENITIES = [
  "24/7 Power Supply",
  "Fire Safety System",
  "High-Speed Internet Ready",
  "Ample Parking",
  "Elevator Access",
  "Reception / Lobby Area",
  "Central Air Conditioning",
  "CCTV Surveillance",
  "Backup Generator",
  "Loading Bay",
];

const LAND_AMENITIES = [
  "Fenced and Gated",
  "Dry Land, No Flooding",
  "Governor's Consent Available",
  "Survey Plan Available",
  "Corner Piece",
  "Close to Tarred Road",
  "Estate Development Ready",
];

const HOSTEL_AMENITIES = [
  "Individual Room Units",
  "Reading Tables & Study Lounge",
  "24/7 Security",
  "Constant Water Supply",
  "Generator Backup",
  "Close to Campus Gate",
  "Shared Kitchenette",
  "CCTV Surveillance",
];

function amenitiesFor(type: PropertyType, index: number): string[] {
  const pool =
    type === "Land"
      ? LAND_AMENITIES
      : type === "Student Hostel"
        ? HOSTEL_AMENITIES
        : categoryForType(type) === "Commercial"
          ? COMMERCIAL_AMENITIES
          : RESIDENTIAL_AMENITIES;
  const count = Math.min(pool.length, 6 + (index % 3));
  return Array.from({ length: count }, (_, i) => pool[(i + index) % pool.length]);
}

function highlightsFor(index: number): string[] {
  return Array.from({ length: 3 }, (_, i) => HIGHLIGHT_POOL[(i * 2 + index) % HIGHLIGHT_POOL.length]);
}

const NEARBY_CATEGORY_CYCLE: NearbyPlace["category"][] = [
  "School",
  "Hospital",
  "Shopping",
  "Transport",
  "Recreation",
];

function nearbyPlacesFor(neighborhoodSlug: string, index: number): NearbyPlace[] {
  const neighborhood = getNeighborhood(neighborhoodSlug)!;
  return neighborhood.nearbyAttractions.map((name, i) => ({
    name,
    category: NEARBY_CATEGORY_CYCLE[(i + index) % NEARBY_CATEGORY_CYCLE.length],
    distanceKm: Number((0.4 + ((i + index) % 6) * 0.7).toFixed(1)),
  }));
}

function investmentMetricsFor(neighborhoodSlug: string, index: number) {
  const neighborhood = getNeighborhood(neighborhoodSlug)!;
  const base: Record<string, [number, number]> = {
    "Very High": [83, 96],
    High: [70, 84],
    Moderate: [56, 71],
    Low: [42, 57],
  };
  const [scoreMin, scoreMax] = base[neighborhood.investmentPotential];
  const investmentScore = scoreMin + (index * 7) % (scoreMax - scoreMin);

  const roiBase: Record<string, [number, number]> = {
    "Very High": [10, 16],
    High: [8, 12],
    Moderate: [6, 9],
    Low: [4, 6.5],
  };
  const [roiMin, roiMax] = roiBase[neighborhood.investmentPotential];
  const estimatedRoiPercent = Number((roiMin + ((index * 3) % ((roiMax - roiMin) * 10)) / 10).toFixed(1));

  return { investmentScore, estimatedRoiPercent };
}

function descriptionFor(bp: Blueprint, neighborhoodName: string, city: string): string {
  const purposeText = bp.p === "For Sale" ? "available for outright purchase" : "available for immediate lease";
  const sizeText = bp.ty === "Land" ? `${bp.land ?? bp.sz} sqm of land` : `${bp.sz} sqm of built space`;
  const bedText =
    bp.bd && bp.bd > 0 && bp.ty !== "Land"
      ? ` featuring ${bp.bd} bedroom${bp.bd > 1 ? "s" : ""} and ${bp.ba} bathroom${(bp.ba ?? 0) > 1 ? "s" : ""}`
      : "";
  return [
    `Situated in ${neighborhoodName}, ${city}, this ${bp.ty.toLowerCase()} is ${purposeText}${bedText}, spanning ${sizeText}.`,
    `The property has been vetted by our field team and comes with verified documentation, giving buyers and tenants confidence from the first inspection.`,
    `${neighborhoodName} continues to attract strong demand thanks to its infrastructure, security, and proximity to key commercial and lifestyle destinations — making this an easy property to live in, lease out, or hold for appreciation.`,
  ].join(" ");
}

function streetAddressFor(title: string, neighborhoodName: string, city: string) {
  const segments = title.split(", ");
  const street = segments.length > 1 ? segments[segments.length - 1] : neighborhoodName;
  return street.toLowerCase().includes(neighborhoodName.toLowerCase())
    ? `${street}, ${city} State`
    : `${street}, ${neighborhoodName}, ${city} State`;
}

function jitter(value: number, index: number, spread: number) {
  return value + (((index * 13) % 21) - 10) * (spread / 10);
}

export const properties: Property[] = blueprints.map((bp, index) => {
  const neighborhood = getNeighborhood(bp.n)!;
  const category = categoryForType(bp.ty);
  const imgPool = imagesForType(bp.ty);
  const galleryCount = 5 + (index % 3);
  const images = Array.from({ length: galleryCount }, (_, i) => ({
    url: imgPool[(i + index) % imgPool.length],
    alt: `${bp.t} - photo ${i + 1}`,
  }));
  const { investmentScore, estimatedRoiPercent } = investmentMetricsFor(bp.n, index);
  const createdAt = new Date(2025, 8 + (index % 10), 3 + (index % 24)).toISOString();
  const availableFrom =
    bp.status === "Sold" || bp.status === "Rented"
      ? createdAt
      : new Date(2026, 6 + (index % 5), 1 + (index % 27)).toISOString();

  const id = `prop-${String(index + 1).padStart(3, "0")}`;
  const slug = `${slugify(bp.t)}-${id}`;

  return {
    id,
    slug,
    title: bp.t,
    type: bp.ty,
    category,
    purpose: bp.p,
    status: bp.status ?? "Available",
    featured: bp.featured ?? false,
    verified: index % 7 !== 0,
    price: bp.price,
    rentPeriod: bp.p === "For Rent" ? "per annum" : undefined,
    city: neighborhood.city,
    neighborhood: neighborhood.name,
    address: streetAddressFor(bp.t, neighborhood.name, neighborhood.city),
    coordinates: {
      lat: jitter(neighborhood.center.lat, index, 0.02),
      lng: jitter(neighborhood.center.lng, index, 0.02),
    },
    bedrooms: bp.bd ?? 0,
    bathrooms: bp.ba ?? 0,
    parkingSpaces: bp.pk ?? 0,
    sizeSqm: bp.sz ?? 0,
    landSizeSqm: bp.land,
    yearBuilt: bp.yr,
    description: descriptionFor(bp, neighborhood.name, neighborhood.city),
    highlights: highlightsFor(index),
    amenities: amenitiesFor(bp.ty, index),
    images,
    floorPlans: [],
    nearbyPlaces: nearbyPlacesFor(bp.n, index),
    investmentScore,
    estimatedRoiPercent,
    agentId: bp.agent,
    availableFrom,
    createdAt,
    views: 120 + ((index * 47) % 2400),
  };
});

export function getPropertyBySlug(slug: string) {
  return properties.find((p) => p.slug === slug);
}

export function getPropertyById(id: string) {
  return properties.find((p) => p.id === id);
}

export function relatedProperties(property: Property, limit = 4) {
  return properties
    .filter(
      (p) =>
        p.id !== property.id &&
        (p.neighborhood === property.neighborhood || p.type === property.type)
    )
    .slice(0, limit);
}

export function featuredProperties(limit = 8) {
  return properties.filter((p) => p.featured).slice(0, limit);
}

export function latestProperties(limit = 8) {
  return [...properties]
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, limit);
}
