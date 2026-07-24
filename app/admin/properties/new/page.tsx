"use client";

import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Loader2, Save, UploadCloud } from "lucide-react";
import { Input, Textarea } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/components/ui/toast";
import { PROPERTY_TYPES } from "@/components/property/filters-panel";
import { neighborhoods } from "@/lib/data/neighborhoods";
import { agents } from "@/lib/data/agents";

const schema = z.object({
  title: z.string().min(5, "Title should be at least 5 characters"),
  type: z.string().min(1, "Select a property type"),
  purpose: z.string().min(1, "Select a purpose"),
  price: z.coerce.number().positive("Enter a valid price"),
  neighborhood: z.string().min(1, "Select a neighborhood"),
  bedrooms: z.coerce.number().min(0).default(0),
  bathrooms: z.coerce.number().min(0).default(0),
  sizeSqm: z.coerce.number().min(0).default(0),
  agentId: z.string().min(1, "Assign an agent"),
  description: z.string().min(20, "Description should be at least 20 characters"),
});

type FormValues = z.infer<typeof schema>;

export default function NewPropertyPage() {
  const router = useRouter();
  const { toast } = useToast();
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  async function onSubmit(values: FormValues) {
    await fetch("/api/properties", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(values),
    });
    toast("Property submitted", "Connect a database to persist new listings permanently.");
    router.push("/admin/properties");
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="mx-auto max-w-3xl space-y-8">
      <div className="rounded-2xl border border-navy-100 bg-white p-6 shadow-soft">
        <h2 className="font-display text-base font-semibold text-navy-900">Basic Information</h2>
        <div className="mt-4 space-y-4">
          <div>
            <Label htmlFor="title">Property Title</Label>
            <Input id="title" className="mt-1.5" placeholder="e.g. 4-Bedroom Duplex, Lekki Phase 1" {...register("title")} />
            {errors.title && <p className="mt-1 text-xs text-red-500">{errors.title.message}</p>}
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <Label>Property Type</Label>
              <Select onValueChange={(v) => setValue("type", v, { shouldValidate: true })}>
                <SelectTrigger className="mt-1.5"><SelectValue placeholder="Select type" /></SelectTrigger>
                <SelectContent>
                  {PROPERTY_TYPES.map((t) => (
                    <SelectItem key={t} value={t}>{t}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.type && <p className="mt-1 text-xs text-red-500">{errors.type.message}</p>}
            </div>
            <div>
              <Label>Purpose</Label>
              <Select onValueChange={(v) => setValue("purpose", v, { shouldValidate: true })}>
                <SelectTrigger className="mt-1.5"><SelectValue placeholder="For Sale / For Rent" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="For Sale">For Sale</SelectItem>
                  <SelectItem value="For Rent">For Rent</SelectItem>
                  <SelectItem value="Short Let">Short Let</SelectItem>
                </SelectContent>
              </Select>
              {errors.purpose && <p className="mt-1 text-xs text-red-500">{errors.purpose.message}</p>}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <Label htmlFor="price">Price (₦)</Label>
              <Input id="price" type="number" className="mt-1.5" placeholder="50000000" {...register("price")} />
              {errors.price && <p className="mt-1 text-xs text-red-500">{errors.price.message}</p>}
            </div>
            <div>
              <Label>Neighborhood</Label>
              <Select onValueChange={(v) => setValue("neighborhood", v, { shouldValidate: true })}>
                <SelectTrigger className="mt-1.5"><SelectValue placeholder="Select neighborhood" /></SelectTrigger>
                <SelectContent>
                  {neighborhoods.map((n) => (
                    <SelectItem key={n.slug} value={n.name}>{n.name}, {n.city}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.neighborhood && <p className="mt-1 text-xs text-red-500">{errors.neighborhood.message}</p>}
            </div>
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-navy-100 bg-white p-6 shadow-soft">
        <h2 className="font-display text-base font-semibold text-navy-900">Specifications</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          <div>
            <Label htmlFor="bedrooms">Bedrooms</Label>
            <Input id="bedrooms" type="number" className="mt-1.5" defaultValue={0} {...register("bedrooms")} />
          </div>
          <div>
            <Label htmlFor="bathrooms">Bathrooms</Label>
            <Input id="bathrooms" type="number" className="mt-1.5" defaultValue={0} {...register("bathrooms")} />
          </div>
          <div>
            <Label htmlFor="sizeSqm">Size (sqm)</Label>
            <Input id="sizeSqm" type="number" className="mt-1.5" defaultValue={0} {...register("sizeSqm")} />
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-navy-100 bg-white p-6 shadow-soft">
        <h2 className="font-display text-base font-semibold text-navy-900">Description</h2>
        <Textarea className="mt-4" rows={5} placeholder="Describe the property, its features, and what makes it stand out…" {...register("description")} />
        {errors.description && <p className="mt-1 text-xs text-red-500">{errors.description.message}</p>}
      </div>

      <div className="rounded-2xl border border-navy-100 bg-white p-6 shadow-soft">
        <h2 className="font-display text-base font-semibold text-navy-900">Assign Agent</h2>
        <Select onValueChange={(v) => setValue("agentId", v, { shouldValidate: true })}>
          <SelectTrigger className="mt-4"><SelectValue placeholder="Select an agent" /></SelectTrigger>
          <SelectContent>
            {agents.map((a) => (
              <SelectItem key={a.id} value={a.id}>{a.name} — {a.title}</SelectItem>
            ))}
          </SelectContent>
        </Select>
        {errors.agentId && <p className="mt-1 text-xs text-red-500">{errors.agentId.message}</p>}
      </div>

      <div className="rounded-2xl border border-dashed border-navy-200 bg-navy-50/40 p-6 text-center">
        <UploadCloud className="mx-auto h-8 w-8 text-navy-300" />
        <p className="mt-2 text-sm font-medium text-navy-700">Upload Property Images</p>
        <p className="mt-1 text-xs text-muted-foreground">Connect Cloudinary to enable image uploads. Drag & drop wired, storage pending.</p>
      </div>

      <div className="flex justify-end gap-3">
        <Button type="submit" variant="gold" size="lg" disabled={isSubmitting}>
          {isSubmitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
          Publish Property
        </Button>
      </div>
    </form>
  );
}
