import type { Metadata } from "next";
import Link from "next/link";
import {
  Building,
  CalendarCheck,
  FileSearch,
  Handshake,
  Home,
  KeyRound,
  Landmark,
  LineChart,
  ShieldCheck,
} from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { SectionHeading } from "@/components/shared/section-heading";
import { Button } from "@/components/ui/button";

const SERVICES = [
  {
    icon: Home,
    title: "Residential Sales",
    body: "From starter apartments to Banana Island mansions, we guide buyers through every step — search, negotiation, legal review, and handover.",
  },
  {
    icon: KeyRound,
    title: "Residential Leasing",
    body: "We match tenants to verified rentals across Lagos and Owerri, handling agreements, agency fees, and move-in coordination.",
  },
  {
    icon: Building,
    title: "Commercial Leasing & Sales",
    body: "Office suites, retail space, and commercial buildings for businesses scaling across Victoria Island, Eko Atlantic, and Owerri metro.",
  },
  {
    icon: Landmark,
    title: "Land Acquisition",
    body: "Title-verified land purchases in high-growth corridors like Ibeju Lekki, FUTO Axis, and Orji — ideal for long-term investors.",
  },
  {
    icon: LineChart,
    title: "Investment Advisory",
    body: "Portfolio strategy, ROI modelling, and market intelligence to help investors deploy capital into the right corridor at the right time.",
  },
  {
    icon: FileSearch,
    title: "Title Verification & Legal Support",
    body: "Every transaction is backed by our legal partners — Lands Registry search, documentation review, and closing support.",
  },
  {
    icon: CalendarCheck,
    title: "Inspection Coordination",
    body: "We schedule, confirm, and accompany every property inspection so you always know exactly what you're buying or renting.",
  },
  {
    icon: Handshake,
    title: "Property Management Referrals",
    body: "We connect landlords with vetted property managers to keep rentals occupied, maintained, and generating consistent yield.",
  },
];

export const metadata: Metadata = {
  title: "Our Services",
  description:
    "Residential sales, leasing, commercial property, land acquisition, investment advisory, and legal support across Lagos and Owerri.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="What We Do"
        title="Full-Service Real Estate, End to End"
        description="From first search to final documentation, Peter O.U Real Estates handles every stage of your property journey."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Services" }]}
      />

      <section className="py-20">
        <div className="container-fluid">
          <SectionHeading eyebrow="Services" title="How We Support Your Dream" />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service) => (
              <div key={service.title} className="rounded-2xl border border-navy-100 bg-white p-6 shadow-soft transition-shadow hover:shadow-card">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gold-50 text-gold-600">
                  <service.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-display text-base font-semibold text-navy-900">{service.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{service.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-navy-950 py-20 text-white">
        <div className="container-fluid grid items-center gap-8 sm:grid-cols-[1fr_auto]">
          <div className="flex items-center gap-4">
            <ShieldCheck className="h-10 w-10 shrink-0 text-gold-400" />
            <div>
              <h2 className="font-display text-2xl font-bold">Ready to get started?</h2>
              <p className="mt-1 text-white/70">Speak with a dedicated agent about your specific goals today.</p>
            </div>
          </div>
          <div className="flex gap-3">
            <Button variant="gold" size="lg" asChild>
              <Link href="/contact">Contact Us</Link>
            </Button>
            <Button variant="outlineLight" size="lg" asChild>
              <Link href="/book-inspection">Book Inspection</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
