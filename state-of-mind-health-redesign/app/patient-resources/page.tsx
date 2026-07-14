import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { NextStep } from "@/components/NextStep";
import { articles } from "@/lib/articles";

export const metadata: Metadata = {
  title: "Patient Resources & Articles",
  description:
    "Plain-language articles from State of Mind Health: first evaluations, medication management, pharmacogenomic testing, out-of-network benefits, hormones and mood, and preparing children for appointments.",
  alternates: { canonical: "/patient-resources" },
};

export default function ResourcesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Patient resources"
        title="Understand your care before you need to"
        lede="Plain-language writing on the questions patients actually have — no jargon walls, no scare tactics, no overselling. All medical content is reviewed by the provider before publication."
        crumbs={[{ label: "Patient Resources", href: "/patient-resources" }]}
      />

      <div className="container-site py-14">
        <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {articles.map((a) => (
            <li key={a.slug}>
              <Link
                href={`/patient-resources/${a.slug}`}
                className="group flex h-full flex-col rounded-sm border border-stone-deep bg-ivory-deep p-7 transition-all duration-200 ease-calm hover:border-evergreen/40 hover:shadow-whisper"
              >
                <p className="eyebrow">{a.category}</p>
                <h2 className="mt-2 font-serif text-[1.25rem] leading-snug text-evergreen transition-colors group-hover:text-evergreen-deep">
                  {a.title}
                </h2>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-charcoal-soft">{a.summary}</p>
                <span className="mt-4 font-sans text-sm font-semibold text-evergreen">
                  Read article <span aria-hidden="true" className="inline-block transition-transform group-hover:translate-x-1">→</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-10 max-w-measure text-sm text-charcoal-muted">
          Articles are educational and not medical advice — see our{" "}
          <Link href="/legal/medical-disclaimer" className="link-quiet">medical disclaimer</Link>. For
          crisis resources, see{" "}
          <Link href="/legal/crisis-resources" className="link-quiet">Crisis &amp; Emergency Resources</Link>.
        </p>
      </div>

      <NextStep secondary="expect" />
    </>
  );
}
