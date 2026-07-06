import { createFileRoute } from "@tanstack/react-router";
import { FadeIn } from "@/components/site/Motion";
import { Quote, Star } from "lucide-react";

export const Route = createFileRoute("/testimonials")({
  head: () => ({
    meta: [
      { title: "Testimonials — Infinity Edgez.ai" },
      { name: "description", content: "What founders and business owners say about working with us." },
    ],
  }),
  component: Testimonials,
});

const T = [
  { n: "Ananya R.", r: "Founder, Brewhaus", q: "Bookings doubled in 8 weeks. The local SEO work alone paid for everything we invested." },
  { n: "Vikram S.", r: "CEO, Velora Clinic", q: "Lead quality is night-and-day. Their ad creatives actually convert." },
  { n: "Meera K.", r: "MD, Kairos Realty", q: "Their team feels like an in-house growth squad. Truly partners, not vendors." },
  { n: "Arjun T.", r: "Founder, Pixelist", q: "Best agency we've worked with. Fast, sharp, and accountable." },
  { n: "Sneha P.", r: "Owner, Lumora", q: "Our new website looks incredible and converts 3x better than before." },
  { n: "Rahul D.", r: "Director, NorthBay", q: "From strategy to execution, everything was on point. Highly recommend." },
];

function Testimonials() {
  return (
    <>
      <section className="relative overflow-hidden border-b">
        <div className="absolute inset-0 gradient-radial opacity-60" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 md:py-28 text-center">
          <span className="text-xs uppercase tracking-widest text-primary font-semibold">Testimonials</span>
          <h1 className="mt-3 text-4xl md:text-6xl font-display font-bold">What our clients say</h1>
        </div>
      </section>
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {T.map((t, i) => (
            <FadeIn key={t.n} delay={i * 0.05}>
              <div className="rounded-2xl border bg-card p-6 h-full hover:shadow-elegant transition">
                <div className="flex gap-1 text-amber-500">{Array.from({length: 5}).map((_, i)=><Star key={i} className="size-4 fill-current" />)}</div>
                <Quote className="size-7 text-primary mt-4" />
                <p className="mt-3 text-sm leading-relaxed">"{t.q}"</p>
                <div className="mt-4 pt-4 border-t">
                  <div className="font-semibold text-sm">{t.n}</div>
                  <div className="text-xs text-muted-foreground">{t.r}</div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>
    </>
  );
}
