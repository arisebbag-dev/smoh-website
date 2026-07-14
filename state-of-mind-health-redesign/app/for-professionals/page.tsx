import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { NextStep } from "@/components/NextStep";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "For Referring Professionals",
  description:
    "Refer a patient to State of Mind Health: psychiatric evaluation and medication management for ages 7+ in Suffern, NY, with communication back to referring therapists, physicians, and schools.",
  alternates: { canonical: "/for-professionals" },
};

export default function ProfessionalsPage() {
  return (
    <>
      <PageHeader
        eyebrow="For referring professionals"
        title="Referrals that don't disappear into a void"
        lede="Therapists, physicians, pediatricians, and school professionals: when you refer a patient here, you'll know what happened — and your role in their care is respected, not replaced."
        crumbs={[{ label: "For Referring Professionals", href: "/for-professionals" }]}
      />

      <div className="container-site grid gap-12 py-14 lg:grid-cols-[1.7fr_1fr]">
        <div className="space-y-6">
          <h2 className="font-serif text-title text-evergreen-deep">Who we're a good referral for</h2>
          <ul className="max-w-measure space-y-3">
            {[
              "Therapy clients (ages 7+) who may benefit from psychiatric evaluation or medication management alongside their work with you",
              "Primary care or pediatric patients whose psychiatric needs have outgrown what's practical to manage in your setting",
              "Patients with complicated medication histories who need an unhurried re-evaluation",
              "Situations where medical, hormonal, or pharmacogenomic considerations may be relevant to psychiatric treatment",
              "Students whose families need a prescriber willing to coordinate with the school",
            ].map((item) => (
              <li key={item} className="flex gap-3 leading-relaxed text-charcoal-soft">
                <span aria-hidden="true" className="mt-[0.72em] h-px w-4 shrink-0 bg-bronze" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <h2 className="pt-2 font-serif text-title text-evergreen-deep">How to refer</h2>
          <ol className="max-w-measure space-y-3">
            {[
              "Call the office directly — professional calls are welcome — or have the patient/family submit a consultation request naming you as the referral source.",
              "A brief summary helps: your concern, what's been tried, and your goals for the referral. Send records only after consent is in place.",
              "The office confirms fit and availability with the family, explains the out-of-network model, and schedules the evaluation.",
              "With patient consent, you'll receive communication after the evaluation and relevant updates as care proceeds.",
            ].map((step, i) => (
              <li key={step} className="flex gap-3 leading-relaxed text-charcoal-soft">
                <span className="font-serif text-bronze">{i + 1}.</span>
                <span>{step}</span>
              </li>
            ))}
          </ol>

          <h2 className="pt-2 font-serif text-title text-evergreen-deep">What your patient should know</h2>
          <p className="max-w-measure leading-relaxed text-charcoal-soft">
            The practice is out-of-network, provides superbills for possible reimbursement, and
            explains fees before scheduling — patients are never surprised. In-person care is in
            Suffern; telehealth is available for patients located in New York. Sharing our{" "}
            <Link href="/new-patients" className="link-quiet">New Patients page</Link> with the family
            usually answers most questions before they call.
          </p>
        </div>

        <aside className="space-y-5">
          <div className="rounded-sm border border-evergreen/20 bg-evergreen-tint/40 p-6">
            <h2 className="font-serif text-lg font-semibold text-evergreen-deep">Professional line</h2>
            <p className="mt-2 text-sm leading-relaxed text-charcoal-soft">
              Call the office and identify yourself as a referring professional — calls are returned
              promptly.
            </p>
            <a href={site.phoneHref} className="btn-primary mt-4 w-full">
              {site.phoneDisplay}
            </a>
            <a href={`mailto:${site.email}`} className="btn-quiet mt-2 w-full">
              {site.email}
            </a>
          </div>
          <div className="rounded-sm border border-stone-deep bg-ivory-deep p-6 text-sm leading-relaxed text-charcoal-soft">
            <h2 className="eyebrow">Provider</h2>
            <p className="mt-2">
              <Link href="/nechama-keller-sabel" className="link-quiet font-medium">
                {site.provider.name}, {site.provider.credential}
              </Link>
              <br />
              {site.provider.title}. Hunter-Bellevue trained; inpatient and outpatient experience;
              ages {site.provider.minAge}+.
            </p>
          </div>
          <div className="rounded-sm border border-stone-deep bg-ivory-deep p-6 text-sm leading-relaxed text-charcoal-soft">
            <h2 className="eyebrow">Consultation for clinicians</h2>
            <p className="mt-2">
              Beyond referrals, the practice offers{" "}
              <Link href="/services/collaborative-consultation" className="link-quiet">
                collaborative consultation
              </Link>{" "}
              — a psychiatric perspective on cases you're managing.
            </p>
          </div>
        </aside>
      </div>

      <NextStep
        heading="Have a patient in mind?"
        body="Call the professional line, or point the family to the consultation request — either path gets a prompt response."
        secondary="call"
      />
    </>
  );
}
