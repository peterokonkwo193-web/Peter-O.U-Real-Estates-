export type PropertyType =
  | "Apartment"
  | "Duplex"
  | "Detached House"
  | "Semi-Detached House"
  | "Terrace House"
  | "Commercial Building"
  | "Land"
  | "Office Space"
  | "Student Hostel"
  | "Luxury Villa"
  | "Penthouse"
  | "Bungalow";

export type PropertyPurpose = "For Sale" | "For Rent" | "Short Let";
export type PropertyCategory = "Residential" | "Commercial" | "Land";

export type PropertyStatus =
  | "Available"
  | "Sold"
  | "Rented"
  | "Under Offer"
  | "Coming Soon";

export type City = "Lagos" | "Owerri";

export interface GeoPoint {
  lat: number;
  lng: number;
}

export interface PropertyImage {
  url: string;
  alt: string;
}

export interface FloorPlan {
  label: string;
  imageUrl: string;
}

export interface NearbyPlace {
  name: string;
  category: "School" | "Hospital" | "Shopping" | "Transport" | "Recreation";
  distanceKm: number;
}

export interface Agent {
  id: string;
  slug: string;
  name: string;
  title: string;
  photo: string;
  phone: string;
  whatsapp: string;
  email: string;
  bio: string;
  yearsExperience: number;
  listingsClosed: number;
  specialties: string[];
  languages: string[];
  regions: City[];
  rating: number;
  reviewsCount: number;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  photo: string;
  quote: string;
  rating: number;
  location: City;
}

export interface Neighborhood {
  slug: string;
  name: string;
  city: City;
  heroImage: string;
  gallery: string[];
  description: string;
  lifestyle: string;
  nearbyAttractions: string[];
  averagePrice: number;
  rentalDemand: "Low" | "Moderate" | "High" | "Very High";
  investmentPotential: "Low" | "Moderate" | "High" | "Very High";
  center: GeoPoint;
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  content: string[];
  coverImage: string;
  author: string;
  authorPhoto: string;
  category: string;
  publishedAt: string;
  readTimeMinutes: number;
}

export interface FaqItem {
  question: string;
  answer: string;
  category: string;
}

export interface Property {
  id: string;
  slug: string;
  title: string;
  type: PropertyType;
  category: PropertyCategory;
  purpose: PropertyPurpose;
  status: PropertyStatus;
  featured: boolean;
  verified: boolean;
  price: number;
  rentPeriod?: "per annum" | "per month";
  city: City;
  neighborhood: string;
  address: string;
  coordinates: GeoPoint;
  bedrooms: number;
  bathrooms: number;
  parkingSpaces: number;
  sizeSqm: number;
  landSizeSqm?: number;
  yearBuilt?: number;
  description: string;
  highlights: string[];
  amenities: string[];
  images: PropertyImage[];
  floorPlans: FloorPlan[];
  videoTourUrl?: string;
  virtualTourUrl?: string;
  nearbyPlaces: NearbyPlace[];
  investmentScore: number;
  estimatedRoiPercent: number;
  agentId: string;
  availableFrom: string;
  createdAt: string;
  views: number;
}

export interface Inquiry {
  id: string;
  propertyId?: string;
  name: string;
  email: string;
  phone: string;
  message: string;
  type: "General" | "Property Inquiry" | "Inspection Booking" | "Investment";
  createdAt: string;
  status: "New" | "Contacted" | "Closed";
}

export interface PropertyFilters {
  q?: string;
  city?: City;
  neighborhood?: string;
  type?: PropertyType;
  purpose?: PropertyPurpose;
  category?: PropertyCategory;
  minPrice?: number;
  maxPrice?: number;
  minBedrooms?: number;
  minBathrooms?: number;
  minSize?: number;
  maxSize?: number;
  status?: PropertyStatus;
  featured?: boolean;
  sort?:
    | "newest"
    | "price-asc"
    | "price-desc"
    | "size-desc"
    | "popular";
  page?: number;
  pageSize?: number;
}

export interface PaginatedResult<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}
