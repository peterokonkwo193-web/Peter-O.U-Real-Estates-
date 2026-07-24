"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Menu,
  Heart,
  Scale,
  ChevronDown,
  Search,
  PhoneCall,
} from "lucide-react";
import { Logo } from "@/components/logo";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import { useFavorites } from "@/lib/hooks/use-favorites";
import { useCompare } from "@/lib/hooks/use-compare";

const NAV_LINKS: { label: string; href: string; children?: { label: string; href: string }[] }[] = [
  {
    label: "Listings",
    href: "/listings",
    children: [
      { label: "All Properties", href: "/listings" },
      { label: "For Sale", href: "/listings?purpose=For+Sale" },
      { label: "For Rent", href: "/listings?purpose=For+Rent" },
      { label: "Land", href: "/listings?category=Land" },
      { label: "Commercial", href: "/listings?category=Commercial" },
    ],
  },
  {
    label: "Neighborhoods",
    href: "/neighborhoods",
  },
  {
    label: "Investment Guide",
    href: "/investment-guide",
  },
  {
    label: "Agents",
    href: "/agents",
  },
  {
    label: "About",
    href: "/about",
  },
  {
    label: "Services",
    href: "/services",
  },
  {
    label: "Blog",
    href: "/blog",
  },
  {
    label: "Contact",
    href: "/contact",
  },
];

export function Header() {
  const [scrolled, setScrolled] = React.useState(false);
  const [openDropdown, setOpenDropdown] = React.useState<string | null>(null);
  const pathname = usePathname();
  const { favorites } = useFavorites();
  const { compareIds } = useCompare();

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-40 w-full transition-all duration-300",
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-soft border-b border-navy-100/70"
          : "bg-white/0 border-b border-transparent"
      )}
    >
      <div className="hidden items-center justify-between bg-navy-950 px-5 py-2 text-xs text-white/70 lg:flex">
        <div className="container-fluid flex items-center justify-between">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1.5">
              <PhoneCall className="h-3.5 w-3.5 text-gold-400" /> +234 801 234 5678
            </span>
            <span>Lagos &amp; Owerri, Nigeria</span>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/agents" className="hover:text-gold-300 transition-colors">
              Meet Our Agents
            </Link>
            <Link href="/book-inspection" className="hover:text-gold-300 transition-colors">
              Book an Inspection
            </Link>
          </div>
        </div>
      </div>

      <div className="container-fluid flex h-20 items-center justify-between gap-4">
        <Link href="/" className="shrink-0">
          <Logo />
        </Link>

        <nav className="hidden items-center gap-1 xl:flex">
          {NAV_LINKS.map((link) => (
            <div
              key={link.label}
              className="relative"
              onMouseEnter={() => link.children && setOpenDropdown(link.label)}
              onMouseLeave={() => link.children && setOpenDropdown(null)}
            >
              <Link
                href={link.href}
                className={cn(
                  "flex items-center gap-1 rounded-full px-4 py-2 text-sm font-medium text-navy-700 transition-colors hover:bg-navy-50 hover:text-navy-950",
                  pathname === link.href && "bg-navy-50 text-navy-950"
                )}
              >
                {link.label}
                {link.children && <ChevronDown className="h-3.5 w-3.5" />}
              </Link>
              <AnimatePresence>
                {link.children && openDropdown === link.label && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.15 }}
                    className="absolute left-0 top-full z-50 mt-1 w-56 overflow-hidden rounded-2xl border border-navy-100 bg-white p-2 shadow-lift"
                  >
                    {link.children.map((child) => (
                      <Link
                        key={child.label}
                        href={child.href}
                        className="block rounded-xl px-3 py-2.5 text-sm text-navy-700 transition-colors hover:bg-gold-50 hover:text-navy-950"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link href="/listings" className="hidden md:block" aria-label="Search properties">
            <Button variant="ghost" size="icon">
              <Search className="h-[18px] w-[18px]" />
            </Button>
          </Link>
          <Link href="/compare" className="relative hidden md:block" aria-label="Compare properties">
            <Button variant="ghost" size="icon">
              <Scale className="h-[18px] w-[18px]" />
            </Button>
            {compareIds.length > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-gold-500 px-1 text-[0.6rem] font-bold text-white">
                {compareIds.length}
              </span>
            )}
          </Link>
          <Link href="/saved" className="relative hidden md:block" aria-label="Saved properties">
            <Button variant="ghost" size="icon">
              <Heart className="h-[18px] w-[18px]" />
            </Button>
            {favorites.length > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-gold-500 px-1 text-[0.6rem] font-bold text-white">
                {favorites.length}
              </span>
            )}
          </Link>

          <div className="hidden items-center gap-2 lg:flex">
            <Button variant="ghost" size="sm" asChild>
              <Link href="/login">Sign In</Link>
            </Button>
            <Button variant="gold" size="sm" asChild>
              <Link href="/listings">Browse Properties</Link>
            </Button>
          </div>

          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="xl:hidden">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[85vw] sm:w-96">
              <SheetHeader>
                <SheetTitle>
                  <Logo tagline={false} />
                </SheetTitle>
              </SheetHeader>
              <nav className="mt-6 flex flex-col gap-1">
                {NAV_LINKS.map((link) => (
                  <div key={link.label}>
                    <Link
                      href={link.href}
                      className="block rounded-xl px-3 py-3 text-base font-medium text-navy-800 hover:bg-navy-50"
                    >
                      {link.label}
                    </Link>
                    {link.children && (
                      <div className="ml-3 flex flex-col border-l border-navy-100 pl-3">
                        {link.children.map((c) => (
                          <Link
                            key={c.label}
                            href={c.href}
                            className="rounded-lg px-3 py-2 text-sm text-muted-foreground hover:bg-navy-50 hover:text-navy-900"
                          >
                            {c.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
                <div className="mt-4 flex flex-col gap-2 border-t border-navy-100 pt-4">
                  <Link href="/saved" className="rounded-xl px-3 py-3 text-base font-medium text-navy-800 hover:bg-navy-50">
                    Saved Properties ({favorites.length})
                  </Link>
                  <Link href="/compare" className="rounded-xl px-3 py-3 text-base font-medium text-navy-800 hover:bg-navy-50">
                    Compare ({compareIds.length})
                  </Link>
                  <Button variant="outline" asChild>
                    <Link href="/login">Sign In</Link>
                  </Button>
                  <Button variant="gold" asChild>
                    <Link href="/register">Create Account</Link>
                  </Button>
                </div>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
