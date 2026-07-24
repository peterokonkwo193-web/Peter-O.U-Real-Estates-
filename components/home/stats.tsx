"use client";

import { motion } from "framer-motion";
import { Building2, Handshake, MapPinned, Users2 } from "lucide-react";

const STATS = [
  { icon: Building2, value: "540+", label: "Properties Managed" },
  { icon: Handshake, value: "1,850+", label: "Deals Closed" },
  { icon: MapPinned, value: "23", label: "Neighborhoods Covered" },
  { icon: Users2, value: "2,400+", label: "Satisfied Clients" },
];

export function CompanyStats() {
  return (
    <section className="border-y border-navy-100 bg-white py-14">
      <div className="container-fluid grid grid-cols-2 gap-8 sm:grid-cols-4">
        {STATS.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            className="flex flex-col items-center text-center"
          >
            <stat.icon className="h-6 w-6 text-gold-500" />
            <p className="mt-3 font-display text-3xl font-bold text-navy-950">{stat.value}</p>
            <p className="mt-1 text-sm text-muted-foreground">{stat.label}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
