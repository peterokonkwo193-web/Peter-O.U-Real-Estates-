import type { Metadata } from "next";
import { PageHeader } from "@/components/shared/page-header";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { faqs } from "@/lib/data/faq";

export const metadata: Metadata = {
  title: "FAQ",
  description: "Answers to common questions about buying, renting, investing, and using the Peter O.U Real Estates platform.",
};

export default function FaqPage() {
  const categories = Array.from(new Set(faqs.map((f) => f.category)));

  return (
    <>
      <PageHeader
        eyebrow="Support"
        title="Frequently Asked Questions"
        description="Everything you need to know about buying, renting, investing, and using our platform."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "FAQ" }]}
      />

      <section className="py-16">
        <div className="container-fluid mx-auto max-w-3xl space-y-12">
          {categories.map((category) => (
            <div key={category}>
              <h2 className="mb-4 font-display text-xl font-bold text-navy-950">{category}</h2>
              <Accordion type="single" collapsible className="rounded-2xl border border-navy-100 bg-white px-5 shadow-soft">
                {faqs
                  .filter((f) => f.category === category)
                  .map((f) => (
                    <AccordionItem key={f.question} value={f.question}>
                      <AccordionTrigger>{f.question}</AccordionTrigger>
                      <AccordionContent>{f.answer}</AccordionContent>
                    </AccordionItem>
                  ))}
              </Accordion>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
