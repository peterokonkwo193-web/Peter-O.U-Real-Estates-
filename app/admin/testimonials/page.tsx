"use client";

import * as React from "react";
import Image from "next/image";
import { Star, Trash2 } from "lucide-react";
import { testimonials as seedTestimonials } from "@/lib/data/testimonials";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/toast";

export default function AdminTestimonialsPage() {
  const [testimonials, setTestimonials] = React.useState(seedTestimonials);
  const { toast } = useToast();

  return (
    <div className="overflow-hidden rounded-2xl border border-navy-100 bg-white shadow-soft">
      <table className="w-full text-left text-sm">
        <thead className="bg-navy-50/50 text-xs uppercase tracking-wide text-muted-foreground">
          <tr>
            <th className="px-5 py-3">Client</th>
            <th className="px-5 py-3">Quote</th>
            <th className="px-5 py-3">Rating</th>
            <th className="px-5 py-3">Location</th>
            <th className="px-5 py-3 text-right">Actions</th>
          </tr>
        </thead>
        <tbody>
          {testimonials.map((t) => (
            <tr key={t.id} className="border-t border-navy-50">
              <td className="px-5 py-3.5">
                <div className="flex items-center gap-2.5">
                  <div className="relative h-9 w-9 shrink-0 overflow-hidden rounded-full">
                    <Image src={t.photo} alt={t.name} fill sizes="36px" className="object-cover" />
                  </div>
                  <div>
                    <p className="font-medium text-navy-900">{t.name}</p>
                    <p className="text-xs text-muted-foreground">{t.role}</p>
                  </div>
                </div>
              </td>
              <td className="max-w-xs px-5 py-3.5 text-muted-foreground">
                <p className="line-clamp-2">{t.quote}</p>
              </td>
              <td className="px-5 py-3.5">
                <div className="flex items-center gap-0.5 text-amber-500">
                  {Array.from({ length: t.rating }).map((_, i) => <Star key={i} className="h-3.5 w-3.5 fill-current" />)}
                </div>
              </td>
              <td className="px-5 py-3.5 text-muted-foreground">{t.location}</td>
              <td className="px-5 py-3.5 text-right">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => {
                    setTestimonials((prev) => prev.filter((x) => x.id !== t.id));
                    toast("Testimonial removed", t.name);
                  }}
                >
                  <Trash2 className="h-4 w-4 text-red-500" />
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
