import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Globe, Mail, MessageCircle, Phone, Star } from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { SectionHeading } from "@/components/shared/section-heading";
import { PropertyCard } from "@/components/property/property-card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { agents, getAgentBySlug } from "@/lib/data/agents";
import { properties } from "@/lib/data/properties";

export function generateStaticParams() {
  return agents.map((a) => ({ slug: a.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const agent = getAgentBySlug(params.slug);
  if (!agent) return {};
  return { title: agent.name, description: agent.bio };
}

export default function AgentProfilePage({ params }: { params: { slug: string } }) {
  const agent = getAgentBySlug(params.slug);
  if (!agent) notFound();

  const listings = properties.filter((p) => p.agentId === agent.id);

  return (
    <>
      <PageHeader
        title={agent.name}
        description={agent.title}
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Agents", href: "/agents" }, { label: agent.name }]}
      />

      <section className="py-16">
        <div className="container-fluid grid gap-10 lg:grid-cols-[320px_1fr]">
          <aside className="space-y-5">
            <div className="rounded-2xl border border-navy-100 bg-white p-6 text-center shadow-soft">
              <Avatar className="mx-auto h-28 w-28">
                <AvatarImage src={agent.photo} alt={agent.name} />
                <AvatarFallback>{agent.name[0]}</AvatarFallback>
              </Avatar>
              <h2 className="mt-4 font-display text-lg font-semibold text-navy-900">{agent.name}</h2>
              <p className="text-sm text-gold-600">{agent.title}</p>
              <div className="mt-2 flex items-center justify-center gap-1 text-sm text-amber-500">
                <Star className="h-4 w-4 fill-current" /> {agent.rating}
                <span className="text-muted-foreground">({agent.reviewsCount} reviews)</span>
              </div>

              <div className="mt-6 grid gap-2">
                <Button variant="gold" asChild>
                  <a href={`https://wa.me/${agent.whatsapp}`} target="_blank" rel="noopener noreferrer">
                    <MessageCircle className="h-4 w-4" /> WhatsApp
                  </a>
                </Button>
                <Button variant="outline" asChild>
                  <a href={`tel:${agent.phone}`}>
                    <Phone className="h-4 w-4" /> {agent.phone}
                  </a>
                </Button>
                <Button variant="ghost" asChild>
                  <a href={`mailto:${agent.email}`}>
                    <Mail className="h-4 w-4" /> {agent.email}
                  </a>
                </Button>
              </div>
            </div>

            <div className="rounded-2xl border border-navy-100 bg-white p-6 shadow-soft">
              <h3 className="font-display text-sm font-semibold text-navy-900">At a Glance</h3>
              <dl className="mt-3 space-y-2.5 text-sm">
                <div className="flex justify-between">
                  <dt className="text-muted-foreground">Experience</dt>
                  <dd className="font-medium text-navy-800">{agent.yearsExperience} years</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-muted-foreground">Listings Closed</dt>
                  <dd className="font-medium text-navy-800">{agent.listingsClosed}</dd>
                </div>
                <div className="flex items-start justify-between gap-3">
                  <dt className="flex items-center gap-1.5 text-muted-foreground"><Globe className="h-3.5 w-3.5" /> Languages</dt>
                  <dd className="text-right font-medium text-navy-800">{agent.languages.join(", ")}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-muted-foreground">Regions</dt>
                  <dd className="font-medium text-navy-800">{agent.regions.join(", ")}</dd>
                </div>
              </dl>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {agent.specialties.map((s) => (
                  <Badge key={s} variant="soft">{s}</Badge>
                ))}
              </div>
            </div>
          </aside>

          <div>
            <h2 className="font-display text-xl font-bold text-navy-950">About {agent.name.split(" ")[0]}</h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">{agent.bio}</p>

            {listings.length > 0 && (
              <div className="mt-12">
                <SectionHeading title={`Listings by ${agent.name}`} />
                <div className="mt-6 grid gap-6 sm:grid-cols-2">
                  {listings.map((property, i) => (
                    <PropertyCard key={property.id} property={property} index={i} />
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
