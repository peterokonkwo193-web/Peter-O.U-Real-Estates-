import { Neighborhood } from "@/lib/types";
import { EXTERIOR_IMAGES, INTERIOR_IMAGES, SKYLINE_IMAGES } from "@/lib/data/images";

function gallery(offset: number) {
  return [
    EXTERIOR_IMAGES[offset % EXTERIOR_IMAGES.length],
    INTERIOR_IMAGES[offset % INTERIOR_IMAGES.length],
    SKYLINE_IMAGES[offset % SKYLINE_IMAGES.length],
    EXTERIOR_IMAGES[(offset + 4) % EXTERIOR_IMAGES.length],
  ];
}

export const neighborhoods: Neighborhood[] = [
  {
    slug: "ikoyi",
    name: "Ikoyi",
    city: "Lagos",
    heroImage: EXTERIOR_IMAGES[0],
    gallery: gallery(0),
    description:
      "Ikoyi is Lagos's most established address for old money and diplomatic residences — leafy streets, colonial-era mansions redeveloped into modern towers, and a skyline of premium high-rises overlooking the lagoon.",
    lifestyle:
      "Private clubs, embassy row, boutique fine-dining, and waterfront parks define daily life here. Residents value discretion, security, and walkable green streets.",
    nearbyAttractions: ["Muri Okunola Park", "Ikoyi Golf Club", "Falomo Shopping Centre", "Lagos Motor Boat Club"],
    averagePrice: 285_000_000,
    rentalDemand: "Very High",
    investmentPotential: "Very High",
    center: { lat: 6.4531, lng: 3.4351 },
  },
  {
    slug: "victoria-island",
    name: "Victoria Island",
    city: "Lagos",
    heroImage: EXTERIOR_IMAGES[1],
    gallery: gallery(1),
    description:
      "Victoria Island is Lagos's commercial and financial nerve center, home to corporate headquarters, five-star hotels, and a fast-growing stock of luxury serviced apartments.",
    lifestyle:
      "A 24-hour business district energy — rooftop lounges, international restaurants, and a short commute to Eko Atlantic and Lagos's best nightlife.",
    nearbyAttractions: ["Civic Centre", "Federal Palace Hotel", "Bar Beach", "The Palms Lifestyle (nearby)"],
    averagePrice: 210_000_000,
    rentalDemand: "Very High",
    investmentPotential: "High",
    center: { lat: 6.4281, lng: 3.4219 },
  },
  {
    slug: "lekki-phase-1",
    name: "Lekki Phase 1",
    city: "Lagos",
    heroImage: EXTERIOR_IMAGES[2],
    gallery: gallery(2),
    description:
      "A gated, meticulously planned residential district favoured by young professionals and expatriates, Lekki Phase 1 combines modern duplexes with a thriving retail and hospitality scene.",
    lifestyle:
      "Wide tarred roads, 24/7 estate security, and easy access to the Lekki-Epe corridor's restaurants, gyms, and co-working spaces.",
    nearbyAttractions: ["Lekki Conservation Centre", "Ikate Market", "Twelve Restaurant", "Freedom Park Lekki"],
    averagePrice: 165_000_000,
    rentalDemand: "High",
    investmentPotential: "High",
    center: { lat: 6.4415, lng: 3.4732 },
  },
  {
    slug: "banana-island",
    name: "Banana Island",
    city: "Lagos",
    heroImage: SKYLINE_IMAGES[0],
    gallery: gallery(3),
    description:
      "Nigeria's most exclusive man-made peninsula, Banana Island is reserved for ultra-luxury waterfront villas and mansions with private jetties and unmatched privacy.",
    lifestyle:
      "Gated, guarded, and serene — residents enjoy marina access, landscaped promenades, and some of the highest per-square-metre prices in West Africa.",
    nearbyAttractions: ["Ocean Parade Towers", "Banana Island Marina", "Bella Marina Club", "Parkview Estate (Ikoyi)"],
    averagePrice: 950_000_000,
    rentalDemand: "High",
    investmentPotential: "Very High",
    center: { lat: 6.4396, lng: 3.4478 },
  },
  {
    slug: "ajah",
    name: "Ajah",
    city: "Lagos",
    heroImage: EXTERIOR_IMAGES[3],
    gallery: gallery(4),
    description:
      "Ajah is one of Lagos's fastest-growing residential corridors, offering more affordable entry points into the Lekki-Epe axis without sacrificing access to major retail hubs.",
    lifestyle:
      "Family-friendly estates, growing markets, and a steady influx of new mid-rise apartment developments aimed at first-time buyers.",
    nearbyAttractions: ["Ajah Market", "Circle Mall", "Sangotedo", "VGC Estate"],
    averagePrice: 62_000_000,
    rentalDemand: "High",
    investmentPotential: "High",
    center: { lat: 6.4698, lng: 3.5852 },
  },
  {
    slug: "chevron",
    name: "Chevron",
    city: "Lagos",
    heroImage: EXTERIOR_IMAGES[4],
    gallery: gallery(5),
    description:
      "Named for the oil major's Lagos operations base nearby, the Chevron axis (Lekki) hosts a cluster of quiet, upper-middle-class estates popular with oil and gas executives.",
    lifestyle:
      "Serviced estates, private schools, and proximity to the Lekki-Epe Expressway make Chevron a favourite for professionals who work Island hours.",
    nearbyAttractions: ["Chevron Drive", "Lekki Gardens Estate", "Bridge Court Estate", "Novare Mall Sangotedo"],
    averagePrice: 130_000_000,
    rentalDemand: "High",
    investmentPotential: "High",
    center: { lat: 6.4453, lng: 3.5330 },
  },
  {
    slug: "ibeju-lekki",
    name: "Ibeju Lekki",
    city: "Lagos",
    heroImage: EXTERIOR_IMAGES[13],
    gallery: gallery(6),
    description:
      "Home to the Lekki Free Trade Zone, Dangote Refinery, and Eko Atlantic's eastern expansion, Ibeju Lekki is Lagos's premier land-banking frontier for long-term investors.",
    lifestyle:
      "Currently transitional — new estates, resorts, and industrial parks are rapidly reshaping what was farmland a decade ago into Lagos's next growth axis.",
    nearbyAttractions: ["Lekki Free Trade Zone", "Alaro City", "La Campagne Tropicana Resort", "Dangote Refinery"],
    averagePrice: 28_000_000,
    rentalDemand: "Moderate",
    investmentPotential: "Very High",
    center: { lat: 6.4698, lng: 3.7500 },
  },
  {
    slug: "eko-atlantic",
    name: "Eko Atlantic",
    city: "Lagos",
    heroImage: SKYLINE_IMAGES[1],
    gallery: gallery(7),
    description:
      "A landmark city built on reclaimed land off Victoria Island, Eko Atlantic offers Dubai-style waterfront towers, a dedicated financial district, and the tallest addresses in West Africa.",
    lifestyle:
      "Ultra-modern infrastructure, private utilities, and sweeping ocean views position Eko Atlantic as Lagos's most aspirational new-build destination.",
    nearbyAttractions: ["Eko Atlantic Boulevard", "Great Wall of Lagos", "Kingsway Towers", "Victoria Island"],
    averagePrice: 320_000_000,
    rentalDemand: "High",
    investmentPotential: "Very High",
    center: { lat: 6.4085, lng: 3.4108 },
  },
  {
    slug: "yaba",
    name: "Yaba",
    city: "Lagos",
    heroImage: EXTERIOR_IMAGES[5],
    gallery: gallery(8),
    description:
      "Lagos's tech hub, Yaba blends legacy residential streets with a booming co-working and startup scene anchored by Google's CcHub and the University of Lagos.",
    lifestyle:
      "Vibrant, youthful, and well-connected — ideal for professionals who want mainland affordability with fast access to the Island.",
    nearbyAttractions: ["Yaba Tech", "University of Lagos", "Co-Creation Hub", "Herbert Macaulay Way"],
    averagePrice: 48_000_000,
    rentalDemand: "High",
    investmentPotential: "High",
    center: { lat: 6.5158, lng: 3.3707 },
  },
  {
    slug: "ikeja-gra",
    name: "Ikeja GRA",
    city: "Lagos",
    heroImage: EXTERIOR_IMAGES[6],
    gallery: gallery(9),
    description:
      "Ikeja GRA is the mainland's answer to Ikoyi — a low-density, tree-lined government reservation area home to corporate offices, consulates, and refined family residences.",
    lifestyle:
      "Quiet, orderly, and close to the airport and major mainland business districts, GRA suits executives and diplomatic staff who prefer the mainland.",
    nearbyAttractions: ["Murtala Muhammed Airport", "Ikeja City Mall", "Lagos House", "Alausa Secretariat"],
    averagePrice: 145_000_000,
    rentalDemand: "High",
    investmentPotential: "High",
    center: { lat: 6.5793, lng: 3.3536 },
  },
  {
    slug: "maryland",
    name: "Maryland",
    city: "Lagos",
    heroImage: EXTERIOR_IMAGES[7],
    gallery: gallery(10),
    description:
      "A well-established mainland district bridging Ikeja and Yaba, Maryland offers mid-to-high income housing, malls, and one of Lagos's busiest commercial strips.",
    lifestyle:
      "Convenient, dense, and commercially vibrant, with strong rental demand from professionals working along the Ikorodu Road corridor.",
    nearbyAttractions: ["Maryland Mall", "MedPlaza Hospital", "Idi-Oro", "Airport Hotel"],
    averagePrice: 78_000_000,
    rentalDemand: "High",
    investmentPotential: "Moderate",
    center: { lat: 6.5675, lng: 3.3654 },
  },
  {
    slug: "magodo",
    name: "Magodo",
    city: "Lagos",
    heroImage: EXTERIOR_IMAGES[8],
    gallery: gallery(11),
    description:
      "Magodo GRA is a gated, meticulously planned mainland estate popular with senior professionals seeking suburban calm with Island-standard infrastructure.",
    lifestyle:
      "Private estate security, spacious duplexes, and proximity to Shangisha and Ojodu make Magodo one of the mainland's most sought-after family enclaves.",
    nearbyAttractions: ["Shangisha", "Grandmate Estate", "GRA Phase 2 Gardens", "Ojodu Berger"],
    averagePrice: 98_000_000,
    rentalDemand: "High",
    investmentPotential: "High",
    center: { lat: 6.6142, lng: 3.3809 },
  },
  {
    slug: "surulere",
    name: "Surulere",
    city: "Lagos",
    heroImage: EXTERIOR_IMAGES[9],
    gallery: gallery(12),
    description:
      "A historic, culturally rich mainland district, Surulere blends legacy family homes with a fast-modernizing rental market close to the National Stadium.",
    lifestyle:
      "Dense, walkable, and full of character, with strong owner-occupier demand and a steady stream of renovation-driven appreciation.",
    nearbyAttractions: ["National Stadium", "Adeniran Ogunsanya Mall", "Teslim Balogun Stadium", "Barracks Bus Stop"],
    averagePrice: 55_000_000,
    rentalDemand: "Moderate",
    investmentPotential: "Moderate",
    center: { lat: 6.4926, lng: 3.3548 },
  },
  {
    slug: "new-owerri",
    name: "New Owerri",
    city: "Owerri",
    heroImage: EXTERIOR_IMAGES[10],
    gallery: gallery(13),
    description:
      "New Owerri is Imo State's flagship planned city — wide boulevards, government lodges, and a growing stock of modern duplexes built to a master plan.",
    lifestyle:
      "Ordered layout, low density, and proximity to government institutions make this the address of choice for Owerri's professional and political class.",
    nearbyAttractions: ["Government House", "Imo State University Teaching Hospital", "Dan Anyiam Stadium", "New Owerri Golf Estate"],
    averagePrice: 68_000_000,
    rentalDemand: "High",
    investmentPotential: "High",
    center: { lat: 5.4600, lng: 7.0000 },
  },
  {
    slug: "ikenegbu",
    name: "Ikenegbu",
    city: "Owerri",
    heroImage: EXTERIOR_IMAGES[11],
    gallery: gallery(14),
    description:
      "A central, commercially active layout in the heart of Owerri, Ikenegbu is prized for its walkable access to markets, schools, and the city centre.",
    lifestyle:
      "Bustling and convenient, with a mix of legacy bungalows and newer storey buildings serving both residential and small-business tenants.",
    nearbyAttractions: ["Ikenegbu Layout Market", "Relief Market", "Owerri Sports Club", "Assumpta Cathedral"],
    averagePrice: 52_000_000,
    rentalDemand: "High",
    investmentPotential: "Moderate",
    center: { lat: 5.4855, lng: 7.0290 },
  },
  {
    slug: "aladinma",
    name: "Aladinma",
    city: "Owerri",
    heroImage: EXTERIOR_IMAGES[12],
    gallery: gallery(15),
    description:
      "One of Owerri's most desirable residential layouts, Aladinma is known for organized streets, strong civic infrastructure, and consistent property appreciation.",
    lifestyle:
      "Family-oriented with reputable private schools, hospitals, and shopping nearby — a favourite for returning diaspora Nigerians building retirement homes.",
    nearbyAttractions: ["Aladinma Shopping Complex", "Federal Medical Centre", "Alvan Ikoku College Road", "Naze Market"],
    averagePrice: 74_000_000,
    rentalDemand: "High",
    investmentPotential: "High",
    center: { lat: 5.5010, lng: 7.0330 },
  },
  {
    slug: "works-layout",
    name: "Works Layout",
    city: "Owerri",
    heroImage: EXTERIOR_IMAGES[13],
    gallery: gallery(16),
    description:
      "A quiet, established civil-servant layout close to the Owerri city centre, Works Layout offers dependable rental yields on modest, well-built homes.",
    lifestyle:
      "Calm residential streets with easy access to the Imo State Secretariat and central business district.",
    nearbyAttractions: ["Imo State Secretariat", "Wetheral Road", "Owerri Main Market", "Concorde Hotel"],
    averagePrice: 46_000_000,
    rentalDemand: "Moderate",
    investmentPotential: "Moderate",
    center: { lat: 5.4770, lng: 7.0250 },
  },
  {
    slug: "world-bank-housing-estate",
    name: "World Bank Housing Estate",
    city: "Owerri",
    heroImage: EXTERIOR_IMAGES[14],
    gallery: gallery(17),
    description:
      "Originally developed with World Bank urban housing support, this estate remains one of Owerri's most orderly and architecturally consistent neighbourhoods.",
    lifestyle:
      "Gated streets, mature trees, and a strong sense of community make this a top pick for upper-middle-class families.",
    nearbyAttractions: ["World Bank Estate Market", "Living Word Church", "Wetheral Road", "Owerri Sports Club"],
    averagePrice: 82_000_000,
    rentalDemand: "High",
    investmentPotential: "High",
    center: { lat: 5.4900, lng: 7.0450 },
  },
  {
    slug: "federal-housing-estate",
    name: "Federal Housing Estate",
    city: "Owerri",
    heroImage: EXTERIOR_IMAGES[15],
    gallery: gallery(18),
    description:
      "A government-developed estate offering standardized bungalows and duplexes, popular with civil servants and young families entering the property ladder.",
    lifestyle:
      "Affordable, planned, and centrally located, with steady demand from tenants working in Owerri's public sector.",
    nearbyAttractions: ["Housing Estate Primary School", "Umuguma Road", "Owerri Zoological Garden", "Nekede Road"],
    averagePrice: 41_000_000,
    rentalDemand: "Moderate",
    investmentPotential: "Moderate",
    center: { lat: 5.4650, lng: 7.0500 },
  },
  {
    slug: "imsu-area",
    name: "IMSU Area",
    city: "Owerri",
    heroImage: EXTERIOR_IMAGES[0],
    gallery: gallery(19),
    description:
      "Surrounding Imo State University, this district thrives on year-round student demand, making it one of the city's strongest rental-yield zones.",
    lifestyle:
      "High-turnover student lettings, hostels, and mini-flats dominate, with landlords enjoying consistent occupancy each academic session.",
    nearbyAttractions: ["Imo State University", "Umuguma Junction", "IMSU Shopping Complex", "Student Village"],
    averagePrice: 22_000_000,
    rentalDemand: "Very High",
    investmentPotential: "High",
    center: { lat: 5.4667, lng: 7.0333 },
  },
  {
    slug: "futo-axis",
    name: "FUTO Axis",
    city: "Owerri",
    heroImage: EXTERIOR_IMAGES[1],
    gallery: gallery(20),
    description:
      "The corridor around the Federal University of Technology, Owerri (FUTO) has become a hotspot for purpose-built student hostels and staff housing.",
    lifestyle:
      "A growing academic town feel, with new hostel developments and small retail springing up to serve the student population.",
    nearbyAttractions: ["FUTO Main Campus", "Obinze Junction", "FUTO Teaching Hospital", "Ihiagwa Market"],
    averagePrice: 19_000_000,
    rentalDemand: "Very High",
    investmentPotential: "High",
    center: { lat: 5.3833, lng: 6.9833 },
  },
  {
    slug: "control-post",
    name: "Control Post",
    city: "Owerri",
    heroImage: EXTERIOR_IMAGES[2],
    gallery: gallery(21),
    description:
      "A strategic commercial corridor at the entrance to Owerri from the Port Harcourt expressway, Control Post is increasingly attractive for mixed-use investment.",
    lifestyle:
      "High traffic and visibility make this a magnet for shops, showrooms, and commercial buildings alongside residential infill.",
    nearbyAttractions: ["Port Harcourt Road", "Control Post Market", "Naze Market", "Everest Hotel"],
    averagePrice: 58_000_000,
    rentalDemand: "High",
    investmentPotential: "High",
    center: { lat: 5.4950, lng: 7.0300 },
  },
  {
    slug: "orji",
    name: "Orji",
    city: "Owerri",
    heroImage: EXTERIOR_IMAGES[3],
    gallery: gallery(22),
    description:
      "A fast-expanding suburb on Owerri's outskirts, Orji offers larger plot sizes and lower entry prices for buyers who don't mind a short commute into the city.",
    lifestyle:
      "Semi-urban and still developing, Orji suits buyers prioritising land size and long-term appreciation over immediate infrastructure.",
    nearbyAttractions: ["Orji Market", "Owerri-Onitsha Road", "Naze", "Egbu Road"],
    averagePrice: 26_000_000,
    rentalDemand: "Moderate",
    investmentPotential: "High",
    center: { lat: 5.4667, lng: 7.0667 },
  },
];

export function getNeighborhood(slug: string) {
  return neighborhoods.find((n) => n.slug === slug);
}

export function neighborhoodsByCity(city: "Lagos" | "Owerri") {
  return neighborhoods.filter((n) => n.city === city);
}
