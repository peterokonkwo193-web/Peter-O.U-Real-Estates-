"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { Edit2, Plus, Search, Star, Trash2 } from "lucide-react";
import { properties as seedProperties } from "@/lib/data/properties";
import { Property, PropertyStatus } from "@/lib/types";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { formatNaira } from "@/lib/utils";
import { useToast } from "@/components/ui/toast";

const STATUS_OPTIONS: PropertyStatus[] = ["Available", "Sold", "Rented", "Under Offer", "Coming Soon"];

export default function AdminPropertiesPage() {
  const { toast } = useToast();
  const [items, setItems] = React.useState<Property[]>(seedProperties);
  const [query, setQuery] = React.useState("");
  const [statusFilter, setStatusFilter] = React.useState<string>("all");
  const [editing, setEditing] = React.useState<Property | null>(null);

  const filtered = items.filter((p) => {
    const matchesQuery = p.title.toLowerCase().includes(query.toLowerCase());
    const matchesStatus = statusFilter === "all" || p.status === statusFilter;
    return matchesQuery && matchesStatus;
  });

  function toggleFeatured(id: string) {
    setItems((prev) => prev.map((p) => (p.id === id ? { ...p, featured: !p.featured } : p)));
  }

  function updateStatus(id: string, status: PropertyStatus) {
    setItems((prev) => prev.map((p) => (p.id === id ? { ...p, status } : p)));
  }

  function deleteProperty(id: string) {
    setItems((prev) => prev.filter((p) => p.id !== id));
    toast("Property deleted", "Removed from this session's listing table.");
  }

  function saveEdit(updated: Property) {
    setItems((prev) => prev.map((p) => (p.id === updated.id ? updated : p)));
    setEditing(null);
    toast("Property updated", updated.title);
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:max-w-xs">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-navy-400" />
          <Input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search properties…" className="pl-10" />
        </div>
        <div className="flex items-center gap-2">
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-44"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Statuses</SelectItem>
              {STATUS_OPTIONS.map((s) => (
                <SelectItem key={s} value={s}>{s}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Button variant="gold" asChild>
            <Link href="/admin/properties/new"><Plus className="h-4 w-4" /> Add Property</Link>
          </Button>
        </div>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-navy-100 bg-white shadow-soft">
        <table className="w-full min-w-[860px] text-left text-sm">
          <thead className="bg-navy-50/50 text-xs uppercase tracking-wide text-muted-foreground">
            <tr>
              <th className="px-5 py-3">Property</th>
              <th className="px-5 py-3">Price</th>
              <th className="px-5 py-3">Status</th>
              <th className="px-5 py-3">Featured</th>
              <th className="px-5 py-3">Views</th>
              <th className="px-5 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((p) => (
              <tr key={p.id} className="border-t border-navy-50">
                <td className="px-5 py-3">
                  <div className="flex items-center gap-3">
                    <div className="relative h-12 w-14 shrink-0 overflow-hidden rounded-lg">
                      <Image src={p.images[0]?.url} alt={p.title} fill sizes="56px" className="object-cover" />
                    </div>
                    <div className="min-w-0">
                      <p className="truncate font-medium text-navy-900">{p.title}</p>
                      <p className="text-xs text-muted-foreground">{p.neighborhood}, {p.city}</p>
                    </div>
                  </div>
                </td>
                <td className="px-5 py-3 text-navy-800">{formatNaira(p.price, { compact: true })}</td>
                <td className="px-5 py-3">
                  <Select value={p.status} onValueChange={(v) => updateStatus(p.id, v as PropertyStatus)}>
                    <SelectTrigger className="h-8 w-36 text-xs"><SelectValue /></SelectTrigger>
                    <SelectContent>
                      {STATUS_OPTIONS.map((s) => (
                        <SelectItem key={s} value={s}>{s}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </td>
                <td className="px-5 py-3">
                  <button onClick={() => toggleFeatured(p.id)} aria-label="Toggle featured">
                    <Star className={`h-5 w-5 ${p.featured ? "fill-gold-500 text-gold-500" : "text-navy-200"}`} />
                  </button>
                </td>
                <td className="px-5 py-3 text-muted-foreground">{p.views.toLocaleString()}</td>
                <td className="px-5 py-3">
                  <div className="flex items-center justify-end gap-1.5">
                    <Button variant="ghost" size="icon" onClick={() => setEditing(p)} aria-label="Edit">
                      <Edit2 className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon" onClick={() => deleteProperty(p.id)} aria-label="Delete">
                      <Trash2 className="h-4 w-4 text-red-500" />
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={6} className="px-5 py-10 text-center text-muted-foreground">
                  No properties match your search.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <Dialog open={!!editing} onOpenChange={(open) => !open && setEditing(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Property</DialogTitle>
          </DialogHeader>
          {editing && (
            <form
              className="space-y-4"
              onSubmit={(e) => {
                e.preventDefault();
                saveEdit(editing);
              }}
            >
              <div>
                <Label htmlFor="edit-title">Title</Label>
                <Input
                  id="edit-title"
                  className="mt-1.5"
                  value={editing.title}
                  onChange={(e) => setEditing({ ...editing, title: e.target.value })}
                />
              </div>
              <div>
                <Label htmlFor="edit-price">Price (₦)</Label>
                <Input
                  id="edit-price"
                  type="number"
                  className="mt-1.5"
                  value={editing.price}
                  onChange={(e) => setEditing({ ...editing, price: Number(e.target.value) })}
                />
              </div>
              <div className="flex items-center justify-between rounded-xl border border-navy-100 px-4 py-3">
                <Label htmlFor="edit-featured" className="cursor-pointer">Featured Listing</Label>
                <input
                  id="edit-featured"
                  type="checkbox"
                  className="h-4 w-4"
                  checked={editing.featured}
                  onChange={(e) => setEditing({ ...editing, featured: e.target.checked })}
                />
              </div>
              <Button type="submit" variant="gold" className="w-full">Save Changes</Button>
            </form>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
