import { createFileRoute, Link } from "@tanstack/react-router";
import { Check, ArrowRight } from "lucide-react";
import { FadeIn } from "@/components/site/Motion";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import company from "@/data/companyData.json";

export const Route = createFileRoute("/pricing")({
  head: () => ({
    meta: [
      { title: "Pricing — Infinity Edgez.ai" },
      { name: "description", content: "Simple, transparent pricing for websites, SEO, ads and full growth packages." },
    ],
  }),
  component: Pricing,
});

const PLANS = [
  { name: "Starter", price: "₹14,999", tagline: "Perfect for solo founders", features: ["1-page modern website", "Mobile + SEO ready", "Contact form + WhatsApp", "1 month support"] },
  { name: "Business", price: "₹39,999", tagline: "Most popular for SMBs", popular: true, features: ["Up to 6 pages", "On-page SEO + GBP setup", "Lead capture funnel", "3 months support"] },
  { name: "Premium", price: "₹79,999", tagline: "Website + growth engine", features: ["Full website + landing pages", "SEO + Meta/Google Ads setup", "Content + creative monthly", "6 months support"] },
  { name: "Enterprise", price: "Custom", tagline: "Dedicated growth team", features: ["Custom platforms & integrations", "Full-funnel SEO + Ads", "Dedicated PM + analyst", "Quarterly strategy"] },
];

const COMPARE = [
  ["Pages", "1", "Up to 6", "Unlimited", "Custom"],
  ["SEO", "Basic", "On-page", "Full SEO", "Advanced"],
  ["Ads management", "—", "Setup", "Setup + manage", "Full team"],
  ["Content / month", "—", "—", "4 posts", "Custom"],
  ["Support", "1 mo", "3 mo", "6 mo", "Ongoing"],
];

function Pricing() {
  return (
    <>
      <section className="relative overflow-hidden border-b">
        <div className="absolute inset-0 gradient-radial opacity-60" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 md:py-28 text-center">
          <span className="text-xs uppercase tracking-widest text-primary font-semibold">Pricing</span>
          <h1 className="mt-3 text-4xl md:text-6xl font-display font-bold">Plans built for real ROI</h1>
          <p className="mt-4 max-w-2xl mx-auto text-muted-foreground">Pick a plan or talk to us — we'll tailor a package to your goals and budget.</p>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 lg:grid-cols-4 gap-5">
          {PLANS.map((p, i) => (
            <FadeIn key={p.name} delay={i * 0.06}>
              <div className={`relative rounded-2xl p-6 h-full border ${p.popular ? "gradient-hero text-primary-foreground border-0 shadow-elegant" : "bg-card"}`}>
                {p.popular && <span className="absolute -top-3 left-1/2 -translate-x-1/2 text-xs px-3 py-1 rounded-full bg-background text-foreground border">Most Popular</span>}
                <h3 className="font-display text-xl font-bold">{p.name}</h3>
                <p className={`text-sm mt-1 ${p.popular ? "opacity-90" : "text-muted-foreground"}`}>{p.tagline}</p>
                <div className="mt-4 text-4xl font-display font-bold">{p.price}</div>
                <ul className="mt-6 space-y-2">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm">
                      <Check className={`size-4 mt-0.5 ${p.popular ? "text-primary-foreground" : "text-primary"}`} />{f}
                    </li>
                  ))}
                </ul>
                <Link to="/contact" className="block mt-6">
                  <Button className={`w-full rounded-full ${p.popular ? "bg-white text-primary hover:bg-white/90 border-0" : "gradient-hero text-primary-foreground border-0"}`}>Get Started</Button>
                </Link>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      <section className="py-16 bg-secondary/30">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-center">Compare plans</h2>
          <div className="mt-8 overflow-x-auto rounded-2xl border bg-card">
            <table className="w-full text-sm">
              <thead className="bg-secondary/60">
                <tr>
                  <th className="text-left p-4">Feature</th>
                  {PLANS.map((p) => <th key={p.name} className="p-4 text-left font-semibold">{p.name}</th>)}
                </tr>
              </thead>
              <tbody>
                {COMPARE.map((row, i) => (
                  <tr key={i} className="border-t">
                    {row.map((c, j) => <td key={j} className={`p-4 ${j === 0 ? "font-medium" : "text-muted-foreground"}`}>{c}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-center">Pricing FAQ</h2>
          <Accordion type="single" collapsible className="mt-8">
            {company.faq.map((f, i) => (
              <AccordionItem key={i} value={`q-${i}`} className="border rounded-xl px-5 mb-3 bg-card">
                <AccordionTrigger className="text-left font-medium">{f.q}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl gradient-hero p-10 md:p-14 text-center text-primary-foreground shadow-elegant">
            <h2 className="text-3xl md:text-4xl font-display font-bold">Not sure which plan fits?</h2>
            <p className="mt-3 opacity-90">Talk to our team — we'll recommend the right path in 15 minutes.</p>
            <div className="mt-6"><Link to="/contact"><Button size="lg" variant="secondary" className="rounded-full">Book a call <ArrowRight className="size-4" /></Button></Link></div>
          </div>
        </div>
      </section>
    </>
  );
}
