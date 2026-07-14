import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { NextStep } from "@/components/NextStep";
import { ReviewFlag } from "@/components/ReviewFlag";
import { Motif } from "@/components/Motif";

export const metadata: Metadata = {
  title: "Our Approach — Comprehensive, Unhurried Psychiatric Care",
  description:
    "How State of Mind Health practices psychiatry: thorough evaluation before treatment, honest use of testing, collaboration with your providers, and care that respects culture and faith.",
  alternates: { canonical: "/approach" },
};

const pillars = [
  {
    title: "Evaluation before treatment — always",
    body: "No treatment recommendation is made before a comprehensive evaluation: your current concerns, psychiatric and medical history, prior treatment, family history, sleep, and life context. This isn't ceremony. Most treatment failures we see began with a diagnosis made too quickly.",
    review: false,
  },
  {
    title: "Medication decisions from the complete picture",
    body: "When medication is recommended, the reasoning is explained — what it targets, what a fair trial looks like, what to watch for. Response is tracked honestly, plans change when evidence says so, and stopping a medication that isn't helping is treated as seriously as starting one.",
    review: false,
  },
  {
    title: "Testing that informs, never decides",
    body: "Where clinically appropriate, laboratory work or pharmacogenomic testing can add context — how your body may process certain medications, or whether a medical factor like thyroid function deserves attention. We're direct about limits: no test picks your medication, and we don't order testing that won't change anything.",
    review: true,
  },
  {
    title: "Medical and hormonal threads, taken seriously",
    body: "Some psychiatric symptoms travel with medical ones — hormonal transitions such as the postpartum period or perimenopause, thyroid conditions, medication effects. When your history points that way, we look, and we coordinate with your physician or specialist rather than working past our scope.",
    review: true,
  },
  {
    title: "Culture and faith are clinical context, not obstacles",
    body: "Religious observance, cultural background, and family structure shape how symptoms are experienced and what treatment fits a life. We provide discreet, respectful care for observant patients and families, and we consider it a core competence — not an accommodation.",
    review: false,
  },
  {
    title: "Collaboration is built in",
    body: "With your consent, we coordinate with your therapist, primary care provider, pediatrician, or your child's school. Care works better when everyone helping you works from the same picture — and when someone else is better positioned to help, we say so.",
    review: false,
  },
];

export default function ApproachPage() {
  return (
    <>
      <PageHeader
        eyebrow="Our approach"
        title="Thorough is the treatment philosophy"
        lede="Six commitments shape every evaluation and every plan at State of Mind Health. None of them are slogans — each one changes what actually happens in the room."
        crumbs={[{ label: "Our Approach", href: "/approach" }]}
      />

      <div className="container-site py-14">
        <div className="relative">
          <Motif className="pointer-events-none absolute -top-4 right-0 hidden w-80 opacity-50 xl:block" />
          <ol className="max-w-3xl space-y-12">
            {pillars.map((p, i) => (
              <li key={p.title} className="grid gap-4 sm:grid-cols-[3.5rem_1fr]">
                <span aria-hidden="true" className="font-serif text-3xl text-bronze">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  {p.review && <ReviewFlag />}
                  <h2 className="font-serif text-title text-evergreen-deep">{p.title}</h2>
                  <p className="mt-3 max-w-measure leading-relaxed text-charcoal-soft">{p.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-16 max-w-3xl rounded-sm border border-stone-deep bg-ivory-deep p-8">
          <h2 className="font-serif text-title text-evergreen-deep">What this means for you</h2>
          <p className="mt-3 max-w-measure leading-relaxed text-charcoal-soft">
            Expect your first appointment to be longer and more detailed than you may be used to.
            Expect questions about your body, not just your mood. Expect honest answers about what we
            know, what we don't, and what testing can and cannot add. And expect a plan you understand
            and agreed to — because the person who has to live with it is you.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link href="/new-patients/what-to-expect" className="btn-secondary">Learn What to Expect</Link>
            <Link href="/services" className="btn-quiet">Browse services</Link>
          </div>
        </div>
      </div>

      <NextStep secondary="expect" />
    </>
  );
}
