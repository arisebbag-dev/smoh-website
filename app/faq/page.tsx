import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { Accordion } from "@/components/Accordion";
import { NextStep } from "@/components/NextStep";
import { faqs } from "@/lib/faqs";
import { site } from "@/lib/site";
import { FaqJsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description:
    "Answers about becoming a patient at State of Mind Health: fees and superbills, telehealth eligibility, ages seen, first appointments, privacy, and coordination of care.",
  alternates: { canonical: "/faq" },
};

const categories = ["Getting started", "Appointments", "Fees & insurance", "Care & privacy"] as const;

export default function FaqPage() {
  return (
    <>
      <FaqJsonLd />
      <PageHeader
        eyebrow="FAQ"
        title="Ask us anything — these came first"
        lede="Every question here is one the office actually gets. If yours isn't answered, call — a real person picks up, and no question is too small."
        crumbs={[{ label: "FAQ", href: "/faq" }]}
      />

      <div className="container-site py-14">
        <div className="max-w-3xl space-y-12">
          {categories.map((cat) => {
            const items = faqs.filter((f) => f.category === cat);
            if (!items.length) return null;
            return (
              <section key={cat} aria-labelledby={`faq-${cat.replace(/\W+/g, "-")}`}>
                <h2 id={`faq-${cat.replace(/\W+/g, "-")}`} className="font-serif text-title text-evergreen-deep">
                  {cat}
                </h2>
                <div className="mt-4">
                  <Accordion items={items.map(({ q, a, review }) => ({ q, a, review }))} />
                </div>
              </section>
            );
          })}
        </div>
        <p className="mt-10 max-w-measure text-charcoal-soft">
          Still wondering about something? Call{" "}
          <a href={site.phoneHref} className="link-quiet font-medium">{site.phoneDisplay}</a> or email{" "}
          <a href={`mailto:${site.email}`} className="link-quiet">{site.email}</a>.
        </p>
      </div>

      <NextStep secondary="call" />
    </>
  );
}
