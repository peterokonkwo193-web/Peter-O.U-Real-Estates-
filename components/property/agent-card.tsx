import Link from "next/link";
import { Mail, MessageCircle, Phone, Star } from "lucide-react";
import { Agent } from "@/lib/types";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";

export function AgentCard({ agent }: { agent: Agent }) {
  return (
    <div className="rounded-2xl border border-navy-100 bg-white p-6 shadow-soft">
      <div className="flex items-center gap-3">
        <Avatar className="h-14 w-14">
          <AvatarImage src={agent.photo} alt={agent.name} />
          <AvatarFallback>{agent.name[0]}</AvatarFallback>
        </Avatar>
        <div>
          <Link href={`/agents/${agent.slug}`} className="font-display text-base font-semibold text-navy-900 hover:text-gold-600">
            {agent.name}
          </Link>
          <p className="text-xs text-muted-foreground">{agent.title}</p>
          <div className="mt-1 flex items-center gap-1 text-xs text-amber-500">
            <Star className="h-3.5 w-3.5 fill-current" /> {agent.rating} ({agent.reviewsCount} reviews)
          </div>
        </div>
      </div>

      <div className="mt-5 grid gap-2">
        <Button asChild variant="gold">
          <a href={`https://wa.me/${agent.whatsapp}`} target="_blank" rel="noopener noreferrer">
            <MessageCircle className="h-4 w-4" /> Chat on WhatsApp
          </a>
        </Button>
        <Button asChild variant="outline">
          <a href={`tel:${agent.phone}`}>
            <Phone className="h-4 w-4" /> {agent.phone}
          </a>
        </Button>
        <Button asChild variant="ghost">
          <a href={`mailto:${agent.email}`}>
            <Mail className="h-4 w-4" /> Email Agent
          </a>
        </Button>
      </div>
    </div>
  );
}
