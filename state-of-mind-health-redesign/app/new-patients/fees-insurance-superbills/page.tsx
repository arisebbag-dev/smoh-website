import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { NextStep } from "@/components/NextStep";
import { ReviewFlag } from "@/components/ReviewFlag";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Fees, Insurance & Superbills",
  description:
    "State of Mind Health is an out-of-network practice: payment at time of service, detailed superbills for possible reimbursement, and fees explained before anything is scheduled.",
  alternates: { canonical: "/new-patients/fees-insurance-superbills" },
};

export default function FeesPage() {
  return (
    <>
      <PageHeader
        eyebrow="New patients"
        title="How fees and insurance work here"
        lede="We're an out-of-network practice — a deliberate choice that keeps appointments unhurried and decisions clinical. Here's exactly what that means for your wallet, with no fine print."
        crumbs={[
          { label: "New Patients", href: "/new-patients" },
          { label: "Fees, Insurance & Superbills", href: "/new-patients/fees-insurance-superbills" },
        ]}
      />

      <div className="container-site grid gap-12 py-14 lg:grid-cols-[1.7fr_1fr]">
        <div className="space-y-6">
          <h2 className="font-serif text-title text-evergreen-deep">What out-of-network means</h2>
          <p className="max-w-measure leading-relaxed text-charcoal-soft">
            We don't participate in insurance networks or bill insurers directly. You pay at the time
            of service, and we give you a <strong className="font-semibold text-charcoal">superbill</strong> —
            a detailed receipt with the provider details, dates, and codes your insurer needs. If your
            plan includes out-of-network mental health benefits, you submit the superbill and your
            insurer reimburses you directly, often for a meaningful portion of the cost.
          </p>

          <h2 className="pt-2 font-serif text-title text-evergreen-deep">Why we work this way</h2>
          <p className="max-w-measure leading-relaxed text-charcoal-soft">
            In-network care comes with constraints patients rarely see: pressure toward shorter visits
            and treatment shaped by billing rules. Staying out-of-network lets this practice keep
            evaluations long, follow-ups honest, and decisions between you and your provider. It's a
            real trade-off — and you deserve to weigh it with clear information.
          </p>

          <h2 className="pt-2 font-serif text-title text-evergreen-deep">Five questions to ask your insurer</h2>
          <ol className="max-w-measure list-none space-y-2.5">
            {[
              "Do I have out-of-network benefits for outpatient mental health?",
              "What's my out-of-network deductible, and how much have I met this year?",
              "After the deductible, what percentage do you reimburse — and of what “allowed amount”?",
              "How do I submit a superbill, and what's the deadline?",
              "Is pre-authorization needed for outpatient psychiatric visits?",
            ].map((q, i) => (
              <li key={q} className="flex gap-3 leading-relaxed text-charcoal-soft">
                <span className="font-serif text-bronze">{i + 1}.</span>
                <span>{q}</span>
              </li>
            ))}
          </ol>
          <p className="max-w-measure text-sm text-charcoal-muted">
            Our article{" "}
            <Link href="/patient-resources/understanding-out-of-network-benefits-superbills" className="link-quiet">
              Understanding Out-of-Network Benefits and Superbills
            </Link>{" "}
            walks through the whole process.
          </p>

          <h2 className="pt-2 font-serif text-title text-evergreen-deep">Current fees</h2>
          <div className="max-w-measure rounded-sm border border-stone-deep bg-ivory-deep p-5 text-sm leading-relaxed text-charcoal-soft">
            <ReviewFlag label="Office to confirm — fees not published without approval" />
            <p>
              The office explains current fees for initial evaluations and follow-up visits during your
              callback, before anything is scheduled. Whether to publish specific fees on this page is
              the practice's decision; the site is ready either way.
            </p>
          </div>

          <h2 className="pt-2 font-serif text-title text-evergreen-deep">Cancellations</h2>
          <p className="max-w-measure leading-relaxed text-charcoal-soft">
            Please give as much notice as you can if you need to reschedule — the time is held for
            you. Cancellation windows and any late fees are explained before your first visit and in
            our <Link href="/legal/financial-cancellation-policies" className="link-quiet">financial policies</Link>.
          </p>
        </div>

        <aside className="space-y-5">
          <div className="rounded-sm border border-evergreen/20 bg-evergreen-tint/40 p-6">
            <h2 className="font-serif text-lg font-semibold text-evergreen-deep">No-surprise promise</h2>
            <p className="mt-2 text-sm leading-relaxed text-charcoal-soft">
              Every cost is explained before you commit to anything. If a fee ever seems unclear, ask —
              the office would rather explain twice than surprise you once.
            </p>
            <a href={site.phoneHref} className="btn-secondary mt-4 w-full">
              Call {site.phoneDisplay}
            </a>
          </div>
          <div className="rounded-sm border border-stone-deep bg-ivory-deep p-6 text-sm leading-relaxed text-charcoal-soft">
            <h2 className="eyebrow">Good-faith estimates</h2>
            <p className="mt-2">
              Under federal law, uninsured and self-pay patients may request a good-faith estimate of
              expected charges before care. Ask the office and one will be provided. [COUNSEL TO
              CONFIRM FINAL NO-SURPRISES-ACT LANGUAGE]
            </p>
          </div>
        </aside>
      </div>

      <NextStep secondary="call" />
    </>
  );
}
