"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CalendarCheck2, Loader2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/toast";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const TIME_SLOTS = ["9:00 AM", "11:00 AM", "1:00 PM", "3:00 PM", "5:00 PM"];

const schema = z.object({
  name: z.string().min(2, "Please enter your full name"),
  email: z.string().email("Enter a valid email address"),
  phone: z.string().min(7, "Enter a valid phone number"),
  date: z.string().min(1, "Choose an inspection date"),
  time: z.string().min(1, "Choose a preferred time"),
});

type FormValues = z.infer<typeof schema>;

export function InspectionWidget({
  propertyId,
  propertyTitle,
}: {
  propertyId?: string;
  propertyTitle?: string;
}) {
  const { toast } = useToast();
  const [submitted, setSubmitted] = React.useState(false);
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  const time = watch("time");

  async function onSubmit(values: FormValues) {
    try {
      await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...values,
          propertyId,
          type: "Inspection Booking",
          message: `Requested inspection${propertyTitle ? ` for "${propertyTitle}"` : ""} on ${values.date} at ${values.time}.`,
        }),
      });
      setSubmitted(true);
      toast("Inspection requested", "We'll confirm your appointment by phone or WhatsApp within 24 hours.");
    } catch {
      toast("Something went wrong", "Please try again or contact us directly.");
    }
  }

  if (submitted) {
    return (
      <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-6 text-center">
        <CalendarCheck2 className="mx-auto h-8 w-8 text-emerald-600" />
        <p className="mt-2 font-display text-base font-semibold text-emerald-800">Inspection Requested</p>
        <p className="mt-1 text-sm text-emerald-700">
          A member of our team will confirm your appointment shortly.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <Label htmlFor="insp-name">Full Name</Label>
          <Input id="insp-name" className="mt-1.5" placeholder="Jane Doe" {...register("name")} />
          {errors.name && <p className="mt-1 text-xs text-red-500">{errors.name.message}</p>}
        </div>
        <div>
          <Label htmlFor="insp-phone">Phone Number</Label>
          <Input id="insp-phone" className="mt-1.5" placeholder="+234 800 000 0000" {...register("phone")} />
          {errors.phone && <p className="mt-1 text-xs text-red-500">{errors.phone.message}</p>}
        </div>
      </div>
      <div>
        <Label htmlFor="insp-email">Email Address</Label>
        <Input id="insp-email" type="email" className="mt-1.5" placeholder="jane@example.com" {...register("email")} />
        {errors.email && <p className="mt-1 text-xs text-red-500">{errors.email.message}</p>}
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <Label htmlFor="insp-date">Preferred Date</Label>
          <Input id="insp-date" type="date" className="mt-1.5" min={new Date().toISOString().split("T")[0]} {...register("date")} />
          {errors.date && <p className="mt-1 text-xs text-red-500">{errors.date.message}</p>}
        </div>
        <div>
          <Label htmlFor="insp-time">Preferred Time</Label>
          <Select value={time} onValueChange={(v) => setValue("time", v, { shouldValidate: true })}>
            <SelectTrigger className="mt-1.5">
              <SelectValue placeholder="Select a time" />
            </SelectTrigger>
            <SelectContent>
              {TIME_SLOTS.map((slot) => (
                <SelectItem key={slot} value={slot}>
                  {slot}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {errors.time && <p className="mt-1 text-xs text-red-500">{errors.time.message}</p>}
        </div>
      </div>
      <Button type="submit" variant="gold" className="w-full" disabled={isSubmitting}>
        {isSubmitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <CalendarCheck2 className="h-4 w-4" />}
        Request Inspection
      </Button>
    </form>
  );
}
