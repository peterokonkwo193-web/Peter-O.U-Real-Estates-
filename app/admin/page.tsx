import Link from "next/link";
import {
  ArrowUpRight,
  Building2,
  MessageSquareText,
  Plus,
  ShieldCheck,
  Star,
  TrendingUp,
  Users,
} from "lucide-react";
import { properties } from "@/lib/data/properties";
import { agents } from "@/lib/data/agents";
import { testimonials } from "@/lib/data/testimonials";
import { formatNaira } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default function AdminDashboardPage() {
  const totalValue = properties.reduce((sum, p) => sum + p.price, 0);
  const featuredCount = properties.filter((p) => p.featured).length;
  const availableCount = properties.filter((p) => p.status === "Available").length;

  const stats = [
    { label: "Total Listings", value: properties.length, icon: Building2, sub: `${availableCount} available` },
    { label: "Portfolio Value", value: formatNaira(totalValue, { compact: true }), icon: TrendingUp, sub: "Combined asking price" },
    { label: "Active Agents", value: agents.length, icon: Users, sub: "Across Lagos & Owerri" },
    { label: "Featured Listings", value: featuredCount, icon: ShieldCheck, sub: "Shown on homepage" },
  ];

  const recentProperties = [...properties]
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 6);

  return (
    <div className="space-y-8">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className="rounded-2xl border border-navy-100 bg-white p-5 shadow-soft">
            <div className="flex items-center justify-between">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gold-50 text-gold-600">
                <stat.icon className="h-5 w-5" />
              </div>
            </div>
            <p className="mt-4 font-display text-2xl font-bold text-navy-950">{stat.value}</p>
            <p className="text-sm text-muted-foreground">{stat.label}</p>
            <p className="mt-1 text-xs text-navy-400">{stat.sub}</p>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap gap-3">
        <Button asChild variant="gold">
          <Link href="/admin/properties/new"><Plus className="h-4 w-4" /> Add New Property</Link>
        </Button>
        <Button asChild variant="outline">
          <Link href="/admin/inquiries"><MessageSquareText className="h-4 w-4" /> View Inquiries</Link>
        </Button>
        <Button asChild variant="outline">
          <Link href="/admin/testimonials"><Star className="h-4 w-4" /> Manage Testimonials</Link>
        </Button>
      </div>

      <div className="rounded-2xl border border-navy-100 bg-white shadow-soft">
        <div className="flex items-center justify-between border-b border-navy-100 p-5">
          <h2 className="font-display text-base font-semibold text-navy-900">Recently Added Properties</h2>
          <Link href="/admin/properties" className="flex items-center gap-1 text-sm font-semibold text-navy-900 hover:text-gold-600">
            View all <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="bg-navy-50/50 text-xs uppercase tracking-wide text-muted-foreground">
              <tr>
                <th className="px-5 py-3">Title</th>
                <th className="px-5 py-3">Location</th>
                <th className="px-5 py-3">Price</th>
                <th className="px-5 py-3">Status</th>
              </tr>
            </thead>
            <tbody>
              {recentProperties.map((p) => (
                <tr key={p.id} className="border-t border-navy-50">
                  <td className="max-w-xs truncate px-5 py-3.5 font-medium text-navy-900">{p.title}</td>
                  <td className="px-5 py-3.5 text-muted-foreground">{p.neighborhood}, {p.city}</td>
                  <td className="px-5 py-3.5 text-navy-800">{formatNaira(p.price, { compact: true })}</td>
                  <td className="px-5 py-3.5">
                    <Badge variant={p.status === "Available" ? "success" : "soft"}>{p.status}</Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="rounded-2xl border border-gold-200 bg-gold-50/60 p-5 text-sm text-navy-800">
        <p className="font-semibold">Demo mode</p>
        <p className="mt-1 text-navy-700">
          This dashboard reads from the seed data in <code className="rounded bg-white px-1.5 py-0.5">lib/data</code>.
          Connect the Prisma schema in <code className="rounded bg-white px-1.5 py-0.5">prisma/schema.prisma</code> to a
          Postgres database to persist real edits.
        </p>
      </div>
    </div>
  );
}
