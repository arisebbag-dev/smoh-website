import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { NextStep } from "@/components/NextStep";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "New Patients — Getting Started",
  description:
    "How to become a patient at State of Mind Health in Suffern, NY: a simple callback request, an honest fit conversation, then a comprehensive first evaluation.",
  alternates: { canonical: "/new-patients" },
};

const steps = [
  {
    title: "Send a request or call",
    body: "Use the consultation-request form — it takes under a minute and asks nothing clinical — or call the office directly. Either works.",
    link: { label: "Request a consultation", href: "/request-consultation" },
  },
  {
    title: "The fit conversation",
    body: "The office calls you back, usually within one business day, to check the practical things: age, location, what you're looking for, provider availability — and to explain fees clearly. You can ask anything. Nothing is booked until you're comfortable.",
    link: { label: "Fees, insurance & superbills", href: "/new-patients/fees-insurance-superbills" },
  },
  {
    title: "Secure registration",
    body: "If it's a fit, you complete registration through the practice's secure patient system — that's where clinical history belongs, never in website forms.",
    link: null,
  },
  {
    title: "Your comprehensive evaluation",
    body: "An unhurried first appointment covering your story, health, and goals — ending with impressions, options, and a plan you understand.",
    link: { label: "What to expect, step by step", href: "/new-patients/what-to-expect" },
  },
];

export default function NewPatientsPage() {
  return (
    <>
      <PageHeader
        eyebrow="New patients"
        title="Starting is simpler than you think"
        lede="Four steps from first contact to first appointment — designed so you always know what happens next, what it costs, and what's expected of you. Which, at the start, is almost nothing."
        crumbs={[{ label: "New Patients", href: "/new-patients" }]}
      />

      <div className="container-site py-14">
        <ol className="max-w-3xl space-y-10">
          {steps.map((s, i) => (
            <li key={s.title} className="grid gap-4 sm:grid-cols-[3.5rem_1fr]">
              <span aria-hidden="true" className="flex h-11 w-11 items-center justify-center rounded-full border border-evergreen/30 font-serif text-lg text-evergreen">
                {i + 1}
              </span>
              <div>
                <h2 className="font-serif text-title text-evergreen-deep">{s.title}</h2>
                <p className="mt-2 max-w-measure leading-relaxed text-charcoal-soft">{s.body}</p>
                {s.link && (
                  <Link href={s.link.href} className="btn-quiet mt-2 !px-0">
                    {s.link.label} →
                  </Link>
                )}
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-14 grid max-w-3xl gap-5 sm:grid-cols-2">
          <div className="rounded-sm border border-stone-deep bg-ivory-deep p-6 text-sm leading-relaxed text-charcoal-soft">
            <h2 className="font-sans font-semibold text-charcoal">Who we can see</h2>
            <p className="mt-2">
              Ages {site.provider.minAge}+ · In person in {site.address.city}, NY · Telehealth for
              patients located in New York. If that's not you, call anyway — we'll point you somewhere
              good.
            </p>
          </div>
          <div className="rounded-sm border border-stone-deep bg-ivory-deep p-6 text-sm leading-relaxed text-charcoal-soft">
            <h2 className="font-sans font-semibold text-charcoal">Have questions first?</h2>
            <p className="mt-2">
              The <Link href="/faq" className="link-quiet">FAQ</Link> answers the common ones, and the
              office is happy to talk before you decide anything:{" "}
              <a href={site.phoneHref} className="link-quiet font-medium">{site.phoneDisplay}</a>.
            </p>
          </div>
        </div>
      </div>

      <NextStep secondary="expect" />
    </>
  );
}
