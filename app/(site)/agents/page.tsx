import type { Metadata } from "next";
import Link from "next/link";
import { Star } from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { agents } from "@/lib/data/agents";

export const metadata: Metadata = {
  title: "Our Agents",
  description: "Meet the local experts behind Peter O.U Real Estates across Lagos and Owerri.",
};

export default function AgentsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Our Team"
        title="Meet Our Agents"
        description="Dedicated local experts for every corridor — from Ikoyi to IMSU."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Agents" }]}
      />

      <section className="py-20">
        <div className="container-fluid grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {agents.map((agent) => (
            <Link
              key={agent.id}
              href={`/agents/${agent.slug}`}
              className="group rounded-2xl border border-navy-100 bg-white p-6 text-center shadow-soft transition-shadow hover:shadow-card"
            >
              <Avatar className="mx-auto h-24 w-24">
                <AvatarImage src={agent.photo} alt={agent.name} />
                <AvatarFallback>{agent.name[0]}</AvatarFallback>
              </Avatar>
              <h3 className="mt-4 font-display text-lg font-semibold text-navy-900 group-hover:text-gold-600">{agent.name}</h3>
              <p className="text-sm text-gold-600">{agent.title}</p>
              <div className="mt-2 flex items-center justify-center gap-1 text-xs text-amber-500">
                <Star className="h-3.5 w-3.5 fill-current" /> {agent.rating} ({agent.reviewsCount})
              </div>
              <div className="mt-4 flex flex-wrap justify-center gap-1.5">
                {agent.specialties.slice(0, 2).map((s) => (
                  <Badge key={s} variant="soft">{s}</Badge>
                ))}
              </div>
              <p className="mt-4 text-xs text-muted-foreground">{agent.regions.join(" · ")}</p>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
