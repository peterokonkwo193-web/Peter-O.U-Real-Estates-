"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { SectionHeading } from "@/components/shared/section-heading";
import { EXTERIOR_IMAGES, INTERIOR_IMAGES, VILLA_IMAGES } from "@/lib/data/images";

const GALLERY = [
  { src: VILLA_IMAGES[0], span: "row-span-2", caption: "Banana Island Waterfront Villa" },
  { src: INTERIOR_IMAGES[2], span: "", caption: "Ikoyi Penthouse Living Room" },
  { src: EXTERIOR_IMAGES[6], span: "", caption: "Ikeja GRA Detached House" },
  { src: INTERIOR_IMAGES[0], span: "row-span-2", caption: "Eko Atlantic Bathroom Suite" },
  { src: EXTERIOR_IMAGES[10], span: "", caption: "New Owerri Golf Estate" },
  { src: VILLA_IMAGES[2], span: "", caption: "Ibeju Lekki Resort Villa" },
];

export function LuxuryGallery() {
  return (
    <section className="bg-navy-950 py-20 text-white sm:py-24">
      <div className="container-fluid">
        <SectionHeading
          eyebrow="Portfolio"
          title="A Glimpse Into Our Luxury Portfolio"
          description="Professionally photographed interiors and exteriors from our current listings."
          align="center"
          className="[&_h2]:text-white [&_p]:text-white/60"
        />

        <div className="mt-12 grid auto-rows-[160px] grid-cols-2 gap-4 sm:auto-rows-[180px] sm:grid-cols-3">
          {GALLERY.map((item, i) => (
            <motion.div
              key={item.caption}
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className={`group relative overflow-hidden rounded-2xl ${item.span}`}
            >
              <Image
                src={item.src}
                alt={item.caption}
                fill
                sizes="(max-width: 768px) 50vw, 33vw"
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-navy-950/0 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
              <span className="absolute bottom-3 left-3 text-sm font-medium text-white opacity-0 transition-opacity group-hover:opacity-100">
                {item.caption}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
