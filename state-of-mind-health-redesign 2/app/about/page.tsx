import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { NextStep } from "@/components/NextStep";
import { Icon } from "@/components/Icon";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About the Practice",
  description:
    "State of Mind Health is a private psychiatric practice in Suffern, NY — personal, discreet, and built around comprehensive evaluation for patients ages 7 and up.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About the practice"
        title="A private practice, on purpose"
        lede="State of Mind Health was built as an alternative to high-volume psychiatric care: one provider, unhurried appointments, and a commitment to seeing the person behind the symptoms."
        crumbs={[{ label: "About", href: "/about" }]}
      />

      <div className="container-site grid gap-14 py-16 lg:grid-cols-[1.2fr_.8fr] lg:py-24">
        <article className="space-y-7">
          <p className="max-w-measure text-lg leading-8 text-charcoal-soft">
            Many people who reach out have been somewhere else first—a large clinic where appointments felt hurried, a telehealth platform where continuity was difficult, or a treatment plan that never quite fit. The practice exists because psychiatric care can be done differently: personally, thoroughly, and with enough time to understand the person behind the symptoms.
          </p>
          <p className="max-w-measure leading-8 text-charcoal-soft">
            State of Mind Health is an outpatient psychiatric practice in Suffern, New York, led by{" "}
            <Link href="/nechama-keller-sabel" className="link-quiet font-semibold">
              {site.provider.name}, {site.provider.credential}
            </Link>
            , serving children from age {site.provider.minAge}, adolescents, and adults—in person at the Rockland County office and by telehealth for patients located in New York.
          </p>
          <h2 className="pt-3 font-serif text-title text-evergreen-deep">What guides the practice</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              ["Understanding before treating", "Every patient begins with a comprehensive evaluation, not a symptom checklist."],
              ["Continuity matters", "Care is built around one provider who learns the full story over time."],
              ["Privacy is part of care", "Discretion is considered in the office experience, communication, and website design."],
              ["Collaboration over silos", "Therapists, physicians, specialists, and schools can be partners in care with consent."],
              ["Respect for culture and faith", "Recommendations should fit the person’s values, background, and daily life."],
              ["Honest follow-up", "Treatment decisions are revisited as real-life response provides new information."],
            ].map(([title, text]) => (
              <div key={title} className="rounded-[1.6rem] border border-evergreen/10 bg-white p-6 shadow-whisper">
                <Icon name="check" className="h-5 w-5 text-bronze" />
                <h3 className="mt-4 font-serif text-xl text-evergreen-deep">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-charcoal-soft">{text}</p>
              </div>
            ))}
          </div>
        </article>

        <aside className="space-y-5">
          <div className="relative aspect-[4/4.5] overflow-hidden rounded-[2.2rem] shadow-lift">
            <Image
              src="/images/suffern-office.webp"
              alt="State of Mind Health consultation office"
              fill
              sizes="(max-width: 1024px) 100vw, 420px"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_45%,rgba(16,47,39,.72)_100%)]" />
            <div className="absolute inset-x-6 bottom-6 rounded-2xl border border-white/15 bg-evergreen-deep/80 p-5 text-ivory backdrop-blur-md">
              <p className="text-xs font-bold uppercase tracking-[.16em] text-bronze-soft">The office</p>
              <p className="mt-2 font-serif text-xl">Comfortable, private, and located on Route 59 in Suffern.</p>
            </div>
          </div>
          <div className="rounded-[1.7rem] border border-evergreen/10 bg-[#e8eee9] p-7">
            <h2 className="eyebrow">At a glance</h2>
            <dl className="mt-5 space-y-4 text-sm">
              <div><dt className="font-bold text-evergreen-deep">Location</dt><dd className="mt-1 text-charcoal-soft">{site.address.street}, {site.address.city}, {site.address.state} {site.address.zip}</dd></div>
              <div><dt className="font-bold text-evergreen-deep">Telehealth</dt><dd className="mt-1 text-charcoal-soft">For patients located in New York</dd></div>
              <div><dt className="font-bold text-evergreen-deep">Ages</dt><dd className="mt-1 text-charcoal-soft">{site.provider.minAge} and up</dd></div>
              <div><dt className="font-bold text-evergreen-deep">Phone</dt><dd className="mt-1"><a href={site.phoneHref} className="link-quiet">{site.phoneDisplay}</a></dd></div>
            </dl>
          </div>
        </aside>
      </div>

      <NextStep secondary="approach" />
    </>
  );
}
