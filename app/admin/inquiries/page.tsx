"use client";

import * as React from "react";
import { useQuery } from "@tanstack/react-query";
import { Mail, MessageSquareText, Phone } from "lucide-react";
import { Inquiry } from "@/lib/types";
import { Badge } from "@/components/ui/badge";
import { formatDate } from "@/lib/utils";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function AdminInquiriesPage() {
  const { data, isLoading } = useQuery<Inquiry[]>({
    queryKey: ["inquiries"],
    queryFn: async () => {
      const res = await fetch("/api/inquiries");
      return res.json();
    },
  });
  const [overrides, setOverrides] = React.useState<Record<string, Inquiry["status"]>>({});

  const inquiries = data ?? [];

  if (isLoading) {
    return <div className="shimmer-bg h-64 rounded-2xl" />;
  }

  if (inquiries.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-navy-200 py-20 text-center">
        <MessageSquareText className="h-10 w-10 text-navy-200" />
        <p className="mt-4 font-display text-base font-semibold text-navy-900">No inquiries yet</p>
        <p className="mt-2 max-w-sm text-sm text-muted-foreground">
          Submissions from the Contact, Property Inquiry, and Book Inspection forms will appear here.
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-2xl border border-navy-100 bg-white shadow-soft">
      <table className="w-full min-w-[800px] text-left text-sm">
        <thead className="bg-navy-50/50 text-xs uppercase tracking-wide text-muted-foreground">
          <tr>
            <th className="px-5 py-3">Contact</th>
            <th className="px-5 py-3">Type</th>
            <th className="px-5 py-3">Message</th>
            <th className="px-5 py-3">Received</th>
            <th className="px-5 py-3">Status</th>
          </tr>
        </thead>
        <tbody>
          {inquiries.map((inq) => (
            <tr key={inq.id} className="border-t border-navy-50 align-top">
              <td className="px-5 py-3.5">
                <p className="font-medium text-navy-900">{inq.name}</p>
                <p className="mt-0.5 flex items-center gap-1.5 text-xs text-muted-foreground"><Mail className="h-3 w-3" /> {inq.email}</p>
                {inq.phone && <p className="mt-0.5 flex items-center gap-1.5 text-xs text-muted-foreground"><Phone className="h-3 w-3" /> {inq.phone}</p>}
              </td>
              <td className="px-5 py-3.5"><Badge variant="soft">{inq.type}</Badge></td>
              <td className="max-w-xs px-5 py-3.5 text-muted-foreground">
                <p className="line-clamp-2">{inq.message}</p>
              </td>
              <td className="px-5 py-3.5 text-muted-foreground">{formatDate(inq.createdAt)}</td>
              <td className="px-5 py-3.5">
                <Select
                  value={overrides[inq.id] ?? inq.status}
                  onValueChange={(v) => setOverrides((prev) => ({ ...prev, [inq.id]: v as Inquiry["status"] }))}
                >
                  <SelectTrigger className="h-8 w-32 text-xs">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {(["New", "Contacted", "Closed"] as const).map((s) => (
                      <SelectItem key={s} value={s}>{s}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
