import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { NextStep } from "@/components/NextStep";
import { Icon } from "@/components/Icon";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Nechama Keller-Sabel, PMHNP-BC — Psychiatric Nurse Practitioner",
  description:
    "Meet Nechama Keller-Sabel, PMHNP-BC: Hunter-Bellevue trained, board-certified psychiatric mental health nurse practitioner caring for ages 7+ in Suffern, NY.",
  alternates: { canonical: "/nechama-keller-sabel" },
};

export default function ProviderPage() {
  return (
    <>
      <PageHeader
        eyebrow="Meet your provider"
        title={`${site.provider.name}, ${site.provider.credential}`}
        lede={site.provider.title}
        crumbs={[{ label: "About", href: "/about" }, { label: "Nechama Keller-Sabel", href: "/nechama-keller-sabel" }]}
      />

      <div className="container-site grid gap-14 py-16 lg:grid-cols-[.82fr_1.18fr] lg:py-24">
        <div>
          <div className="relative mx-auto aspect-[4/5] max-w-lg overflow-hidden rounded-[2.2rem] bg-stone shadow-lift">
            <Image
              src="/images/nechama-keller-sabel-portrait.jpg"
              alt="Nechama Keller-Sabel, PMHNP-BC"
              fill
              priority
              sizes="(max-width: 1024px) 90vw, 460px"
              className="object-cover"
            />
            <div className="absolute inset-0 ring-1 ring-inset ring-white/25" />
          </div>
          <div className="mt-5 rounded-[1.7rem] border border-evergreen/10 bg-white p-7 shadow-whisper">
            <h2 className="eyebrow">Credentials & experience</h2>
            <ul className="mt-5 space-y-4 text-sm text-charcoal-soft">
              {[
                "Board Certified Psychiatric Mental Health Nurse Practitioner (PMHNP-BC)",
                "Graduate of Hunter-Bellevue School of Nursing",
                "Licensed in New York",
                "Experience in inpatient psychiatric hospital and outpatient community settings",
              ].map((item) => (
                <li key={item} className="flex gap-3 leading-6">
                  <Icon name="check" className="mt-1 h-4 w-4 shrink-0 text-bronze" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <article className="space-y-7 lg:pt-4">
          <blockquote className="rounded-[1.8rem] border border-evergreen/10 bg-[#e8eee9] p-7 font-serif text-[clamp(1.55rem,2.5vw,2.25rem)] leading-snug text-evergreen-deep sm:p-9">
            “I have undertaken to try and help individuals restore their vitality and resume a life of meaning and purpose.”
          </blockquote>
          <p className="max-w-measure text-lg leading-8 text-charcoal-soft">
            Nechama is a licensed, board-certified Psychiatric Mental Health Nurse Practitioner. She studied and graduated from Hunter-Bellevue School of Nursing and has worked in inpatient psychiatric hospital settings as well as outpatient community clinics, caring for individuals throughout the lifespan.
          </p>
          <p className="max-w-measure leading-8 text-charcoal-soft">
            Depression, anxiety, trauma, hyperactivity, and stress are part of complicated lives—and in her view, treating them starts with compassion and context. Her approach emphasizes each person’s cultural background, life experience, and individual needs, with a philosophy that meaningful change remains possible with the right support and guidance.
          </p>
          <h2 className="pt-3 font-serif text-title text-evergreen-deep">How she practices</h2>
          <p className="max-w-measure leading-8 text-charcoal-soft">
            Her evaluations are comprehensive by design—considering medical history and, where clinically appropriate, laboratory and genetic information alongside symptoms and life circumstances. Treatment may combine medication with other therapeutic options, always with attention to restoring energy, motivation, and a genuine sense of self.
          </p>
          <p className="max-w-measure leading-8 text-charcoal-soft">
            She treats patients ages {site.provider.minAge} and up, offers flexible hours that accommodate school and work schedules, and collaborates with school administrators, primary care providers, therapists, and specialists when appropriate and with patient consent.
          </p>
          <div className="flex flex-wrap gap-3 pt-4">
            <Link href="/request-consultation" className="btn-primary">Request a Consultation</Link>
            <Link href="/approach" className="btn-secondary">Explore Our Approach</Link>
          </div>
        </article>
      </div>

      <NextStep secondary="approach" />
    </>
  );
}
