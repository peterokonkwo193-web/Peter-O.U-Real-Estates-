import type { Metadata } from "next";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { InquiryForm } from "@/components/shared/inquiry-form";
import { PropertyMapEmbed } from "@/components/property/property-map-embed";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Get in touch with Peter O.U Real Estates — Lagos and Owerri offices, phone, email, and WhatsApp.",
};

const OFFICES = [
  {
    city: "Lagos Office",
    address: "12b Kofo Abayomi Street, Victoria Island, Lagos",
    coordinates: { lat: 6.4281, lng: 3.4219 },
  },
  {
    city: "Owerri Office",
    address: "5 Wetheral Road, Owerri, Imo State",
    coordinates: { lat: 5.484, lng: 7.0351 },
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Get in Touch"
        title="We'd Love to Hear From You"
        description="Whether you're buying, renting, selling, or investing — our team responds within 24 hours."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
      />

      <section className="py-16">
        <div className="container-fluid grid gap-10 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="flex items-start gap-3 rounded-2xl border border-navy-100 bg-white p-5 shadow-soft">
                <Phone className="h-5 w-5 shrink-0 text-gold-600" />
                <div>
                  <p className="text-xs text-muted-foreground">Call Us</p>
                  <p className="text-sm font-semibold text-navy-900">+234 801 234 5678</p>
                </div>
              </div>
              <div className="flex items-start gap-3 rounded-2xl border border-navy-100 bg-white p-5 shadow-soft">
                <MessageCircle className="h-5 w-5 shrink-0 text-gold-600" />
                <div>
                  <p className="text-xs text-muted-foreground">WhatsApp</p>
                  <p className="text-sm font-semibold text-navy-900">+234 801 234 5678</p>
                </div>
              </div>
              <div className="flex items-start gap-3 rounded-2xl border border-navy-100 bg-white p-5 shadow-soft">
                <Mail className="h-5 w-5 shrink-0 text-gold-600" />
                <div>
                  <p className="text-xs text-muted-foreground">Email</p>
                  <p className="text-sm font-semibold text-navy-900">hello@peterourealestates.com</p>
                </div>
              </div>
              <div className="flex items-start gap-3 rounded-2xl border border-navy-100 bg-white p-5 shadow-soft">
                <Clock className="h-5 w-5 shrink-0 text-gold-600" />
                <div>
                  <p className="text-xs text-muted-foreground">Office Hours</p>
                  <p className="text-sm font-semibold text-navy-900">Mon – Sat, 9am – 6pm WAT</p>
                </div>
              </div>
            </div>

            <div className="mt-8 space-y-6">
              {OFFICES.map((office) => (
                <div key={office.city} className="rounded-2xl border border-navy-100 bg-white p-5 shadow-soft">
                  <div className="mb-3 flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-gold-600" />
                    <h3 className="font-display text-sm font-semibold text-navy-900">{office.city}</h3>
                  </div>
                  <p className="mb-3 text-sm text-muted-foreground">{office.address}</p>
                  <PropertyMapEmbed coordinates={office.coordinates} address={office.address} />
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-navy-100 bg-white p-6 shadow-soft sm:p-8">
            <h2 className="font-display text-xl font-bold text-navy-950">Send Us a Message</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Fill in the form and one of our agents will respond within 24 hours.
            </p>
            <div className="mt-6">
              <InquiryForm type="General" submitLabel="Send Message" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
