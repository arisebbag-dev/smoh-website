import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { NextStep } from "@/components/NextStep";
import { conditions } from "@/lib/conditions";

export const metadata: Metadata = {
  title: "Conditions We Treat",
  description:
    "Anxiety, depression, ADHD, OCD, mood disorders, and irritability — evaluated and treated in context at State of Mind Health in Suffern, NY, for ages 7 and up.",
  alternates: { canonical: "/conditions" },
};

export default function ConditionsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Conditions we treat"
        title="Your diagnosis is a starting point, not a label"
        lede="These pages explain the conditions we treat most often — in plain language, with honesty about how evaluation and treatment actually work. They're educational, not diagnostic: only an evaluation can tell you what applies to you."
        crumbs={[{ label: "Conditions", href: "/conditions" }]}
      />

      <div className="container-site py-14">
        <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {conditions.map((c) => (
            <li key={c.slug}>
              <Link
                href={`/conditions/${c.slug}`}
                className="group flex h-full flex-col rounded-sm border border-stone-deep bg-ivory-deep p-7 transition-all duration-200 ease-calm hover:border-evergreen/40 hover:shadow-whisper"
              >
                <h2 className="font-serif text-title text-evergreen transition-colors group-hover:text-evergreen-deep">
                  {c.name}
                </h2>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-charcoal-soft">{c.short}</p>
                <span className="mt-4 font-sans text-sm font-semibold text-evergreen">
                  Read more <span aria-hidden="true" className="inline-block transition-transform group-hover:translate-x-1">→</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-10 max-w-measure rounded-sm border border-stone-deep bg-ivory-deep p-6 text-sm leading-relaxed text-charcoal-soft">
          <strong className="font-semibold text-charcoal">Don't see your situation?</strong> These are
          the most common reasons people come to us, not an exhaustive list. Call the office at{" "}
          <a href="tel:+18456537300" className="link-quiet font-medium">(845) 653-7300</a> and we'll
          tell you honestly whether the practice is a fit — and point you elsewhere if it isn't.
        </div>
      </div>

      <NextStep secondary="call" />
    </>
  );
}
