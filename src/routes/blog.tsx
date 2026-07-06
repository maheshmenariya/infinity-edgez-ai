import { createFileRoute } from "@tanstack/react-router";
import { FadeIn } from "@/components/site/Motion";
import { ArrowRight, Clock } from "lucide-react";

export const Route = createFileRoute("/blog")({
  head: () => ({
    meta: [
      { title: "Blog — Infinity Edgez.ai" },
      { name: "description", content: "Insights on SEO, paid ads, websites and digital growth." },
    ],
  }),
  component: Blog,
});

const POSTS = [
  { t: "5 Local SEO wins for restaurants in 2026", c: "SEO", d: "Tactics every local restaurant should run this quarter to dominate map results.", time: "6 min", g: "from-amber-400/40 to-rose-500/40" },
  { t: "How we cut cost-per-lead by 62% in 30 days", c: "Paid Ads", d: "The exact framework we used to improve Meta Ads performance for a D2C brand.", time: "8 min", g: "from-cyan-400/40 to-blue-600/40" },
  { t: "The new playbook for D2C landing pages", c: "Conversion", d: "What's working in 2026 for high-converting D2C landing pages.", time: "10 min", g: "from-emerald-400/40 to-teal-600/40" },
  { t: "Google Business Profile: the underrated SEO weapon", c: "Local SEO", d: "Why GBP optimization is the highest-ROI SEO work for local brands.", time: "5 min", g: "from-fuchsia-400/40 to-indigo-600/40" },
  { t: "Brand identity: when to invest, when to wait", c: "Branding", d: "A founder's guide to spending wisely on brand.", time: "7 min", g: "from-orange-400/40 to-pink-500/40" },
  { t: "Why 'content marketing' fails most SMBs", c: "Content", d: "And the simple shift that turns content into actual pipeline.", time: "9 min", g: "from-violet-400/40 to-purple-700/40" },
];

function Blog() {
  return (
    <>
      <section className="relative overflow-hidden border-b">
        <div className="absolute inset-0 gradient-radial opacity-60" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 md:py-28 text-center">
          <span className="text-xs uppercase tracking-widest text-primary font-semibold">Blog</span>
          <h1 className="mt-3 text-4xl md:text-6xl font-display font-bold">Insights & playbooks</h1>
          <p className="mt-4 max-w-2xl mx-auto text-muted-foreground">Practical writing on SEO, ads, websites and growth.</p>
        </div>
      </section>
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {POSTS.map((p, i) => (
            <FadeIn key={p.t} delay={i * 0.05}>
              <article className="group rounded-2xl border bg-card overflow-hidden hover:shadow-elegant hover:-translate-y-1 transition h-full flex flex-col">
                <div className={`aspect-[16/9] bg-gradient-to-br ${p.g}`} />
                <div className="p-5 flex flex-col flex-1">
                  <div className="flex items-center gap-3 text-xs">
                    <span className="text-primary font-semibold">{p.c}</span>
                    <span className="text-muted-foreground flex items-center gap-1"><Clock className="size-3" />{p.time}</span>
                  </div>
                  <h3 className="mt-2 font-display text-lg font-semibold group-hover:text-primary transition">{p.t}</h3>
                  <p className="mt-2 text-sm text-muted-foreground flex-1">{p.d}</p>
                  <a href="#" className="mt-4 inline-flex items-center gap-1 text-sm text-primary font-medium">Read more <ArrowRight className="size-3.5" /></a>
                </div>
              </article>
            </FadeIn>
          ))}
        </div>
      </section>
    </>
  );
}
