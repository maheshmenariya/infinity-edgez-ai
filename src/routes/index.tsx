import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  ArrowRight, Globe, Search, MapPin, Target, Megaphone, Palette,
  PenTool, Layers, Wrench, CheckCircle2, Sparkles, Star, Quote, Plus,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Particles, Counter, FadeIn } from "@/components/site/Motion";
import company from "@/data/companyData.json";
import { useState } from "react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Infinity Edgez.ai — Turning Online Presence Into Real Leads" },
      { name: "description", content: "Premium digital marketing agency. Modern websites, SEO, Meta & Google Ads that generate real leads — not vanity metrics." },
    ],
  }),
  component: Home,
});

const SERVICE_ICONS: Record<string, any> = {
  "Website Development": Globe,
  "SEO Optimization": Search,
  "Local SEO": MapPin,
  "Google Business Profile Optimization": Target,
  "Meta Ads": Megaphone,
  "Google Ads": Megaphone,
  "Social Media Marketing": Sparkles,
  "Graphic Design": Palette,
  "Brand Identity": PenTool,
  "Content Creation": PenTool,
  "Landing Pages": Layers,
  "Website Maintenance": Wrench,
};

const LOGOS = ["NorthBay", "Lumora", "Velora", "Kairos", "Pixelist", "Brewhaus"];
const STATS = [
  { v: 120, s: "+", l: "Projects Delivered" },
  { v: 50, s: "Cr+", l: "Ad Spend Managed" },
  { v: 95, s: "%", l: "Client Retention" },
  { v: 24, s: "/7", l: "Support" },
];
const PROCESS = [
  { t: "Discover", d: "We learn your business, audience and goals." },
  { t: "Strategy", d: "A custom roadmap built for leads, not vanity metrics." },
  { t: "Build", d: "Modern websites and campaigns crafted with care." },
  { t: "Launch", d: "Pixel-perfect rollout with QA across devices." },
  { t: "Grow", d: "Optimize, scale and report — month after month." },
];
const PORTFOLIO = [
  { t: "Brewhaus Café", c: "Local SEO", g: "from-amber-400/30 to-rose-500/30" },
  { t: "Velora Clinic", c: "Website + Ads", g: "from-cyan-400/30 to-blue-600/30" },
  { t: "Kairos Realty", c: "Lead Funnel", g: "from-emerald-400/30 to-teal-600/30" },
  { t: "Pixelist Studio", c: "Brand Identity", g: "from-fuchsia-400/30 to-indigo-600/30" },
];
const TESTIMONIALS = [
  { n: "Ananya R.", r: "Founder, Brewhaus", q: "Bookings doubled in 8 weeks. The local SEO work alone paid for everything." },
  { n: "Vikram S.", r: "CEO, Velora Clinic", q: "Lead quality is night-and-day. Their ad creatives actually convert." },
  { n: "Meera K.", r: "MD, Kairos Realty", q: "Their team feels like an in-house growth squad. Truly partners." },
];

function Home() {
  const [tIdx, setTIdx] = useState(0);
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <Particles />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-20 pb-24 md:pt-28 md:pb-32">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-3xl mx-auto text-center"
          >
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass text-xs font-medium">
              <Sparkles className="size-3.5 text-primary" />
              Premium Digital Growth Partner
            </span>
            <h1 className="mt-6 text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-display font-bold leading-[1.05]">
              Turning Online Presence Into{" "}
              <span className="text-gradient">Real Leads</span>
            </h1>
            <p className="mt-6 text-base md:text-lg text-muted-foreground max-w-2xl mx-auto">
              {company.businessDescription}
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Link to="/contact">
                <Button size="lg" className="rounded-full gradient-hero text-primary-foreground border-0 shadow-elegant">
                  Book Free Consultation <ArrowRight className="size-4" />
                </Button>
              </Link>
              <Link to="/portfolio">
                <Button size="lg" variant="outline" className="rounded-full">See Our Work</Button>
              </Link>
            </div>
          </motion.div>

          {/* Floating cards */}
          <div className="relative mt-16 max-w-5xl mx-auto h-64 md:h-80 hidden md:block">
            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute left-0 top-8 w-64 glass-strong rounded-2xl p-5 shadow-elegant"
            >
              <div className="text-xs text-muted-foreground">Organic Traffic</div>
              <div className="mt-1 text-2xl font-bold">+312%</div>
              <div className="mt-3 h-12 flex items-end gap-1">
                {[20, 35, 28, 50, 62, 70, 88].map((h, i) => (
                  <div key={i} className="flex-1 rounded-sm gradient-hero" style={{ height: `${h}%` }} />
                ))}
              </div>
            </motion.div>
            <motion.div
              animate={{ y: [0, 14, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
              className="absolute left-1/2 -translate-x-1/2 top-0 w-72 glass-strong rounded-2xl p-5 shadow-elegant"
            >
              <div className="flex items-center gap-2">
                <span className="size-8 rounded-lg gradient-hero grid place-items-center">
                  <Target className="size-4 text-primary-foreground" />
                </span>
                <div>
                  <div className="text-xs text-muted-foreground">Cost / Lead</div>
                  <div className="text-lg font-bold">₹48 <span className="text-xs text-muted-foreground font-normal">↓ 62%</span></div>
                </div>
              </div>
              <div className="mt-3 text-xs text-muted-foreground">Meta Ads — last 30 days</div>
            </motion.div>
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute right-0 top-10 w-60 glass-strong rounded-2xl p-5 shadow-elegant"
            >
              <div className="flex items-center gap-1 text-amber-500">
                {Array.from({ length: 5 }).map((_, i) => <Star key={i} className="size-4 fill-current" />)}
              </div>
              <p className="mt-2 text-sm">"Bookings doubled in 8 weeks."</p>
              <div className="mt-2 text-xs text-muted-foreground">— Ananya, Brewhaus</div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="border-y bg-secondary/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-2 md:grid-cols-4 gap-6">
          {STATS.map((s) => (
            <div key={s.l} className="text-center">
              <div className="text-3xl md:text-4xl font-display font-bold text-gradient">
                <Counter to={s.v} suffix={s.s} />
              </div>
              <div className="mt-1 text-sm text-muted-foreground">{s.l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* CLIENT LOGOS */}
      <section className="py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-center text-xs uppercase tracking-widest text-muted-foreground">Trusted by growing brands</p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-10 gap-y-4 opacity-70">
            {LOGOS.map((l) => (
              <span key={l} className="font-display font-bold text-xl tracking-tight text-muted-foreground hover:text-foreground transition">{l}</span>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="text-center max-w-2xl mx-auto">
              <span className="text-xs uppercase tracking-widest text-primary font-semibold">What we do</span>
              <h2 className="mt-3 text-3xl md:text-5xl font-display font-bold">Featured Services</h2>
              <p className="mt-4 text-muted-foreground">Full-stack digital growth — from your first website to scaled ad campaigns.</p>
            </div>
          </FadeIn>
          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {company.services.map((s, i) => {
              const Icon = SERVICE_ICONS[s] ?? Sparkles;
              return (
                <FadeIn key={s} delay={i * 0.05}>
                  <div className="group h-full rounded-2xl border bg-card p-6 hover:shadow-elegant hover:-translate-y-1 transition-all">
                    <span className="inline-flex size-12 items-center justify-center rounded-xl gradient-hero shadow-card group-hover:scale-110 transition">
                      <Icon className="size-5 text-primary-foreground" />
                    </span>
                    <h3 className="mt-4 font-semibold text-lg">{s}</h3>
                    <p className="mt-2 text-sm text-muted-foreground">Conversion-focused execution backed by data and creative craft.</p>
                  </div>
                </FadeIn>
              );
            })}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="py-20 bg-secondary/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
          <FadeIn>
            <span className="text-xs uppercase tracking-widest text-primary font-semibold">Why Choose Us</span>
            <h2 className="mt-3 text-3xl md:text-5xl font-display font-bold">Built for outcomes, not impressions.</h2>
            <p className="mt-4 text-muted-foreground">We obsess over the metrics that matter — qualified leads, booked calls, and revenue. Vanity metrics stay off the dashboard.</p>
            <ul className="mt-6 space-y-3">
              {[
                "Senior-only team — no juniors on your account",
                "Transparent reporting with weekly check-ins",
                "ROI-first creative, not just pretty design",
                "Founder-led strategy on every project",
              ].map((t) => (
                <li key={t} className="flex items-start gap-3">
                  <CheckCircle2 className="size-5 text-primary mt-0.5 shrink-0" />
                  <span className="text-sm">{t}</span>
                </li>
              ))}
            </ul>
          </FadeIn>
          <FadeIn delay={0.15}>
            <div className="relative rounded-3xl gradient-hero p-8 md:p-10 shadow-elegant text-primary-foreground overflow-hidden">
              <div className="absolute -top-20 -right-20 size-60 rounded-full bg-white/10 blur-3xl" />
              <Quote className="size-10 opacity-50" />
              <p className="mt-4 text-xl md:text-2xl font-display leading-snug">
                "Within 90 days they became the most important growth lever in our business."
              </p>
              <div className="mt-6 flex items-center gap-3">
                <div className="size-10 rounded-full bg-white/20 grid place-items-center font-bold">V</div>
                <div>
                  <div className="font-semibold">Vikram S.</div>
                  <div className="text-sm opacity-80">CEO, Velora Clinic</div>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* PROCESS */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="text-center max-w-2xl mx-auto">
              <span className="text-xs uppercase tracking-widest text-primary font-semibold">Our Process</span>
              <h2 className="mt-3 text-3xl md:text-5xl font-display font-bold">A clear path to growth</h2>
            </div>
          </FadeIn>
          <div className="mt-14 relative grid md:grid-cols-5 gap-6">
            <div className="hidden md:block absolute top-6 left-[10%] right-[10%] h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
            {PROCESS.map((p, i) => (
              <FadeIn key={p.t} delay={i * 0.08}>
                <div className="relative text-center">
                  <div className="mx-auto size-12 rounded-full gradient-hero grid place-items-center text-primary-foreground font-bold shadow-elegant">{i + 1}</div>
                  <h3 className="mt-4 font-semibold">{p.t}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{p.d}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* PORTFOLIO PREVIEW */}
      <section className="py-20 bg-secondary/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <span className="text-xs uppercase tracking-widest text-primary font-semibold">Portfolio</span>
                <h2 className="mt-3 text-3xl md:text-5xl font-display font-bold">Recent Work</h2>
              </div>
              <Link to="/portfolio"><Button variant="outline" className="rounded-full">View All <ArrowRight className="size-4" /></Button></Link>
            </div>
          </FadeIn>
          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {PORTFOLIO.map((p, i) => (
              <FadeIn key={p.t} delay={i * 0.07}>
                <div className="group relative aspect-[4/5] rounded-2xl overflow-hidden border shadow-card hover:shadow-elegant transition">
                  <div className={`absolute inset-0 bg-gradient-to-br ${p.g}`} />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/95 via-background/40 to-transparent" />
                  <div className="absolute bottom-0 inset-x-0 p-5">
                    <div className="text-xs text-muted-foreground">{p.c}</div>
                    <h3 className="mt-1 font-display font-semibold text-lg">{p.t}</h3>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* PRICING PREVIEW */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="text-center max-w-2xl mx-auto">
              <span className="text-xs uppercase tracking-widest text-primary font-semibold">Pricing</span>
              <h2 className="mt-3 text-3xl md:text-5xl font-display font-bold">Simple, transparent plans</h2>
            </div>
          </FadeIn>
          <div className="mt-12 grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {Object.entries(company.pricing).slice(0, 3).map(([name, desc], i) => (
              <FadeIn key={name} delay={i * 0.08}>
                <div className={`relative rounded-2xl p-6 border h-full ${i === 1 ? "gradient-hero text-primary-foreground border-0 shadow-elegant scale-[1.02]" : "bg-card"}`}>
                  {i === 1 && <span className="absolute -top-3 left-1/2 -translate-x-1/2 text-xs px-3 py-1 rounded-full bg-background text-foreground border">Most Popular</span>}
                  <h3 className="font-display text-xl font-bold">{name}</h3>
                  <p className={`mt-3 text-sm ${i === 1 ? "opacity-90" : "text-muted-foreground"}`}>{desc}</p>
                  <Link to="/pricing" className="mt-6 inline-block">
                    <Button variant={i === 1 ? "secondary" : "outline"} className="rounded-full">See details</Button>
                  </Link>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-20 bg-secondary/30">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-xs uppercase tracking-widest text-primary font-semibold">Testimonials</span>
          <h2 className="mt-3 text-3xl md:text-5xl font-display font-bold">Loved by founders</h2>
          <div className="mt-10 relative">
            <motion.div key={tIdx} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} className="glass-strong rounded-3xl p-8 shadow-card">
              <Quote className="size-8 mx-auto text-primary" />
              <p className="mt-4 text-lg md:text-xl font-display leading-snug">"{TESTIMONIALS[tIdx].q}"</p>
              <div className="mt-6 text-sm">
                <div className="font-semibold">{TESTIMONIALS[tIdx].n}</div>
                <div className="text-muted-foreground">{TESTIMONIALS[tIdx].r}</div>
              </div>
            </motion.div>
            <div className="mt-6 flex justify-center gap-2">
              {TESTIMONIALS.map((_, i) => (
                <button key={i} onClick={() => setTIdx(i)} className={`size-2.5 rounded-full transition ${i === tIdx ? "bg-primary w-6" : "bg-border"}`} aria-label={`Slide ${i + 1}`} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="text-center">
              <span className="text-xs uppercase tracking-widest text-primary font-semibold">FAQ</span>
              <h2 className="mt-3 text-3xl md:text-5xl font-display font-bold">Frequently asked</h2>
            </div>
          </FadeIn>
          <Accordion type="single" collapsible className="mt-10">
            {company.faq.map((f, i) => (
              <AccordionItem key={i} value={`f-${i}`} className="border rounded-xl px-5 mb-3 bg-card">
                <AccordionTrigger className="text-left font-medium">{f.q}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* LATEST BLOGS */}
      <section className="py-20 bg-secondary/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <span className="text-xs uppercase tracking-widest text-primary font-semibold">Insights</span>
                <h2 className="mt-3 text-3xl md:text-5xl font-display font-bold">From the blog</h2>
              </div>
              <Link to="/blog"><Button variant="outline" className="rounded-full">All posts <ArrowRight className="size-4" /></Button></Link>
            </div>
          </FadeIn>
          <div className="mt-10 grid md:grid-cols-3 gap-6">
            {[
              { t: "5 Local SEO wins for restaurants in 2026", c: "SEO" },
              { t: "How we cut cost-per-lead by 62% in 30 days", c: "Paid Ads" },
              { t: "The new playbook for D2C landing pages", c: "Conversion" },
            ].map((b, i) => (
              <FadeIn key={b.t} delay={i * 0.07}>
                <article className="group rounded-2xl border bg-card overflow-hidden hover:shadow-elegant hover:-translate-y-1 transition-all h-full">
                  <div className={`aspect-[16/9] bg-gradient-to-br ${["from-cyan-400/30 to-blue-600/30","from-fuchsia-400/30 to-indigo-600/30","from-emerald-400/30 to-teal-600/30"][i]}`} />
                  <div className="p-5">
                    <span className="text-xs text-primary font-semibold">{b.c}</span>
                    <h3 className="mt-2 font-display text-lg font-semibold group-hover:text-primary transition">{b.t}</h3>
                    <Link to="/blog" className="mt-3 inline-flex items-center gap-1 text-sm text-primary">Read more <ArrowRight className="size-3.5" /></Link>
                  </div>
                </article>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* CTA + NEWSLETTER */}
      <section className="py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="relative rounded-3xl gradient-hero p-10 md:p-14 text-center text-primary-foreground shadow-elegant overflow-hidden">
            <div className="absolute -top-20 -left-20 size-80 rounded-full bg-white/10 blur-3xl" />
            <div className="absolute -bottom-20 -right-20 size-80 rounded-full bg-white/10 blur-3xl" />
            <h2 className="relative text-3xl md:text-5xl font-display font-bold">Ready to grow with leads that actually convert?</h2>
            <p className="relative mt-4 opacity-90 max-w-xl mx-auto">Book a free 30-minute strategy call. No pitch, just real ideas you can use.</p>
            <form
              onSubmit={(e) => { e.preventDefault(); }}
              className="relative mt-8 max-w-md mx-auto flex gap-2 p-1.5 rounded-full bg-white/15 backdrop-blur"
            >
              <input
                type="email"
                required
                placeholder="you@company.com"
                className="flex-1 bg-transparent px-4 outline-none placeholder:text-white/60 text-white"
              />
              <Button type="submit" className="rounded-full bg-white text-primary hover:bg-white/90 border-0">
                Subscribe <Plus className="size-4" />
              </Button>
            </form>
            <div className="relative mt-6">
              <Link to="/contact">
                <Button size="lg" variant="secondary" className="rounded-full">Book Free Consultation <ArrowRight className="size-4" /></Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
