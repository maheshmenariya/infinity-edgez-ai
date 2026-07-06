import { createFileRoute, Link } from "@tanstack/react-router";
import { FadeIn } from "@/components/site/Motion";
import { Target, Eye, Heart, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import company from "@/data/companyData.json";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Infinity Edgez.ai" },
      { name: "description", content: `${company.businessDescription}` },
    ],
  }),
  component: About,
});

function PageHero({ kicker, title, sub }: { kicker: string; title: string; sub: string }) {
  return (
    <section className="relative overflow-hidden border-b">
      <div className="absolute inset-0 gradient-radial opacity-60" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 md:py-28 text-center">
        <span className="text-xs uppercase tracking-widest text-primary font-semibold">{kicker}</span>
        <h1 className="mt-3 text-4xl md:text-6xl font-display font-bold">{title}</h1>
        <p className="mt-4 max-w-2xl mx-auto text-muted-foreground">{sub}</p>
      </div>
    </section>
  );
}

function About() {
  return (
    <>
      <PageHero kicker="About Us" title="A premium growth partner for ambitious brands" sub={company.businessDescription} />
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid md:grid-cols-3 gap-6">
          {[
            { i: Target, t: "Mission", d: company.mission },
            { i: Eye, t: "Vision", d: company.vision },
            { i: Heart, t: "What we value", d: "Craft, transparency, results — in that order. We treat your business like our own." },
          ].map((b, i) => (
            <FadeIn key={b.t} delay={i * 0.08}>
              <div className="rounded-2xl border bg-card p-6 h-full">
                <span className="inline-flex size-12 rounded-xl gradient-hero items-center justify-center shadow-card">
                  <b.i className="size-5 text-primary-foreground" />
                </span>
                <h3 className="mt-4 font-display text-xl font-semibold">{b.t}</h3>
                <p className="mt-2 text-muted-foreground">{b.d}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>
      <section className="py-20 bg-secondary/30">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <h2 className="text-3xl md:text-4xl font-display font-bold">Our Story</h2>
            <p className="mt-4 text-muted-foreground">{company.companyHistory}</p>
            <p className="mt-4 text-muted-foreground">{company.futureGoals}</p>
            <div className="mt-8"><Link to="/contact"><Button className="rounded-full gradient-hero text-primary-foreground border-0">Work with us <ArrowRight className="size-4" /></Button></Link></div>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
