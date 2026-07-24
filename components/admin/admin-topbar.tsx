"use client";

import { usePathname } from "next/navigation";
import { Bell } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { portrait } from "@/lib/data/images";

const TITLES: Record<string, string> = {
  "/admin": "Dashboard Overview",
  "/admin/properties": "Manage Properties",
  "/admin/properties/new": "Add New Property",
  "/admin/agents": "Manage Agents",
  "/admin/testimonials": "Manage Testimonials",
  "/admin/blog": "Manage Blog Posts",
  "/admin/inquiries": "Client Inquiries",
  "/admin/analytics": "Analytics",
};

export function AdminTopbar() {
  const pathname = usePathname();
  const title = TITLES[pathname] ?? "Admin";

  return (
    <header className="flex h-16 items-center justify-between border-b border-navy-100 bg-white px-6">
      <h1 className="font-display text-lg font-semibold text-navy-900">{title}</h1>
      <div className="flex items-center gap-4">
        <button className="relative text-navy-500 hover:text-navy-900" aria-label="Notifications">
          <Bell className="h-5 w-5" />
          <span className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-gold-500" />
        </button>
        <div className="flex items-center gap-2.5">
          <Avatar className="h-9 w-9">
            <AvatarImage src={portrait("men", 32)} alt="Admin" />
            <AvatarFallback>PO</AvatarFallback>
          </Avatar>
          <div className="hidden text-xs sm:block">
            <p className="font-semibold text-navy-900">Peter Okonkwo</p>
            <p className="text-muted-foreground">Administrator</p>
          </div>
        </div>
      </div>
    </header>
  );
}
