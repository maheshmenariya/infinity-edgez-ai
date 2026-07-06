import { createFileRoute } from "@tanstack/react-router";
import company from "@/data/companyData.json";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Terms & Conditions — Infinity Edgez.ai" },
      { name: "description", content: "Terms governing the use of our website and services." },
    ],
  }),
  component: Terms,
});

function Terms() {
  return (
    <article className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-20">
      <p className="text-xs uppercase tracking-widest text-primary font-semibold">Legal</p>
      <h1 className="mt-3 text-4xl md:text-5xl font-display font-bold">Terms & Conditions</h1>
      <p className="mt-4 text-muted-foreground">Last updated: {new Date().toLocaleDateString()}</p>
      <div className="mt-8 space-y-6 text-sm leading-relaxed">
        <p>These terms govern your use of the {company.companyName} website and services. By using our site or engaging us, you agree to these terms.</p>

        <section>
          <h2 className="text-xl font-semibold">Services</h2>
          <p className="mt-2 text-muted-foreground">We provide digital marketing and web development services as described on the Services page. Specific deliverables, timelines and pricing are set out in a separate proposal or statement of work.</p>
        </section>
        <section>
          <h2 className="text-xl font-semibold">Payments</h2>
          <p className="mt-2 text-muted-foreground">Unless otherwise agreed, projects are billed milestone-based or via monthly retainers. Invoices are payable within 7 days of issue.</p>
        </section>
        <section>
          <h2 className="text-xl font-semibold">Intellectual property</h2>
          <p className="mt-2 text-muted-foreground">On full payment, final deliverables created specifically for you are transferred to you. We retain rights to underlying tools, templates and showcase rights for our portfolio unless agreed otherwise.</p>
        </section>
        <section>
          <h2 className="text-xl font-semibold">Confidentiality</h2>
          <p className="mt-2 text-muted-foreground">We treat your business information as confidential. NDAs are available on request.</p>
        </section>
        <section>
          <h2 className="text-xl font-semibold">Liability</h2>
          <p className="mt-2 text-muted-foreground">Our total liability for any claim related to a project is limited to the fees paid for that project in the preceding three months.</p>
        </section>
        <section>
          <h2 className="text-xl font-semibold">Contact</h2>
          <p className="mt-2 text-muted-foreground">For questions about these terms, email {company.email}.</p>
        </section>
      </div>
    </article>
  );
}
