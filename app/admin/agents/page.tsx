"use client";

import Image from "next/image";
import { Mail, Phone, Star, Trash2 } from "lucide-react";
import { agents as seedAgents } from "@/lib/data/agents";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import * as React from "react";
import { useToast } from "@/components/ui/toast";

export default function AdminAgentsPage() {
  const [agents, setAgents] = React.useState(seedAgents);
  const { toast } = useToast();

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {agents.map((agent) => (
        <div key={agent.id} className="rounded-2xl border border-navy-100 bg-white p-5 shadow-soft">
          <div className="flex items-start gap-3">
            <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full">
              <Image src={agent.photo} alt={agent.name} fill sizes="56px" className="object-cover" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate font-display text-sm font-semibold text-navy-900">{agent.name}</p>
              <p className="text-xs text-gold-600">{agent.title}</p>
              <div className="mt-1 flex items-center gap-1 text-xs text-amber-500">
                <Star className="h-3 w-3 fill-current" /> {agent.rating} ({agent.reviewsCount})
              </div>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => {
                setAgents((prev) => prev.filter((a) => a.id !== agent.id));
                toast("Agent removed", agent.name);
              }}
            >
              <Trash2 className="h-4 w-4 text-red-500" />
            </Button>
          </div>
          <div className="mt-4 space-y-1.5 text-xs text-muted-foreground">
            <p className="flex items-center gap-1.5"><Phone className="h-3.5 w-3.5" /> {agent.phone}</p>
            <p className="flex items-center gap-1.5"><Mail className="h-3.5 w-3.5" /> {agent.email}</p>
          </div>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {agent.regions.map((r) => (
              <Badge key={r} variant="soft">{r}</Badge>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
