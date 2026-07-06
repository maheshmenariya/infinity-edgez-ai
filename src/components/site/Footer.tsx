import { Link } from "@tanstack/react-router";
import { Instagram, Linkedin, Twitter, Youtube, Mail, Phone, MapPin } from "lucide-react";
import company from "@/data/companyData.json";

export function Footer() {
  return (
    <footer className="relative mt-24 border-t bg-secondary/40">
      <div className="absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 grid lg:grid-cols-4 gap-10">
        <div>
          <Link to="/" className="flex items-center gap-2 font-display font-bold text-lg">
            <span className="size-8 rounded-xl bg-foreground text-background grid place-items-center text-sm font-bold tracking-tight">
              ie
            </span>
            {company.companyName}
          </Link>
          <p className="mt-4 text-sm text-muted-foreground max-w-xs">{company.tagline}</p>
          <div className="mt-5 flex items-center gap-3">
            <a href={company.socialLinks.instagram} aria-label="Instagram" className="size-9 grid place-items-center rounded-lg bg-background hover:text-primary shadow-card"><Instagram className="size-4" /></a>
            <a href={company.socialLinks.linkedin} aria-label="LinkedIn" className="size-9 grid place-items-center rounded-lg bg-background hover:text-primary shadow-card"><Linkedin className="size-4" /></a>
            <a href={company.socialLinks.twitter} aria-label="Twitter" className="size-9 grid place-items-center rounded-lg bg-background hover:text-primary shadow-card"><Twitter className="size-4" /></a>
            <a href={company.socialLinks.youtube} aria-label="YouTube" className="size-9 grid place-items-center rounded-lg bg-background hover:text-primary shadow-card"><Youtube className="size-4" /></a>
          </div>
        </div>
        <div>
          <h4 className="font-semibold mb-3 text-sm">Company</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link to="/about" className="hover:text-foreground">About</Link></li>
            <li><Link to="/team" className="hover:text-foreground">Team</Link></li>
            <li><Link to="/portfolio" className="hover:text-foreground">Portfolio</Link></li>
            <li><Link to="/blog" className="hover:text-foreground">Blog</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-3 text-sm">Services</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            {company.services.slice(0, 6).map((s) => (
              <li key={s}><Link to="/services" className="hover:text-foreground">{s}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-3 text-sm">Contact</h4>
          <ul className="space-y-3 text-sm text-muted-foreground">
            <li className="flex items-start gap-2"><MapPin className="size-4 mt-0.5 shrink-0 text-primary" />{company.city}, {company.country}</li>
            <li className="flex items-center gap-2"><Phone className="size-4 text-primary" /><a href={`tel:${company.phone}`} className="hover:text-foreground">{company.phone}</a></li>
            <li className="flex items-center gap-2"><Mail className="size-4 text-primary" /><a href={`mailto:${company.email}`} className="hover:text-foreground">{company.email}</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} {company.companyName}. All rights reserved.</p>
          <div className="flex gap-5">
            <Link to="/privacy" className="hover:text-foreground">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-foreground">Terms & Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
