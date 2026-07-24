import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Building2, Coins, MapPinned, ShieldCheck, TrendingUp } from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { SectionHeading } from "@/components/shared/section-heading";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { neighborhoods } from "@/lib/data/neighborhoods";
import { blogPosts } from "@/lib/data/blog";
import { formatNaira } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Investment Guide",
  description:
    "Compare investment potential, rental demand, and average prices across Lagos and Owerri to build a data-informed property portfolio.",
};

const STRATEGIES = [
  {
    icon: MapPinned,
    title: "Land Banking",
    body: "Buy undervalued land in growth corridors like Ibeju Lekki, FUTO Axis, and Orji before infrastructure catches up — the highest-upside, longest-horizon strategy.",
  },
  {
    icon: Building2,
    title: "Rental Yield",
    body: "Target high-occupancy assets like student hostels near IMSU/FUTO or mid-market apartments in Yaba and Ajah for consistent monthly cash flow.",
  },
  {
    icon: Coins,
    title: "Capital Appreciation",
    body: "Hold premium addresses like Ikoyi, Eko Atlantic, or New Owerri for long-term value growth backed by scarce supply and sustained demand.",
  },
  {
    icon: ShieldCheck,
    title: "Verified Title Protection",
    body: "Every investment-grade listing on our platform passes legal and physical verification, protecting your capital from title fraud.",
  },
];

export default function InvestmentGuidePage() {
  const topOpportunities = [...neighborhoods]
    .sort((a, b) => {
      const rank: Record<string, number> = { "Very High": 4, High: 3, Moderate: 2, Low: 1 };
      return rank[b.investmentPotential] - rank[a.investmentPotential];
    })
    .slice(0, 8);

  const investmentPosts = blogPosts.filter((p) => p.category === "Investment Guide" || p.category === "Market Trends");

  return (
    <>
      <PageHeader
        eyebrow="Grow Your Wealth"
        title="The Peter O.U Investment Guide"
        description="Data-informed strategy for deploying capital into Lagos and Owerri real estate — from land banking to high-yield rentals."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Investment Guide" }]}
      />

      <section className="py-20">
        <div className="container-fluid">
          <SectionHeading eyebrow="Strategies" title="Four Ways to Invest With Us" />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {STRATEGIES.map((s) => (
              <div key={s.title} className="rounded-2xl border border-navy-100 bg-white p-6 shadow-soft">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gold-50 text-gold-600">
                  <s.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-display text-base font-semibold text-navy-900">{s.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-navy-50/60 py-20">
        <div className="container-fluid">
          <SectionHeading eyebrow="Where to Look" title="Top Investment Corridors Right Now" cta={{ label: "View all neighborhoods", href: "/neighborhoods" }} />
          <div className="mt-8 overflow-x-auto rounded-2xl border border-navy-100 bg-white shadow-soft">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="border-b border-navy-100 bg-navy-50/50 text-xs uppercase tracking-wide text-muted-foreground">
                <tr>
                  <th className="px-5 py-3.5">Neighborhood</th>
                  <th className="px-5 py-3.5">City</th>
                  <th className="px-5 py-3.5">Avg. Price</th>
                  <th className="px-5 py-3.5">Rental Demand</th>
                  <th className="px-5 py-3.5">Investment Potential</th>
                  <th className="px-5 py-3.5" />
                </tr>
              </thead>
              <tbody>
                {topOpportunities.map((n) => (
                  <tr key={n.slug} className="border-b border-navy-50 last:border-none hover:bg-navy-50/40">
                    <td className="px-5 py-4 font-medium text-navy-900">{n.name}</td>
                    <td className="px-5 py-4 text-muted-foreground">{n.city}</td>
                    <td className="px-5 py-4 text-muted-foreground">{formatNaira(n.averagePrice, { compact: true })}</td>
                    <td className="px-5 py-4 text-muted-foreground">{n.rentalDemand}</td>
                    <td className="px-5 py-4">
                      <Badge variant={n.investmentPotential === "Very High" ? "gold" : "soft"}>{n.investmentPotential}</Badge>
                    </td>
                    <td className="px-5 py-4 text-right">
                      <Link href={`/neighborhoods/${n.slug}`} className="inline-flex items-center gap-1 text-xs font-semibold text-navy-900 hover:text-gold-600">
                        Explore <ArrowRight className="h-3 w-3" />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container-fluid">
          <SectionHeading eyebrow="Read Further" title="Investment Insights" cta={{ label: "Visit the blog", href: "/blog" }} />
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {investmentPosts.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group rounded-2xl border border-navy-100 bg-white p-6 shadow-soft transition-shadow hover:shadow-card"
              >
                <Badge variant="soft">{post.category}</Badge>
                <h3 className="mt-3 font-display text-base font-semibold text-navy-900 group-hover:text-gold-600">{post.title}</h3>
                <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">{post.excerpt}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="navy-gradient bg-noise py-20 text-white">
        <div className="container-fluid flex flex-col items-center gap-6 text-center">
          <TrendingUp className="h-10 w-10 text-gold-400" />
          <h2 className="font-display text-2xl font-bold sm:text-3xl">Ready to build your portfolio?</h2>
          <p className="max-w-xl text-white/70">
            Talk to our investment advisory team about matching your budget and goals to the
            right corridor — land, rental yield, or long-term appreciation.
          </p>
          <div className="flex gap-3">
            <Button variant="gold" size="lg" asChild>
              <Link href="/contact">Talk to an Advisor</Link>
            </Button>
            <Button variant="outlineLight" size="lg" asChild>
              <Link href="/listings">Browse Investment Listings</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
