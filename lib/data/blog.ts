import { BlogPost } from "@/lib/types";
import { EXTERIOR_IMAGES, INTERIOR_IMAGES, SKYLINE_IMAGES } from "@/lib/data/images";
import { portrait } from "@/lib/data/images";

export const blogPosts: BlogPost[] = [
  {
    slug: "lagos-property-market-outlook-2026",
    title: "Lagos Property Market Outlook: What to Expect in 2026",
    excerpt:
      "From Eko Atlantic's expanding skyline to renewed demand in Ikeja GRA, here's where Lagos real estate is heading this year and where the smart money is moving.",
    content: [
      "Lagos's property market enters 2026 on firmer footing than the past two years, with dollar-denominated luxury sales stabilising and naira-priced mid-market demand accelerating on the mainland.",
      "Eko Atlantic and Banana Island continue to command the highest per-square-metre prices in West Africa, but the standout story this year is the mainland: Yaba, Magodo, and Ikeja GRA are seeing double-digit rental growth as young professionals and returning diaspora buyers priced out of the Island seek comparable infrastructure at a fraction of the cost.",
      "Infrastructure remains the biggest driver of appreciation. The continued build-out of the Lekki Free Trade Zone and Dangote Refinery is pulling investment further east into Ibeju Lekki, where land banked five years ago has already tripled in value for early movers.",
      "Our advice for 2026: buyers with a 5-10 year horizon should look at Ibeju Lekki land and off-plan Lekki Phase 1 developments, while those seeking immediate rental yield should focus on Yaba and Ajah, where occupancy rates remain above 92%.",
    ],
    coverImage: SKYLINE_IMAGES[0],
    author: "Peter Okonkwo",
    authorPhoto: portrait("men", 32),
    category: "Market Trends",
    publishedAt: "2026-06-02",
    readTimeMinutes: 6,
  },
  {
    slug: "owerri-diaspora-buying-guide",
    title: "A Diaspora Buyer's Guide to Purchasing Property in Owerri",
    excerpt:
      "Buying land or a home in Owerri from abroad doesn't have to be risky. Here's our step-by-step process for verifying title and closing remotely with confidence.",
    content: [
      "Every year, thousands of Imo State indigenes living abroad purchase land or homes in Owerri without ever setting foot on the property until move-in day. Done right, this is entirely safe — done wrong, it's one of the most common sources of property fraud in Nigeria.",
      "Step one is always title verification. We conduct a search at the Imo State Lands Registry to confirm the seller holds a genuine Certificate of Occupancy or Governor's Consent, and that the property is free of encumbrances or family disputes — a common issue with inherited land in Owerri's older layouts.",
      "Step two is a physical inspection by our field team, documented with a full video walkthrough and GPS-tagged photos, sent directly to you within 48 hours of request.",
      "Step three is structuring payment. We recommend a documented escrow arrangement through a registered legal practitioner rather than direct bank transfer to an individual, and we coordinate this on your behalf with our legal partners in Owerri.",
      "Finally, we handle the Power of Attorney and deed registration process so your name is formally on record at the Lands Registry — even if you never travel for the closing.",
    ],
    coverImage: EXTERIOR_IMAGES[10],
    author: "Ifeoma Obi",
    authorPhoto: portrait("women", 68),
    category: "Investment Guide",
    publishedAt: "2026-05-14",
    readTimeMinutes: 8,
  },
  {
    slug: "mortgage-vs-cash-nigeria",
    title: "Mortgage vs. Cash: What Actually Makes Sense in Nigeria's Market",
    excerpt:
      "Nigerian mortgage rates look intimidating on paper. We break down when financing beats an outright cash purchase — and when it doesn't.",
    content: [
      "With commercial mortgage rates in Nigeria still sitting well above what buyers in the US or UK are used to, many assume cash is always king. The reality is more nuanced.",
      "For owner-occupiers buying a primary residence under ₦100 million, a National Housing Fund (NHF) or primary mortgage bank facility can still make sense if you have stable, verifiable income — the effective cost of capital is often lower than the opportunity cost of tying up all your savings in one asset.",
      "For investors, cash purchases at a negotiated discount (often 8-15% below asking on distressed or off-plan units) typically outperform financed purchases once you account for interest costs, unless the property's rental yield significantly exceeds your mortgage rate.",
      "Use our mortgage calculator on any property page to model your specific numbers before deciding — small differences in down payment and tenor meaningfully change which option wins.",
    ],
    coverImage: INTERIOR_IMAGES[2],
    author: "Peter Okonkwo",
    authorPhoto: portrait("men", 32),
    category: "Finance",
    publishedAt: "2026-04-22",
    readTimeMinutes: 5,
  },
  {
    slug: "ikoyi-vs-banana-island-vs-eko-atlantic",
    title: "Ikoyi vs. Banana Island vs. Eko Atlantic: Choosing Your Address",
    excerpt:
      "Lagos's three most prestigious addresses each offer a different lifestyle and investment profile. Here's how to choose between them.",
    content: [
      "Ikoyi offers the most established infrastructure and the widest range of unit sizes, from renovated colonial apartments to brand-new towers — it remains the safest long-term hold for buyers who value liquidity when they eventually sell.",
      "Banana Island trades liquidity for exclusivity. Fewer transactions happen here each year, but the ceiling on price appreciation for waterfront villas with private jetties is effectively unmatched in Nigeria.",
      "Eko Atlantic is the growth play — infrastructure is newer and still being built out, but early buyers in the financial district have seen some of the fastest capital appreciation of any Lagos submarket over the past five years.",
      "Our recommendation: Ikoyi for balanced long-term holds, Banana Island for ultra-high-net-worth lifestyle buyers, and Eko Atlantic for investors comfortable with a five-year-plus growth horizon.",
    ],
    coverImage: SKYLINE_IMAGES[1],
    author: "Grace Adeyemi",
    authorPhoto: portrait("women", 22),
    category: "Neighborhood Guide",
    publishedAt: "2026-03-30",
    readTimeMinutes: 7,
  },
  {
    slug: "student-hostel-investment-futo-imsu",
    title: "Why Student Hostels Near FUTO and IMSU Are Owerri's Best-Kept Investment Secret",
    excerpt:
      "With over 40,000 combined students and chronic on-campus housing shortages, purpose-built hostels around FUTO and IMSU deliver some of Owerri's highest rental yields.",
    content: [
      "Federal University of Technology Owerri and Imo State University together enrol well over 40,000 students, and on-campus housing covers only a fraction of that demand — creating a deep, recurring rental market for off-campus hostels.",
      "Well-managed hostel properties in the FUTO and IMSU axis routinely deliver gross rental yields of 12-18% annually, well above the 6-9% typical of standard residential lets in Owerri's core layouts.",
      "The key risks are academic-calendar vacancy gaps and maintenance wear from high-turnover tenancy — both manageable with the right property manager and a design that anticipates heavy use.",
      "For investors seeking cash flow over prestige, purpose-built student hostels remain one of the most underrated asset classes in Imo State's property market today.",
    ],
    coverImage: EXTERIOR_IMAGES[1],
    author: "Emeka Nnamdi",
    authorPhoto: portrait("men", 76),
    category: "Investment Guide",
    publishedAt: "2026-02-18",
    readTimeMinutes: 6,
  },
  {
    slug: "preparing-your-home-for-inspection",
    title: "Selling Your Home? Here's How to Prepare for Inspection Day",
    excerpt:
      "First impressions close deals. A few simple steps before your listing goes live can meaningfully shorten your time on market.",
    content: [
      "Declutter and depersonalise every room — buyers need to picture themselves living in the space, not evaluate yours.",
      "Fix the small stuff. Leaking taps, flickering bulbs, and squeaky doors seem minor to you but signal deferred maintenance to a buyer walking through with a critical eye.",
      "Let in natural light wherever possible, and photograph (or let our team photograph) the property mid-morning for the best lighting.",
      "Have your title documents organised and ready before the first inspection — properties with visibly 'ready' paperwork close, on average, three weeks faster than those where documentation is assembled after an offer comes in.",
    ],
    coverImage: INTERIOR_IMAGES[4],
    author: "Blessing Okoro",
    authorPhoto: portrait("women", 53),
    category: "Seller Tips",
    publishedAt: "2026-01-27",
    readTimeMinutes: 4,
  },
];

export function getBlogPost(slug: string) {
  return blogPosts.find((p) => p.slug === slug);
}
