import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { z } from "zod";
import { Mail, Phone, MapPin, Clock, MessageCircle, Send } from "lucide-react";
import { FadeIn } from "@/components/site/Motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import company from "@/data/companyData.json";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Infinity Edgez.ai" },
      { name: "description", content: "Get in touch — email, phone, WhatsApp, or send us a message." },
    ],
  }),
  component: Contact,
});

const schema = z.object({
  name: z.string().trim().min(2, "Name is too short").max(100),
  email: z.string().trim().email("Invalid email").max(255),
  phone: z.string().trim().max(20).optional(),
  message: z.string().trim().min(10, "Tell us a bit more").max(1000),
});

function Contact() {
  const [loading, setLoading] = useState(false);
  const wa = `https://wa.me/${company.phone.replace(/\D/g, "")}`;

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const parsed = schema.safeParse(Object.fromEntries(fd.entries()));
    if (!parsed.success) {
      toast.error(parsed.error.issues[0]?.message ?? "Please check the form");
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      toast.success("Thanks! We'll get back to you within 24 hours.");
      (e.target as HTMLFormElement).reset();
    }, 700);
  };

  return (
    <>
      <section className="relative overflow-hidden border-b">
        <div className="absolute inset-0 gradient-radial opacity-60" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 md:py-28 text-center">
          <span className="text-xs uppercase tracking-widest text-primary font-semibold">Contact</span>
          <h1 className="mt-3 text-4xl md:text-6xl font-display font-bold">Let's build something great</h1>
          <p className="mt-4 max-w-2xl mx-auto text-muted-foreground">Tell us about your project. We'll respond within one business day.</p>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 grid lg:grid-cols-5 gap-8">
          <FadeIn>
            <div className="lg:col-span-2 space-y-4">
              {[
                { i: Mail, t: "Email", v: company.email, href: `mailto:${company.email}` },
                { i: Phone, t: "Phone", v: company.phone, href: `tel:${company.phone}` },
                { i: MessageCircle, t: "WhatsApp", v: "Chat with us", href: wa },
                { i: MapPin, t: "Location", v: `${company.city}, ${company.country}` },
                { i: Clock, t: "Hours", v: company.workingHours },
              ].map((c) => (
                <a key={c.t} href={c.href} className="flex items-start gap-4 p-4 rounded-2xl border bg-card hover:shadow-card transition">
                  <span className="size-10 rounded-xl gradient-hero grid place-items-center shrink-0">
                    <c.i className="size-4 text-primary-foreground" />
                  </span>
                  <div>
                    <div className="text-xs text-muted-foreground">{c.t}</div>
                    <div className="font-medium">{c.v}</div>
                  </div>
                </a>
              ))}
            </div>
          </FadeIn>

          <FadeIn delay={0.1}>
            <div className="lg:col-span-3">
              <form onSubmit={onSubmit} className="rounded-2xl border bg-card p-6 md:p-8 shadow-card space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium">Name</label>
                    <Input name="name" required placeholder="Your full name" className="mt-1.5" />
                  </div>
                  <div>
                    <label className="text-sm font-medium">Email</label>
                    <Input type="email" name="email" required placeholder="you@company.com" className="mt-1.5" />
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium">Phone (optional)</label>
                  <Input name="phone" placeholder="+91 ..." className="mt-1.5" />
                </div>
                <div>
                  <label className="text-sm font-medium">Project details</label>
                  <Textarea name="message" required rows={6} placeholder="Tell us about your business, goals and timeline..." className="mt-1.5" />
                </div>
                <Button type="submit" disabled={loading} size="lg" className="w-full rounded-full gradient-hero text-primary-foreground border-0 shadow-elegant">
                  {loading ? "Sending..." : <>Send Message <Send className="size-4" /></>}
                </Button>
              </form>
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="pb-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl overflow-hidden border bg-card aspect-[16/7] relative">
            <div className="absolute inset-0 gradient-radial" />
            <div className="absolute inset-0 grid place-items-center">
              <div className="text-center">
                <MapPin className="size-10 mx-auto text-primary" />
                <p className="mt-2 font-display font-semibold">{company.officeAddress}</p>
                <p className="text-sm text-muted-foreground">{company.city}, {company.state}, {company.country}</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
