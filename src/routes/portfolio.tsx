import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/portfolio")({
  head: () => ({
    meta: [
      { title: "Portfolio — Infinity Edgez.ai" },
      { name: "description", content: "Real projects, real results. Case studies in websites, SEO, ads and brand." },
    ],
  }),
  component: Portfolio,
});

const ITEMS = [
  { t: "Brewhaus Café", c: "Local SEO", h: "tall", g: "from-amber-400/40 to-rose-500/40", result: "+212% bookings in 60 days" },
  { t: "Velora Clinic", c: "Website", h: "short", g: "from-cyan-400/40 to-blue-600/40", result: "5x qualified consults" },
  { t: "Kairos Realty", c: "Ads", h: "tall", g: "from-emerald-400/40 to-teal-600/40", result: "₹48 cost-per-lead" },
  { t: "Pixelist Studio", c: "Branding", h: "short", g: "from-fuchsia-400/40 to-indigo-600/40", result: "Rebrand + 3x inquiries" },
  { t: "NorthBay Co.", c: "Website", h: "short", g: "from-sky-400/40 to-indigo-600/40", result: "Launched in 14 days" },
  { t: "Lumora Studio", c: "Branding", h: "tall", g: "from-orange-400/40 to-pink-500/40", result: "Full visual system" },
  { t: "Skyline Realty", c: "Ads", h: "short", g: "from-violet-400/40 to-purple-700/40", result: "₹2.1Cr pipeline / 90d" },
  { t: "Greenleaf Clinic", c: "SEO", h: "tall", g: "from-lime-400/40 to-emerald-600/40", result: "Page 1 in 4 months" },
];
const CATS = ["All", "Website", "SEO", "Ads", "Branding", "Local SEO"];

function Portfolio() {
  const [cat, setCat] = useState("All");
  const items = cat === "All" ? ITEMS : ITEMS.filter((i) => i.c === cat);
  return (
    <>
      <section className="relative overflow-hidden border-b">
        <div className="absolute inset-0 gradient-radial opacity-60" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 md:py-28 text-center">
          <span className="text-xs uppercase tracking-widest text-primary font-semibold">Portfolio</span>
          <h1 className="mt-3 text-4xl md:text-6xl font-display font-bold">Work we're proud of</h1>
          <p className="mt-4 max-w-2xl mx-auto text-muted-foreground">A small selection of recent websites, campaigns and brand projects.</p>
        </div>
      </section>
      <section className="py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
            {CATS.map((c) => (
              <button
                key={c}
                onClick={() => setCat(c)}
                className={`px-4 py-2 text-sm rounded-full border transition ${
                  cat === c ? "gradient-hero text-primary-foreground border-transparent" : "hover:bg-secondary"
                }`}
              >{c}</button>
            ))}
          </div>
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 [&>*]:mb-5 [&>*]:break-inside-avoid">
            <AnimatePresence mode="popLayout">
              {items.map((p, i) => (
                <motion.div
                  layout
                  key={p.t}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.4, delay: i * 0.04 }}
                >
                  <div className={`group relative rounded-2xl overflow-hidden border shadow-card hover:shadow-elegant transition ${p.h === "tall" ? "aspect-[3/4]" : "aspect-[4/3]"}`}>
                    <div className={`absolute inset-0 bg-gradient-to-br ${p.g}`} />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/95 via-background/30 to-transparent" />
                    <div className="absolute bottom-0 inset-x-0 p-5">
                      <span className="text-xs px-2 py-0.5 rounded-full glass">{p.c}</span>
                      <h3 className="mt-2 font-display font-semibold text-xl">{p.t}</h3>
                      <p className="mt-1 text-sm text-muted-foreground">{p.result}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
          <div className="mt-12 text-center">
            <Link to="/contact"><Button size="lg" className="rounded-full gradient-hero text-primary-foreground border-0 shadow-elegant">Start your project <ArrowRight className="size-4" /></Button></Link>
          </div>
        </div>
      </section>
    </>
  );
}
