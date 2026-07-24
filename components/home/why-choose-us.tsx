"use client";

import { motion } from "framer-motion";
import { BadgeCheck, Clock, HeartHandshake, Landmark, MapPin, Sparkles } from "lucide-react";
import { SectionHeading } from "@/components/shared/section-heading";

const REASONS = [
  {
    icon: BadgeCheck,
    title: "Verified Listings Only",
    body: "Every property is legally and physically verified before it appears on our platform — no fake listings, ever.",
  },
  {
    icon: MapPin,
    title: "Deep Local Expertise",
    body: "Dedicated agents for each corridor, from Ikoyi to IMSU, who know the streets, prices, and paperwork inside out.",
  },
  {
    icon: Landmark,
    title: "Investment-First Approach",
    body: "Every listing carries an Investment Score and ROI estimate so you can make data-informed decisions.",
  },
  {
    icon: Clock,
    title: "Fast, Transparent Process",
    body: "From first inspection to final documentation, we keep you informed at every step — no hidden fees.",
  },
  {
    icon: HeartHandshake,
    title: "White-Glove Client Service",
    body: "Dedicated relationship managers coordinate inspections, negotiations, and after-sale support.",
  },
  {
    icon: Sparkles,
    title: "Curated, Not Crowded",
    body: "We list quality over quantity — every property meets our standard before it's published.",
  },
];

export function WhyChooseUs() {
  return (
    <section className="bg-navy-50/60 py-20 sm:py-24">
      <div className="container-fluid">
        <SectionHeading eyebrow="Our Promise" title="Why Clients Choose Peter O.U Real Estates" align="center" />

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {REASONS.map((reason, i) => (
            <motion.div
              key={reason.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className="rounded-2xl border border-navy-100 bg-white p-6 shadow-soft transition-shadow hover:shadow-card"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gold-50 text-gold-600">
                <reason.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-display text-base font-semibold text-navy-900">{reason.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{reason.body}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
