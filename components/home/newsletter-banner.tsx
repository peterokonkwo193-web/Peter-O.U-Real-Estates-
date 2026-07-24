"use client";

import { Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/components/ui/toast";

export function NewsletterBanner() {
  const { toast } = useToast();

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    toast("You're subscribed!", "Look out for our next market update.");
    e.currentTarget.reset();
  }

  return (
    <section className="py-16">
      <div className="container-fluid">
        <div className="gold-gradient relative overflow-hidden rounded-3xl px-8 py-14 text-center shadow-gold sm:px-16">
          <div className="pointer-events-none absolute inset-0 bg-noise opacity-30" />
          <Mail className="relative mx-auto h-9 w-9 text-navy-950/70" />
          <h2 className="relative mt-4 font-display text-2xl font-bold text-navy-950 sm:text-3xl">
            Never Miss a New Listing
          </h2>
          <p className="relative mx-auto mt-3 max-w-xl text-sm text-navy-900/70">
            Join 12,000+ subscribers getting early access to new luxury listings, price
            drops, and market insights across Lagos and Owerri.
          </p>
          <form
            onSubmit={handleSubmit}
            className="relative mx-auto mt-7 flex max-w-md flex-col gap-3 sm:flex-row"
          >
            <Input
              type="email"
              required
              placeholder="you@example.com"
              className="border-navy-900/10 bg-white/90"
            />
            <Button type="submit" variant="default" className="shrink-0">
              Subscribe Free
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
}
