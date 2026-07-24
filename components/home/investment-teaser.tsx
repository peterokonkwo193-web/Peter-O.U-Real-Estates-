"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { BarChart3, PiggyBank, ShieldCheck, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { VILLA_IMAGES } from "@/lib/data/images";
import Link from "next/link";

const POINTS = [
  {
    icon: TrendingUp,
    title: "Track Appreciation by Corridor",
    body: "Follow real price trends across Ikoyi, Eko Atlantic, Ibeju Lekki, and New Owerri before you commit capital.",
  },
  {
    icon: PiggyBank,
    title: "Model Your Returns",
    body: "Use our built-in mortgage and ROI calculators on every listing to project cash flow before you buy.",
  },
  {
    icon: ShieldCheck,
    title: "Invest with Verified Title",
    body: "Every investment-grade listing passes our legal and physical verification process — no surprises later.",
  },
];

export function InvestmentTeaser() {
  return (
    <section className="py-20 sm:py-24">
      <div className="container-fluid grid items-center gap-12 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative"
        >
          <div className="relative aspect-[4/5] w-full max-w-md overflow-hidden rounded-3xl shadow-lift">
            <Image src={VILLA_IMAGES[0]} alt="Investment property" fill className="object-cover" sizes="(max-width: 768px) 100vw, 480px" />
          </div>
          <div className="absolute -bottom-6 -right-4 w-56 rounded-2xl border border-navy-100 bg-white p-5 shadow-lift sm:-right-8">
            <div className="flex items-center gap-2 text-gold-600">
              <BarChart3 className="h-5 w-5" />
              <span className="text-xs font-semibold uppercase tracking-wide">Avg. Portfolio ROI</span>
            </div>
            <p className="mt-2 font-display text-3xl font-bold text-navy-950">9.6%</p>
            <p className="mt-1 text-xs text-muted-foreground">Across verified investment listings, trailing 12 months</p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <span className="mb-3 inline-block text-xs font-semibold uppercase tracking-[0.2em] text-gold-600">
            Investment Opportunities
          </span>
          <h2 className="font-display text-3xl font-bold text-balance text-navy-950 sm:text-4xl">
            Build wealth through verified Nigerian real estate.
          </h2>
          <p className="mt-4 text-muted-foreground">
            From land banking in Ibeju Lekki to high-yield student hostels near FUTO and
            IMSU, our Investment Guide helps you match capital to the corridors with the
            strongest fundamentals.
          </p>

          <div className="mt-8 space-y-6">
            {POINTS.map((point) => (
              <div key={point.title} className="flex gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gold-50 text-gold-600">
                  <point.icon className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display text-base font-semibold text-navy-900">{point.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{point.body}</p>
                </div>
              </div>
            ))}
          </div>

          <Button variant="default" size="lg" className="mt-8" asChild>
            <Link href="/investment-guide">Explore Investment Guide</Link>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
