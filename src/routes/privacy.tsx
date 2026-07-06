import { createFileRoute } from "@tanstack/react-router";
import company from "@/data/companyData.json";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy — Infinity Edgez.ai" },
      { name: "description", content: "How we collect, use and protect your data." },
    ],
  }),
  component: Privacy,
});

function Privacy() {
  return (
    <article className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-20 prose-styling">
      <p className="text-xs uppercase tracking-widest text-primary font-semibold">Legal</p>
      <h1 className="mt-3 text-4xl md:text-5xl font-display font-bold">Privacy Policy</h1>
      <p className="mt-4 text-muted-foreground">Last updated: {new Date().toLocaleDateString()}</p>
      <div className="mt-8 space-y-6 text-sm leading-relaxed">
        <p>This page is maintained by {company.companyName} to describe how we handle information you share with us through this website and our services.</p>

        <section>
          <h2 className="text-xl font-semibold">Information we collect</h2>
          <p className="mt-2 text-muted-foreground">When you contact us or subscribe to updates, we collect details you provide such as your name, email, phone number and project information. We also collect basic analytics about how visitors use our website.</p>
        </section>
        <section>
          <h2 className="text-xl font-semibold">How we use information</h2>
          <p className="mt-2 text-muted-foreground">We use your information to respond to inquiries, deliver our services, improve our website and send relevant updates if you opt in.</p>
        </section>
        <section>
          <h2 className="text-xl font-semibold">Cookies</h2>
          <p className="mt-2 text-muted-foreground">We use essential cookies to operate the site and optional analytics cookies to understand traffic. You can decline non-essential cookies via the cookie banner.</p>
        </section>
        <section>
          <h2 className="text-xl font-semibold">Sharing</h2>
          <p className="mt-2 text-muted-foreground">We do not sell your data. We may share information with service providers strictly to operate our business (e.g. email delivery, analytics) under appropriate safeguards.</p>
        </section>
        <section>
          <h2 className="text-xl font-semibold">Your rights</h2>
          <p className="mt-2 text-muted-foreground">You can request access, correction or deletion of your personal information by emailing <a className="text-primary underline" href={`mailto:${company.email}`}>{company.email}</a>.</p>
        </section>
        <section>
          <h2 className="text-xl font-semibold">Contact</h2>
          <p className="mt-2 text-muted-foreground">Questions? Email {company.email} or call {company.phone}.</p>
        </section>
      </div>
    </article>
  );
}
