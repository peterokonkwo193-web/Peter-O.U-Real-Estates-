"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BarChart3,
  Building2,
  LayoutDashboard,
  MessageSquareText,
  Newspaper,
  Star,
  Users,
  ExternalLink,
} from "lucide-react";
import { Logo } from "@/components/logo";
import { cn } from "@/lib/utils";

const NAV = [
  { label: "Dashboard", href: "/admin", icon: LayoutDashboard },
  { label: "Properties", href: "/admin/properties", icon: Building2 },
  { label: "Agents", href: "/admin/agents", icon: Users },
  { label: "Testimonials", href: "/admin/testimonials", icon: Star },
  { label: "Blog Posts", href: "/admin/blog", icon: Newspaper },
  { label: "Inquiries", href: "/admin/inquiries", icon: MessageSquareText },
  { label: "Analytics", href: "/admin/analytics", icon: BarChart3 },
];

export function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden w-64 shrink-0 flex-col border-r border-white/10 bg-navy-950 text-white lg:flex">
      <div className="border-b border-white/10 px-6 py-6">
        <Logo variant="light" tagline={false} />
        <span className="mt-2 block text-[0.65rem] font-semibold uppercase tracking-wider text-gold-400">
          Admin Dashboard
        </span>
      </div>
      <nav className="flex-1 space-y-1 p-4">
        {NAV.map((item) => {
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors",
                active ? "bg-gold-500/15 text-gold-300" : "text-white/70 hover:bg-white/5 hover:text-white"
              )}
            >
              <item.icon className="h-[18px] w-[18px]" />
              {item.label}
            </Link>
          );
        })}
      </nav>
      <div className="border-t border-white/10 p-4">
        <Link href="/" className="flex items-center gap-2 rounded-xl px-3.5 py-2.5 text-sm font-medium text-white/70 hover:bg-white/5 hover:text-white">
          <ExternalLink className="h-4 w-4" /> View Live Site
        </Link>
      </div>
    </aside>
  );
}
