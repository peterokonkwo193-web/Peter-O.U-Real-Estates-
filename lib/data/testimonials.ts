import { Testimonial } from "@/lib/types";
import { portrait } from "@/lib/data/images";

export const testimonials: Testimonial[] = [
  {
    id: "tst-01",
    name: "Dr. Ngozi Achebe",
    role: "Diaspora Investor, London",
    photo: portrait("women", 12),
    quote:
      "Peter O.U Real Estates managed my entire Aladinma purchase remotely — verified title documents, video walkthroughs, everything. I closed without setting foot in Nigeria.",
    rating: 5,
    location: "Owerri",
  },
  {
    id: "tst-02",
    name: "Oluwaseun Adebayo",
    role: "Tech Executive, Lagos",
    photo: portrait("men", 41),
    quote:
      "The team found me a Lekki Phase 1 duplex within budget in under three weeks, and the mortgage calculator on the site helped me plan the financing before I even called an agent.",
    rating: 5,
    location: "Lagos",
  },
  {
    id: "tst-03",
    name: "Chukwuemeka Iwu",
    role: "Property Investor",
    photo: portrait("men", 63),
    quote:
      "I've bought four properties through Peter O.U across Ikoyi and Owerri. Every listing is exactly as described — no surprises at inspection, ever.",
    rating: 5,
    location: "Lagos",
  },
  {
    id: "tst-04",
    name: "Amarachi Uche",
    role: "First-Time Homeowner",
    photo: portrait("women", 29),
    quote:
      "As a first-time buyer I had a lot of questions. Ifeoma walked me through every step of my New Owerri purchase with so much patience.",
    rating: 5,
    location: "Owerri",
  },
  {
    id: "tst-05",
    name: "Michael Osei",
    role: "Managing Director, Osei Holdings",
    photo: portrait("men", 8),
    quote:
      "We leased an entire floor of office space in Victoria Island through Peter O.U. Professional, fast, and the paperwork was airtight.",
    rating: 4,
    location: "Lagos",
  },
  {
    id: "tst-06",
    name: "Adaeze Nnaji",
    role: "Landlord & Repeat Client",
    photo: portrait("women", 37),
    quote:
      "Their property management referrals kept my Yaba apartment occupied for three straight years with zero vacancy gaps.",
    rating: 5,
    location: "Lagos",
  },
];
