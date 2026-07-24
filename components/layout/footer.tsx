"use client";

import Link from "next/link";
import { Facebook, Instagram, Linkedin, Mail, MapPin, PhoneCall, Twitter } from "lucide-react";
import { Logo } from "@/components/logo";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/toast";

const columns = [
  {
    title: "Explore",
    links: [
      { label: "All Listings", href: "/listings" },
      { label: "Neighborhood Guide", href: "/neighborhoods" },
      { label: "Investment Guide", href: "/investment-guide" },
      { label: "New Developments", href: "/listings?status=Coming+Soon" },
      { label: "Compare Properties", href: "/compare" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Our Services", href: "/services" },
      { label: "Meet Our Agents", href: "/agents" },
      { label: "Blog", href: "/blog" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Account",
    links: [
      { label: "Sign In", href: "/login" },
      { label: "Create Account", href: "/register" },
      { label: "Saved Properties", href: "/saved" },
      { label: "Book Inspection", href: "/book-inspection" },
      { label: "FAQ", href: "/faq" },
    ],
  },
];

export function Footer() {
  const { toast } = useToast();

  function handleNewsletterSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    toast("Subscribed!", "You'll now receive our newest luxury listings by email.");
    e.currentTarget.reset();
  }

  return (
    <footer className="navy-gradient bg-noise text-white/80">
      <div className="container-fluid py-16">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr_1.2fr]">
          <div>
            <Logo variant="light" />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/60">
              Connecting discerning buyers, tenants, and investors with verified luxury
              properties across Lagos and Owerri since 2011.
            </p>
            <div className="mt-6 space-y-2.5 text-sm">
              <div className="flex items-center gap-2.5 text-white/70">
                <MapPin className="h-4 w-4 text-gold-400 shrink-0" />
                12b Kofo Abayomi Street, Victoria Island, Lagos
              </div>
              <div className="flex items-center gap-2.5 text-white/70">
                <PhoneCall className="h-4 w-4 text-gold-400 shrink-0" />
                +234 801 234 5678
              </div>
              <div className="flex items-center gap-2.5 text-white/70">
                <Mail className="h-4 w-4 text-gold-400 shrink-0" />
                hello@peterourealestates.com
              </div>
            </div>
            <div className="mt-6 flex items-center gap-2">
              {[Facebook, Instagram, Twitter, Linkedin].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  aria-label="Social link"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white/70 transition-colors hover:border-gold-400 hover:text-gold-400"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-white">
                {col.title}
              </h4>
              <ul className="mt-5 space-y-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className="text-sm text-white/60 transition-colors hover:text-gold-300">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-white">
              Stay Updated
            </h4>
            <p className="mt-5 text-sm text-white/60">
              Get new luxury listings and market insights in your inbox monthly.
            </p>
            <form onSubmit={handleNewsletterSubmit} className="mt-4 flex flex-col gap-2">
              <Input
                type="email"
                required
                placeholder="Your email address"
                className="border-white/15 bg-white/5 text-white placeholder:text-white/40 focus-visible:border-gold-400"
              />
              <Button type="submit" variant="gold">
                Subscribe
              </Button>
            </form>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-white/50 sm:flex-row">
          <p>© {new Date().getFullYear()} Peter O.U Real Estates. All rights reserved. Support Your Dream.</p>
          <div className="flex items-center gap-6">
            <Link href="#" className="hover:text-gold-300">Privacy Policy</Link>
            <Link href="#" className="hover:text-gold-300">Terms of Service</Link>
            <Link href="/admin" className="hover:text-gold-300">Admin</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
