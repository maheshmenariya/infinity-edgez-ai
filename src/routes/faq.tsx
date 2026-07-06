import { createFileRoute } from "@tanstack/react-router";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import company from "@/data/companyData.json";

export const Route = createFileRoute("/faq")({
  head: () => ({
    meta: [
      { title: "FAQ — Infinity Edgez.ai" },
      { name: "description", content: "Answers to common questions about our services, pricing and process." },
    ],
  }),
  component: FAQ,
});

const EXTRA = [
  { q: "Where are you based?", a: `We're a remote-first agency headquartered in ${company.city}, ${company.country}, serving clients globally.` },
  { q: "Do you offer monthly retainers?", a: "Yes — most growth clients work with us on monthly retainers after the initial setup." },
  { q: "What's your refund policy?", a: "We offer milestone-based payments with clear scope. See our Terms for full details." },
  { q: "Can we see your past work?", a: "Yes — visit our Portfolio page for selected case studies." },
];

function FAQ() {
  const all = [...company.faq, ...EXTRA];
  return (
    <>
      <section className="relative overflow-hidden border-b">
        <div className="absolute inset-0 gradient-radial opacity-60" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 md:py-28 text-center">
          <span className="text-xs uppercase tracking-widest text-primary font-semibold">FAQ</span>
          <h1 className="mt-3 text-4xl md:text-6xl font-display font-bold">Frequently asked questions</h1>
        </div>
      </section>
      <section className="py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <Accordion type="single" collapsible>
            {all.map((f, i) => (
              <AccordionItem key={i} value={`f-${i}`} className="border rounded-xl px-5 mb-3 bg-card">
                <AccordionTrigger className="text-left font-medium">{f.q}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>
    </>
  );
}
