"use client";

import * as React from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { PropertyImage } from "@/lib/types";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

export function GallerySlider({ images, title }: { images: PropertyImage[]; title: string }) {
  const [active, setActive] = React.useState(0);
  const [lightboxOpen, setLightboxOpen] = React.useState(false);

  function next() {
    setActive((i) => (i + 1) % images.length);
  }
  function prev() {
    setActive((i) => (i - 1 + images.length) % images.length);
  }

  return (
    <div>
      <div className="grid gap-2 sm:grid-cols-[2fr_1fr]">
        <button
          onClick={() => setLightboxOpen(true)}
          className="group relative aspect-[4/3] w-full overflow-hidden rounded-2xl sm:aspect-auto sm:h-[420px]"
        >
          <Image
            src={images[active]?.url}
            alt={images[active]?.alt ?? title}
            fill
            priority
            sizes="(max-width: 768px) 100vw, 60vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <span className="absolute bottom-3 right-3 flex items-center gap-1.5 rounded-full bg-navy-950/70 px-3 py-1.5 text-xs font-medium text-white backdrop-blur">
            <Expand className="h-3.5 w-3.5" /> View Fullscreen
          </span>
        </button>

        <div className="grid grid-cols-2 gap-2 sm:h-[420px] sm:grid-cols-1">
          {images.slice(1, 5).map((img, i) => (
            <button
              key={img.url + i}
              onClick={() => {
                setActive(i + 1);
                setLightboxOpen(true);
              }}
              className="relative aspect-[4/3] w-full overflow-hidden rounded-xl sm:aspect-auto sm:h-full"
            >
              <Image src={img.url} alt={img.alt} fill sizes="200px" className="object-cover transition-transform duration-500 hover:scale-105" />
              {i === 3 && images.length > 5 && (
                <span className="absolute inset-0 flex items-center justify-center bg-navy-950/60 text-sm font-semibold text-white">
                  +{images.length - 5} more
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
        {images.map((img, i) => (
          <button
            key={img.url + i}
            onClick={() => setActive(i)}
            className={cn(
              "relative h-16 w-20 shrink-0 overflow-hidden rounded-lg border-2 transition-colors",
              active === i ? "border-gold-500" : "border-transparent opacity-70 hover:opacity-100"
            )}
          >
            <Image src={img.url} alt={img.alt} fill sizes="80px" className="object-cover" />
          </button>
        ))}
      </div>

      <Dialog open={lightboxOpen} onOpenChange={setLightboxOpen}>
        <DialogContent className="max-w-5xl border-none bg-transparent p-0 shadow-none">
          <div className="relative flex aspect-video w-full items-center justify-center overflow-hidden rounded-2xl bg-navy-950">
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="relative h-full w-full"
              >
                <Image src={images[active]?.url} alt={images[active]?.alt ?? title} fill sizes="90vw" className="object-contain" />
              </motion.div>
            </AnimatePresence>
            <button
              onClick={prev}
              className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur hover:bg-white/20"
              aria-label="Previous image"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              onClick={next}
              className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur hover:bg-white/20"
              aria-label="Next image"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
            <span className="absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-navy-950/70 px-3 py-1 text-xs text-white">
              {active + 1} / {images.length}
            </span>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
