import { createFileRoute } from "@tanstack/react-router";
import { FadeIn } from "@/components/site/Motion";
import { Linkedin, Twitter } from "lucide-react";
import company from "@/data/companyData.json";

export const Route = createFileRoute("/team")({
  head: () => ({
    meta: [
      { title: "Team — Infinity Edgez.ai" },
      { name: "description", content: "Meet the senior team behind Infinity Edgez.ai." },
    ],
  }),
  component: Team,
});

const GRADS = [
  "from-cyan-400/40 to-blue-600/40",
  "from-fuchsia-400/40 to-indigo-600/40",
  "from-emerald-400/40 to-teal-600/40",
  "from-amber-400/40 to-rose-500/40",
];

function Team() {
  return (
    <>
      <section className="relative overflow-hidden border-b">
        <div className="absolute inset-0 gradient-radial opacity-60" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 md:py-28 text-center">
          <span className="text-xs uppercase tracking-widest text-primary font-semibold">Team</span>
          <h1 className="mt-3 text-4xl md:text-6xl font-display font-bold">The people behind your growth</h1>
          <p className="mt-4 max-w-2xl mx-auto text-muted-foreground">Senior operators with deep experience across design, engineering and performance marketing.</p>
        </div>
      </section>
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {company.teamMembers.map((m, i) => (
            <FadeIn key={m.name} delay={i * 0.06}>
              <div className="rounded-2xl border bg-card overflow-hidden hover:shadow-elegant transition">
                <div className={`aspect-square bg-gradient-to-br ${GRADS[i % 4]} grid place-items-center`}>
                  <span className="font-display text-6xl font-bold text-background/80">{m.name.split(" ").map(n=>n[0]).join("")}</span>
                </div>
                <div className="p-5">
                  <h3 className="font-display font-semibold text-lg">{m.name}</h3>
                  <p className="text-sm text-primary">{m.role}</p>
                  <p className="mt-2 text-sm text-muted-foreground">{m.bio}</p>
                  <div className="mt-3 flex gap-2">
                    <a href="#" aria-label="LinkedIn" className="size-8 grid place-items-center rounded-lg bg-secondary hover:bg-primary/10 hover:text-primary transition"><Linkedin className="size-4" /></a>
                    <a href="#" aria-label="Twitter" className="size-8 grid place-items-center rounded-lg bg-secondary hover:bg-primary/10 hover:text-primary transition"><Twitter className="size-4" /></a>
                  </div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>
    </>
  );
}
