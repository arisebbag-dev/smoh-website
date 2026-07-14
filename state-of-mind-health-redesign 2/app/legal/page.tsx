import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { legalPages } from "@/lib/legal";

export const metadata: Metadata = {
  title: "Policies & Legal Information",
  description:
    "All State of Mind Health policies: privacy, HIPAA notice, terms of use, accessibility, medical disclaimer, office and financial policies, telehealth, and crisis resources.",
  alternates: { canonical: "/legal" },
};

export default function LegalIndexPage() {
  return (
    <>
      <PageHeader
        eyebrow="Policies"
        title="The fine print, kept readable"
        lede="Every policy that governs this website and the practical side of care — written to be understood, not just posted."
        crumbs={[{ label: "Policies", href: "/legal" }]}
      />
      <div className="container-site py-14">
        <ul className="grid max-w-4xl gap-4 sm:grid-cols-2">
          {legalPages.map((l) => (
            <li key={l.slug}>
              <Link
                href={`/legal/${l.slug}`}
                className="group block h-full rounded-sm border border-stone-deep bg-ivory-deep p-6 transition-colors hover:border-evergreen/40"
              >
                <h2 className="font-sans font-semibold text-evergreen group-hover:text-evergreen-deep">{l.title}</h2>
                <p className="mt-1.5 text-sm leading-relaxed text-charcoal-soft">{l.summary}</p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
