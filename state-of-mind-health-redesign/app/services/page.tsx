import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { NextStep } from "@/components/NextStep";
import { services } from "@/lib/services";

export const metadata: Metadata = {
  title: "Psychiatric Services in Suffern, NY",
  description:
    "All services at State of Mind Health: comprehensive evaluation, medication management, genetic and hormonal testing, child & adolescent care, telepsychiatry, and consultation.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Services"
        title="Every service starts from the same place: understanding"
        lede="Eight ways we help, all resting on one foundation — a comprehensive evaluation that ensures whatever we do next actually fits you."
        crumbs={[{ label: "Services", href: "/services" }]}
      />

      <div className="container-site py-14">
        <ul className="grid gap-6 md:grid-cols-2">
          {services.map((s, i) => (
            <li key={s.slug}>
              <Link
                href={`/services/${s.slug}`}
                className="group flex h-full flex-col rounded-sm border border-stone-deep bg-ivory-deep p-7 transition-all duration-200 ease-calm hover:border-evergreen/40 hover:shadow-whisper"
              >
                <span className="font-serif text-sm text-bronze">{String(i + 1).padStart(2, "0")}</span>
                <h2 className="mt-2 font-serif text-title text-evergreen transition-colors group-hover:text-evergreen-deep">
                  {s.name}
                </h2>
                <p className="mt-2 flex-1 leading-relaxed text-charcoal-soft">{s.short}</p>
                <span className="mt-4 font-sans text-sm font-semibold text-evergreen">
                  Learn more <span aria-hidden="true" className="inline-block transition-transform group-hover:translate-x-1">→</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-8 max-w-measure text-sm text-charcoal-muted">
          Out-of-network practice — detailed superbills provided for possible reimbursement.{" "}
          <Link href="/new-patients/fees-insurance-superbills" className="link-quiet">How fees work</Link>
        </p>
      </div>

      <NextStep secondary="call" />
    </>
  );
}
