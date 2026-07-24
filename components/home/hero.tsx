"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ShieldCheck, TrendingUp, Users } from "lucide-react";
import { HeroSearchBar } from "@/components/home/search-bar";
import { EXTERIOR_IMAGES } from "@/lib/data/images";

const STATS = [
  { icon: ShieldCheck, label: "Verified Listings", value: "100%" },
  { icon: Users, label: "Happy Clients", value: "2,400+" },
  { icon: TrendingUp, label: "Avg. Investment ROI", value: "9.6%" },
];

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-navy-950 text-white">
      <div className="absolute inset-0">
        <Image
          src={EXTERIOR_IMAGES[0]}
          alt="Luxury property in Lagos"
          fill
          priority
          className="object-cover opacity-45"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/70 to-navy-950/40" />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-950/90 via-navy-950/30 to-transparent" />
      </div>

      <div className="container-fluid relative flex min-h-[92vh] flex-col justify-center py-24 sm:min-h-[86vh]">
        <motion.span
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-6 inline-flex w-fit items-center gap-2 rounded-full border border-gold-400/40 bg-gold-400/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-gold-300"
        >
          Lagos &amp; Owerri&apos;s Premier Real Estate Firm
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="max-w-3xl font-display text-4xl font-bold leading-[1.1] text-balance sm:text-5xl lg:text-6xl"
        >
          Find a home worthy of your ambition.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-6 max-w-xl text-lg text-white/70"
        >
          Peter O.U Real Estates connects you with verified luxury properties across
          Lagos and Owerri — from waterfront villas on Banana Island to family homes
          in Aladinma. Support Your Dream.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.32 }}
          className="mt-10"
        >
          <HeroSearchBar />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.45 }}
          className="mt-12 flex flex-wrap gap-x-10 gap-y-6"
        >
          {STATS.map((stat) => (
            <div key={stat.label} className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-full border border-gold-400/30 bg-gold-400/10">
                <stat.icon className="h-5 w-5 text-gold-300" />
              </div>
              <div>
                <p className="font-display text-xl font-bold leading-none">{stat.value}</p>
                <p className="mt-1 text-xs text-white/60">{stat.label}</p>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
