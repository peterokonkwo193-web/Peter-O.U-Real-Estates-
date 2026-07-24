import type { Metadata } from "next";
import Image from "next/image";
import { Award, Compass, HeartHandshake, ShieldCheck, Target } from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { SectionHeading } from "@/components/shared/section-heading";
import { CompanyStats } from "@/components/home/stats";
import { Testimonials } from "@/components/home/testimonials";
import { agents } from "@/lib/data/agents";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { EXTERIOR_IMAGES, VILLA_IMAGES } from "@/lib/data/images";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Peter O.U Real Estates — 15 years connecting clients with verified luxury properties across Lagos and Owerri.",
};

const VALUES = [
  { icon: ShieldCheck, title: "Integrity", body: "Every listing is verified. We don't publish what we haven't personally inspected." },
  { icon: Target, title: "Precision", body: "We match clients to properties that fit their budget, lifestyle, and investment goals — not just what's available." },
  { icon: HeartHandshake, title: "Partnership", body: "We see every transaction as the start of a long-term relationship, not a one-time sale." },
  { icon: Compass, title: "Local Expertise", body: "Our agents live and work in the neighborhoods they cover, from Ikoyi to Orji." },
];

const MILESTONES = [
  { year: "2011", text: "Peter O.U Real Estates founded in Lagos with a single listing in Surulere." },
  { year: "2015", text: "Opened our Owerri office to serve Imo State's growing diaspora investment market." },
  { year: "2019", text: "Crossed 1,000 successfully closed transactions across Lagos and Owerri." },
  { year: "2023", text: "Launched our verified-listing legal review process, now standard on every property." },
  { year: "2026", text: "Serving 2,400+ clients with a portfolio spanning 23 neighborhoods." },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="Our Story"
        title="Support Your Dream Since 2011"
        description="We built Peter O.U Real Estates to make premium property ownership in Lagos and Owerri transparent, verified, and accessible."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "About" }]}
      />

      <section className="py-20">
        <div className="container-fluid grid items-center gap-12 lg:grid-cols-2">
          <div className="relative">
            <div className="relative aspect-[4/5] w-full max-w-md overflow-hidden rounded-3xl shadow-lift">
              <Image src={VILLA_IMAGES[1]} alt="Peter O.U Real Estates team" fill className="object-cover" sizes="(max-width: 768px) 100vw, 480px" />
            </div>
            <div className="absolute -bottom-8 -right-6 hidden w-64 rounded-2xl border border-navy-100 bg-white p-5 shadow-lift sm:block">
              <Award className="h-6 w-6 text-gold-600" />
              <p className="mt-2 font-display text-sm font-semibold text-navy-900">15 Years of Trusted Service</p>
              <p className="mt-1 text-xs text-muted-foreground">Recognized among Lagos&apos;s leading independent real estate advisories.</p>
            </div>
          </div>
          <div>
            <span className="mb-3 inline-block text-xs font-semibold uppercase tracking-[0.2em] text-gold-600">Who We Are</span>
            <h2 className="font-display text-3xl font-bold text-balance text-navy-950 sm:text-4xl">
              A boutique agency built on verified listings and real relationships.
            </h2>
            <p className="mt-4 text-muted-foreground">
              Peter O.U Real Estates was founded on a simple frustration: too many buyers and
              renters in Lagos and Owerri were being shown properties that didn&apos;t exist, had
              disputed titles, or were priced to mislead. We set out to build the opposite —
              a firm where every listing is physically inspected, every title is verified, and
              every client gets a dedicated agent who knows their corridor inside out.
            </p>
            <p className="mt-4 text-muted-foreground">
              Today we manage a portfolio spanning 23 neighborhoods across Lagos Island, the
              Lagos mainland, and Owerri metro — serving first-time buyers, diaspora investors,
              corporate tenants, and ultra-high-net-worth families alike.
            </p>
          </div>
        </div>
      </section>

      <CompanyStats />

      <section className="py-20">
        <div className="container-fluid">
          <SectionHeading eyebrow="What We Stand For" title="Our Core Values" align="center" />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map((v) => (
              <div key={v.title} className="rounded-2xl border border-navy-100 bg-white p-6 text-center shadow-soft">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-gold-50 text-gold-600">
                  <v.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-display text-base font-semibold text-navy-900">{v.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{v.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-navy-50/60 py-20">
        <div className="container-fluid">
          <SectionHeading eyebrow="Our Journey" title="Milestones" align="center" />
          <div className="relative mx-auto mt-14 max-w-2xl">
            <div className="absolute bottom-0 left-4 top-0 w-px bg-navy-200 sm:left-1/2" />
            <div className="space-y-10">
              {MILESTONES.map((m, i) => (
                <div key={m.year} className="relative flex items-start gap-6 sm:justify-center sm:gap-0">
                  <div className={`sm:w-1/2 ${i % 2 === 0 ? "sm:pr-10 sm:text-right" : "sm:order-2 sm:pl-10"}`}>
                    <span className="font-display text-lg font-bold text-gold-600">{m.year}</span>
                    <p className="mt-1 text-sm text-muted-foreground">{m.text}</p>
                  </div>
                  <div className="absolute left-4 top-1 h-3 w-3 -translate-x-1/2 rounded-full border-2 border-gold-500 bg-white sm:left-1/2" />
                  <div className="hidden sm:block sm:w-1/2" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container-fluid">
          <SectionHeading eyebrow="Our People" title="Meet the Team" align="center" />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {agents.slice(0, 4).map((agent) => (
              <div key={agent.id} className="rounded-2xl border border-navy-100 bg-white p-6 text-center shadow-soft">
                <Avatar className="mx-auto h-20 w-20">
                  <AvatarImage src={agent.photo} alt={agent.name} />
                  <AvatarFallback>{agent.name[0]}</AvatarFallback>
                </Avatar>
                <h3 className="mt-4 font-display text-base font-semibold text-navy-900">{agent.name}</h3>
                <p className="text-xs text-gold-600">{agent.title}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Testimonials />
    </>
  );
}
