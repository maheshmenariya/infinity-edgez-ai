import { createFileRoute, Link } from "@tanstack/react-router";
import { FadeIn } from "@/components/site/Motion";
import {
  Globe, Search, MapPin, Target, Megaphone, Palette, PenTool, Layers,
  Sparkles, Wrench, ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import company from "@/data/companyData.json";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — Infinity Edgez.ai" },
      { name: "description", content: "Website development, SEO, Local SEO, Google Business Profile, Meta & Google Ads, social media, brand identity, and more." },
    ],
  }),
  component: Services,
});

const ICON: Record<string, any> = {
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

const DESC: Record<string, string> = {
  "Website Development": "Modern, fast, SEO-ready websites built with React, Next.js or WordPress.",
  "SEO Optimization": "Technical + on-page SEO that drives qualified organic traffic.",
  "Local SEO": "Rank in the map pack and dominate local search in your city.",
  "Google Business Profile Optimization": "GBP setup, optimization and review strategy.",
  "Meta Ads": "Facebook & Instagram ads optimized for leads and ROAS.",
  "Google Ads": "Search, Performance Max and YouTube campaigns done right.",
  "Social Media Marketing": "Strategy, content and community building across platforms.",
  "Graphic Design": "Pixel-perfect creative for ads, social and brand collateral.",
  "Brand Identity": "Logos, guidelines and visual systems that scale.",
  "Content Creation": "Reels, posts, blogs and video that build trust and conversions.",
  "Landing Pages": "High-converting landing pages tied to your campaigns.",
  "Website Maintenance": "Updates, backups, security and performance — handled.",
};

function Services() {
  return (
    <>
      <section className="relative overflow-hidden border-b">
        <div className="absolute inset-0 gradient-radial opacity-60" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 md:py-28 text-center">
          <span className="text-xs uppercase tracking-widest text-primary font-semibold">Services</span>
          <h1 className="mt-3 text-4xl md:text-6xl font-display font-bold">Everything you need to grow online</h1>
          <p className="mt-4 max-w-2xl mx-auto text-muted-foreground">Full-stack digital marketing under one roof. Senior team. ROI-first execution.</p>
        </div>
      </section>
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {company.services.map((s, i) => {
            const Icon = ICON[s] ?? Sparkles;
            return (
              <FadeIn key={s} delay={i * 0.04}>
                <div className="group rounded-2xl border bg-card p-6 h-full hover:shadow-elegant hover:-translate-y-1 transition">
                  <span className="inline-flex size-12 items-center justify-center rounded-xl gradient-hero shadow-card">
                    <Icon className="size-5 text-primary-foreground" />
                  </span>
                  <h3 className="mt-4 font-display text-lg font-semibold">{s}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{DESC[s]}</p>
                </div>
              </FadeIn>
            );
          })}
        </div>
        <div className="mt-12 text-center">
          <Link to="/contact"><Button size="lg" className="rounded-full gradient-hero text-primary-foreground border-0 shadow-elegant">Discuss your project <ArrowRight className="size-4" /></Button></Link>
        </div>
      </section>
    </>
  );
}
