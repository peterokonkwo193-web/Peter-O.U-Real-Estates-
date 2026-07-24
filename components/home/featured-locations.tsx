"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { SectionHeading } from "@/components/shared/section-heading";
import { neighborhoods } from "@/lib/data/neighborhoods";
import { formatNaira } from "@/lib/utils";

const FEATURED_SLUGS = [
  "ikoyi",
  "lekki-phase-1",
  "banana-island",
  "eko-atlantic",
  "new-owerri",
  "aladinma",
];

export function FeaturedLocations() {
  const list = FEATURED_SLUGS.map((slug) => neighborhoods.find((n) => n.slug === slug)!).filter(Boolean);

  return (
    <section className="bg-navy-50/60 py-20 sm:py-24">
      <div className="container-fluid">
        <SectionHeading
          eyebrow="Where We Operate"
          title="Explore Our Featured Locations"
          description="From Lagos's most exclusive islands to Owerri's fastest-growing suburbs."
          cta={{ label: "View neighborhood guide", href: "/neighborhoods" }}
        />

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((n, i) => (
            <motion.div
              key={n.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
            >
              <Link
                href={`/neighborhoods/${n.slug}`}
                className="group relative flex h-72 flex-col justify-end overflow-hidden rounded-2xl shadow-soft transition-shadow hover:shadow-lift"
              >
                <Image
                  src={n.heroImage}
                  alt={n.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/30 to-transparent" />
                <div className="relative p-5">
                  <span className="text-xs font-semibold uppercase tracking-wider text-gold-300">
                    {n.city}
                  </span>
                  <h3 className="mt-1 flex items-center gap-1.5 font-display text-xl font-bold text-white">
                    {n.name}
                    <ArrowUpRight className="h-4 w-4 opacity-0 transition-opacity group-hover:opacity-100" />
                  </h3>
                  <p className="mt-1 text-sm text-white/70">
                    Avg. {formatNaira(n.averagePrice, { compact: true })}
                  </p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
