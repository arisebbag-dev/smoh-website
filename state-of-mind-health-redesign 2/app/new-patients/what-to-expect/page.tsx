import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { NextStep } from "@/components/NextStep";
import { ReviewFlag } from "@/components/ReviewFlag";

export const metadata: Metadata = {
  title: "What to Expect at Your First Appointment",
  description:
    "A step-by-step walkthrough of your first psychiatric evaluation at State of Mind Health: what you'll be asked, what to bring, how it ends, and what happens after.",
  alternates: { canonical: "/new-patients/what-to-expect" },
};

export default function WhatToExpectPage() {
  return (
    <>
      <PageHeader
        eyebrow="New patients"
        title="What the first appointment is actually like"
        lede="Most anxiety about psychiatric care is anxiety about the unknown. So here's the whole visit, demystified — before you ever walk in or log on."
        crumbs={[
          { label: "New Patients", href: "/new-patients" },
          { label: "What to Expect", href: "/new-patients/what-to-expect" },
        ]}
      />

      <div className="container-site py-14">
        <div className="max-w-measure space-y-6">
          <h2 className="font-serif text-title text-evergreen-deep">Before the visit</h2>
          <p className="leading-relaxed text-charcoal-soft">
            After the office confirms your appointment, you'll complete registration through the
            practice's secure patient system. It's worth gathering a few things: a list of current
            medications and doses, anything you know about past psychiatric treatment, recent lab
            results if you have them, and — for a child or teen — school reports or prior evaluations.
            Write your questions down; everyone forgets them in the moment.
          </p>

          <h2 className="pt-2 font-serif text-title text-evergreen-deep">The conversation</h2>
          <p className="leading-relaxed text-charcoal-soft">
            The evaluation is a structured but human conversation. You'll talk about what brought you
            in, when it started, and how it's affecting your life. Expect questions about sleep,
            appetite, energy, concentration, and mood — and about your medical history, because
            physical health shapes mental health. You set the pace. If something is hard to talk
            about, say so; it can wait until trust is built.
          </p>
          <p className="leading-relaxed text-charcoal-soft">
            For children and teens, the visit typically includes time with the family together and,
            depending on age, time for the young person to speak privately. Parents are part of every
            decision.
          </p>

          <h2 className="pt-2 font-serif text-title text-evergreen-deep">How it ends</h2>
          <p className="leading-relaxed text-charcoal-soft">
            Your provider shares her clinical impressions in plain language and walks through options —
            which might include medication, laboratory or genetic testing where it would genuinely add
            information, a therapy referral, coordination with your other providers, or a period of
            monitoring. You leave understanding what comes next and why. If anything is unclear, ask.
          </p>

          <h2 className="pt-2 font-serif text-title text-evergreen-deep">After the visit</h2>
          <p className="leading-relaxed text-charcoal-soft">
            Follow-up scheduling depends on your plan — more frequent when starting or adjusting
            treatment, spaced out once things are stable. Superbills for out-of-network reimbursement
            are provided for your visits, and with your consent, relevant updates are shared with your
            therapist or physician.
          </p>

          <div className="rounded-sm border border-stone-deep bg-ivory-deep p-5 text-sm leading-relaxed text-charcoal-soft">
            <ReviewFlag label="Office to confirm" />
            <p>
              Appointment length, current fees, and registration steps are confirmed by the office when
              you book. Details on this page describe the general shape of a first visit, not a
              guarantee of any specific service.
            </p>
          </div>

          <p className="leading-relaxed text-charcoal-soft">
            Still have questions? The <Link href="/faq" className="link-quiet">FAQ</Link> covers fees,
            insurance, telehealth, and privacy — or just{" "}
            <Link href="/contact" className="link-quiet">call the office</Link>.
          </p>
        </div>
      </div>

      <NextStep />
    </>
  );
}
