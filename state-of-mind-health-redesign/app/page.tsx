import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Accordion } from "@/components/Accordion";
import { Icon } from "@/components/Icon";
import { BrandSymbol } from "@/components/BrandMark";
import { conditions } from "@/lib/conditions";
import { faqs } from "@/lib/faqs";
import { services } from "@/lib/services";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Psychiatric Care in Suffern, NY | State of Mind Health",
  description:
    "Thoughtful psychiatric evaluation and medication management for children, adolescents, and adults in Suffern, NY, with telehealth across New York.",
  alternates: { canonical: "/" },
};

const serviceIcons = ["conversation", "medication", "family", "adult", "telehealth", "testing"] as const;
const featuredServices = [
  "comprehensive-psychiatric-evaluation",
  "medication-management",
  "child-adolescent-psychiatry",
  "adult-psychiatry",
  "telepsychiatry",
  "genetic-testing",
];

const pictureFactors = [
  "Your story",
  "Physical health",
  "Sleep",
  "Hormonal factors",
  "Family & relationships",
  "Culture & faith",
  "Past medication response",
  "Personal goals",
];

const journey = [
  {
    number: "01",
    title: "Send a confidential request",
    text: "Share only the basics needed for the office to contact you. No medical details are requested online.",
  },
  {
    number: "02",
    title: "Speak with the office",
    text: "Ask questions, discuss fit, fees, and scheduling, and decide whether you would like to move forward.",
  },
  {
    number: "03",
    title: "Attend a complete evaluation",
    text: "A thoughtful first visit explores your concerns, history, health, and the context around what you are experiencing.",
  },
  {
    number: "04",
    title: "Build a plan together",
    text: "Recommendations are explained clearly and shaped with you—not handed to you as a one-size-fits-all answer.",
  },
  {
    number: "05",
    title: "Continue with honest follow-up",
    text: "Treatment is revisited as real-life response provides new information about what is helping and what is not.",
  },
];

export default function HomePage() {
  const selectedServices = featuredServices
    .map((slug) => services.find((service) => service.slug === slug))
    .filter(Boolean);
  const homeFaqs = faqs.filter((faq) => faq.home && !faq.q.toLowerCase().includes("crisis")).slice(0, 5);

  return (
    <>
      <section className="hero-shell relative isolate overflow-hidden bg-evergreen-deep text-ivory">
        <Image
          src="/images/ocean-horizon.webp"
          alt="A calm horizon at sunrise"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-35"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(14,42,34,.98)_0%,rgba(14,42,34,.94)_42%,rgba(14,42,34,.46)_75%,rgba(14,42,34,.65)_100%)]" />
        <div className="hero-orb hero-orb-one" aria-hidden="true" />
        <div className="hero-orb hero-orb-two" aria-hidden="true" />

        <div className="container-site relative grid min-h-[720px] items-center gap-12 py-20 lg:grid-cols-[1.12fr_.88fr] lg:py-28">
          <div className="max-w-3xl animate-rise">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[.07] px-4 py-2 text-[0.73rem] font-semibold uppercase tracking-[0.18em] text-ivory/75 backdrop-blur-md">
              <span className="h-1.5 w-1.5 rounded-full bg-bronze-soft" />
              Private psychiatric care · Suffern, New York
            </div>
            <h1 className="mt-7 max-w-[12ch] font-serif text-[clamp(3.25rem,7vw,6.7rem)] leading-[.92] tracking-[-0.055em] text-balance">
              Psychiatric care begins with seeing the complete person.
            </h1>
            <p className="mt-7 max-w-[59ch] text-[clamp(1.05rem,1.5vw,1.24rem)] leading-8 text-ivory/70">
              State of Mind Health provides thoughtful psychiatric evaluation and medication management for children, adolescents, and adults—without reducing a person to a diagnosis or a rushed appointment.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link href="/request-consultation" className="btn-light">
                Request a Consultation
                <Icon name="arrow" className="h-4 w-4" />
              </Link>
              <Link href="/nechama-keller-sabel" className="btn-ghost-light">
                Meet Nechama
              </Link>
            </div>
          </div>

          <div className="relative hidden min-h-[500px] lg:block" aria-hidden="true">
            <div className="absolute right-0 top-8 h-[430px] w-[380px] rounded-[2.4rem] border border-white/15 bg-white/[.06] p-5 shadow-[0_35px_100px_rgba(0,0,0,.28)] backdrop-blur-sm">
              <div className="relative h-full overflow-hidden rounded-[1.8rem] border border-white/10 bg-evergreen">
                <Image
                  src="/images/suffern-office.webp"
                  alt=""
                  fill
                  sizes="380px"
                  className="object-cover object-center opacity-72 mix-blend-luminosity"
                />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_25%,rgba(14,42,34,.88)_100%)]" />
                <div className="absolute inset-x-0 bottom-0 p-8">
                  <p className="font-serif text-3xl leading-tight">A quieter kind of clinical experience.</p>
                  <p className="mt-3 text-sm leading-6 text-ivory/70">Private, unhurried, and grounded in the details that make each person different.</p>
                </div>
              </div>
            </div>
            <div className="absolute left-0 top-28 w-60 rounded-3xl border border-white/15 bg-[#f3eadb]/95 p-6 text-evergreen-deep shadow-2xl">
              <BrandSymbol className="h-10 w-10 text-bronze" />
              <p className="mt-6 font-serif text-2xl leading-tight">Clarity begins with being fully seen.</p>
              <div className="mt-7 h-px bg-evergreen/15" />
              <p className="mt-4 text-xs font-semibold uppercase tracking-[.16em] text-evergreen/60">Ages 7 and older</p>
            </div>
          </div>
        </div>

        <div className="container-site relative -mb-px">
          <dl className="grid overflow-hidden rounded-t-[2rem] border border-white/10 bg-[#f5efe5] text-evergreen-deep shadow-[0_-15px_60px_rgba(0,0,0,.12)] sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["Ages", "Children, adolescents & adults"],
              ["Visit options", "In person and New York telehealth"],
              ["Approach", "Private, thorough, unhurried"],
              ["Billing", "Out-of-network with superbills"],
            ].map(([term, detail], index) => (
              <div key={term} className={`p-6 lg:p-7 ${index < 3 ? "border-b border-evergreen/10 sm:border-b-0 lg:border-r" : ""} ${index === 0 ? "sm:border-r" : ""} ${index === 2 ? "sm:border-r" : ""}`}>
                <dt className="text-[0.68rem] font-bold uppercase tracking-[.18em] text-bronze">{term}</dt>
                <dd className="mt-2 font-serif text-[1.1rem] leading-snug">{detail}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section-pad bg-ivory">
        <div className="container-site grid items-center gap-14 lg:grid-cols-[.84fr_1.16fr]">
          <div>
            <p className="eyebrow">A different starting point</p>
            <h2 className="mt-4 max-w-[13ch] font-serif text-section text-evergreen-deep">
              You deserve more than a rushed appointment and another prescription.
            </h2>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="premium-card sm:translate-y-7">
              <span className="icon-disc"><Icon name="conversation" className="h-6 w-6" /></span>
              <h3 className="mt-7 font-serif text-2xl text-evergreen-deep">Listen before labeling</h3>
              <p className="mt-3 leading-7 text-charcoal-soft">Symptoms make more sense when they are placed in the context of your health, relationships, routines, experiences, and goals.</p>
            </div>
            <div className="premium-card">
              <span className="icon-disc"><Icon name="testing" className="h-6 w-6" /></span>
              <h3 className="mt-7 font-serif text-2xl text-evergreen-deep">Use every relevant clue</h3>
              <p className="mt-3 leading-7 text-charcoal-soft">When clinically appropriate, laboratory, hormonal, and genetic information can add context—without replacing clinical judgment.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section-pad overflow-hidden bg-[#e8eee9]">
        <div className="container-site grid items-center gap-14 lg:grid-cols-[.9fr_1.1fr]">
          <div className="relative mx-auto w-full max-w-[510px] pb-9 pr-9">
            <div className="absolute bottom-0 right-0 h-[82%] w-[78%] rounded-[2.2rem] bg-evergreen-deep" />
            <div className="absolute -left-10 top-16 h-36 w-36 rounded-full border border-bronze/25" />
            <div className="relative aspect-[4/4.5] overflow-hidden rounded-[2.2rem] bg-stone shadow-[0_35px_80px_rgba(17,44,36,.20)]">
              <Image
                src="/images/nechama-keller-sabel-portrait.jpg"
                alt="Nechama Keller-Sabel, PMHNP-BC"
                fill
                sizes="(max-width: 1024px) 80vw, 460px"
                className="object-cover scale-[1.03]"
              />
              <div className="absolute inset-0 ring-1 ring-inset ring-white/20" />
            </div>
            <div className="absolute bottom-0 right-0 max-w-[270px] rounded-2xl bg-[#f7f1e7] p-5 shadow-xl">
              <p className="font-serif text-xl leading-snug text-evergreen-deep">“Restore vitality and resume a life of meaning and purpose.”</p>
            </div>
          </div>

          <div className="lg:pl-8">
            <p className="eyebrow">Meet your provider</p>
            <h2 className="mt-4 font-serif text-section text-evergreen-deep">Nechama Keller-Sabel, PMHNP-BC</h2>
            <p className="mt-2 text-sm font-bold uppercase tracking-[.13em] text-evergreen/60">Board Certified Psychiatric Mental Health Nurse Practitioner</p>
            <p className="mt-7 max-w-[62ch] text-lg leading-8 text-charcoal-soft">
              Nechama trained at Hunter-Bellevue School of Nursing and has cared for patients in both inpatient psychiatric hospitals and outpatient community settings. Her work is grounded in a simple belief: treatment becomes more useful when a person feels understood—not hurried, judged, or reduced to symptoms.
            </p>
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {[
                "Care for ages 7 and older",
                "Inpatient and outpatient experience",
                "Collaboration with therapists, physicians, and schools",
                "Attention to culture, faith, and family context",
              ].map((item) => (
                <div key={item} className="flex gap-3 rounded-2xl border border-evergreen/10 bg-white/50 p-4 text-sm font-semibold leading-6 text-charcoal">
                  <Icon name="check" className="mt-1 h-4 w-4 shrink-0 text-bronze" />
                  {item}
                </div>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/nechama-keller-sabel" className="btn-primary">Read Nechama’s Story</Link>
              <Link href="/approach" className="btn-secondary">Explore the Approach</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section-pad bg-ivory" id="services">
        <div className="container-site">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <p className="eyebrow">Services</p>
              <h2 className="mt-4 max-w-[15ch] font-serif text-section text-evergreen-deep">Care designed around the question in front of you.</h2>
            </div>
            <Link href="/services" className="text-link">Explore all services <Icon name="arrow" className="h-4 w-4" /></Link>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {selectedServices.map((service, index) => service && (
              <Link key={service.slug} href={`/services/${service.slug}`} className="service-card group">
                <div className="flex items-start justify-between">
                  <span className="icon-disc"><Icon name={serviceIcons[index]} className="h-6 w-6" /></span>
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border border-evergreen/10 text-evergreen transition-all duration-300 group-hover:border-evergreen group-hover:bg-evergreen group-hover:text-ivory">
                    <Icon name="arrow" className="h-4 w-4" />
                  </span>
                </div>
                <h3 className="mt-10 max-w-[16ch] font-serif text-[1.65rem] leading-tight text-evergreen-deep">{service.name}</h3>
                <p className="mt-4 text-sm leading-7 text-charcoal-soft">{service.short}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad relative overflow-hidden bg-evergreen-deep text-ivory">
        <div className="absolute inset-0 opacity-20 [background-image:radial-gradient(circle_at_center,rgba(255,255,255,.22)_1px,transparent_1px)] [background-size:24px_24px]" aria-hidden="true" />
        <div className="container-site relative">
          <div className="mx-auto max-w-3xl text-center">
            <p className="eyebrow !text-bronze-soft">The complete picture</p>
            <h2 className="mt-4 font-serif text-section">Mental health does not happen in isolation.</h2>
            <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-ivory/70">A useful treatment plan looks beyond a single symptom and asks how the different parts of life may be interacting.</p>
          </div>

          <div className="picture-map mt-14">
            <div className="picture-center">
              <BrandSymbol className="h-14 w-14 text-bronze-soft" />
              <span className="mt-3 font-serif text-2xl">You</span>
              <span className="mt-1 text-xs uppercase tracking-[.17em] text-ivory/50">at the center</span>
            </div>
            {pictureFactors.map((factor, index) => (
              <div key={factor} className={`picture-factor picture-factor-${index + 1}`}>
                <span className="h-1.5 w-1.5 rounded-full bg-bronze-soft" />
                {factor}
              </div>
            ))}
          </div>
          <p className="mx-auto mt-12 max-w-2xl text-center text-sm leading-6 text-ivory/50">Not every factor is relevant to every person. The purpose of a complete evaluation is to understand which details matter in your specific situation.</p>
        </div>
      </section>

      <section className="section-pad bg-[#f1ece3]">
        <div className="container-site">
          <div className="grid gap-8 lg:grid-cols-[.7fr_1.3fr]">
            <div>
              <p className="eyebrow">Your first steps</p>
              <h2 className="mt-4 max-w-[12ch] font-serif text-section text-evergreen-deep">A clear process. No pressure.</h2>
              <p className="mt-5 max-w-[36ch] leading-7 text-charcoal-soft">The first conversation is simply a chance to ask questions and understand whether the practice is a good fit.</p>
              <Link href="/new-patients/what-to-expect" className="text-link mt-7">What to expect <Icon name="arrow" className="h-4 w-4" /></Link>
            </div>
            <ol className="space-y-3">
              {journey.map((item) => (
                <li key={item.number} className="journey-row">
                  <span className="font-serif text-2xl text-bronze">{item.number}</span>
                  <div>
                    <h3 className="font-serif text-xl text-evergreen-deep">{item.title}</h3>
                    <p className="mt-1 text-sm leading-6 text-charcoal-soft">{item.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="section-pad bg-ivory">
        <div className="container-site grid gap-12 lg:grid-cols-[.86fr_1.14fr] lg:items-center">
          <div>
            <p className="eyebrow">Conditions we treat</p>
            <h2 className="mt-4 max-w-[14ch] font-serif text-section text-evergreen-deep">A name can help. Context makes it useful.</h2>
            <p className="mt-5 max-w-[48ch] leading-7 text-charcoal-soft">A diagnosis is not the end of the evaluation. It is one way of organizing a pattern so that treatment can become more focused and thoughtful.</p>
            <Link href="/conditions" className="btn-secondary mt-7">View all conditions</Link>
          </div>
          <div className="condition-cloud">
            {conditions.slice(0, 7).map((condition, index) => (
              <Link key={condition.slug} href={`/conditions/${condition.slug}`} className={`condition-pill condition-pill-${(index % 4) + 1}`}>
                <span>{condition.name}</span>
                <Icon name="arrow" className="h-4 w-4" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad pt-0 bg-ivory">
        <div className="container-site">
          <div className="overflow-hidden rounded-[2.5rem] bg-[#152f28] text-ivory shadow-[0_35px_100px_rgba(17,44,36,.18)]">
            <div className="grid lg:grid-cols-2">
              <div className="p-8 sm:p-12 lg:p-16">
                <span className="icon-disc !bg-white/10 !text-bronze-soft"><Icon name="shield" className="h-6 w-6" /></span>
                <p className="eyebrow mt-8 !text-bronze-soft">Privacy & clarity</p>
                <h2 className="mt-4 font-serif text-4xl leading-tight">Discreet care, with practical details explained before you begin.</h2>
              </div>
              <div className="grid border-t border-white/10 lg:border-l lg:border-t-0">
                <div className="border-b border-white/10 p-8 sm:p-10">
                  <h3 className="font-serif text-2xl">Out-of-network care</h3>
                  <p className="mt-3 leading-7 text-ivory/70">The practice does not bill insurance directly. Detailed superbills are available for possible out-of-network reimbursement, and current fees are discussed before scheduling.</p>
                  <Link href="/new-patients/fees-insurance-superbills" className="text-link mt-5 !text-bronze-soft">How superbills work <Icon name="arrow" className="h-4 w-4" /></Link>
                </div>
                <div className="p-8 sm:p-10">
                  <h3 className="font-serif text-2xl">Private by design</h3>
                  <p className="mt-3 leading-7 text-ivory/70">The consultation form collects only what is needed for a callback. Medical details belong in a private clinical conversation—not in an initial web form.</p>
                  <Link href="/legal/privacy-policy" className="text-link mt-5 !text-bronze-soft">Read the privacy policy <Icon name="arrow" className="h-4 w-4" /></Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-pad bg-[#e8eee9]">
        <div className="container-site grid gap-12 lg:grid-cols-[1.08fr_.92fr] lg:items-center">
          <div className="relative min-h-[470px] overflow-hidden rounded-[2.2rem] shadow-[0_28px_70px_rgba(17,44,36,.18)]">
            <Image src="/images/suffern-office.webp" alt="State of Mind Health office in Suffern, New York" fill sizes="(max-width: 1024px) 100vw, 55vw" className="object-cover" />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_45%,rgba(12,35,29,.75)_100%)]" />
            <div className="absolute bottom-6 left-6 right-6 rounded-2xl border border-white/15 bg-evergreen-deep/80 p-5 text-ivory backdrop-blur-md sm:left-auto sm:max-w-sm">
              <p className="text-xs font-bold uppercase tracking-[.16em] text-bronze-soft">Suffern office</p>
              <p className="mt-2 font-serif text-xl">Comfortable, private, and located on Route 59.</p>
            </div>
          </div>
          <div className="lg:pl-8">
            <p className="eyebrow">Visit us</p>
            <h2 className="mt-4 font-serif text-section text-evergreen-deep">In Suffern, or from anywhere in New York.</h2>
            <div className="mt-8 space-y-5">
              <div className="flex gap-4">
                <span className="icon-disc !h-11 !w-11"><Icon name="location" className="h-5 w-5" /></span>
                <div>
                  <h3 className="font-semibold text-evergreen-deep">Private in-person appointments</h3>
                  <address className="mt-1 not-italic leading-7 text-charcoal-soft">{site.address.street}<br />{site.address.city}, {site.address.state} {site.address.zip}</address>
                </div>
              </div>
              <div className="flex gap-4">
                <span className="icon-disc !h-11 !w-11"><Icon name="telehealth" className="h-5 w-5" /></span>
                <div>
                  <h3 className="font-semibold text-evergreen-deep">Telehealth throughout New York</h3>
                  <p className="mt-1 leading-7 text-charcoal-soft">Video visits are available when the patient is physically located in New York at the time of the appointment.</p>
                </div>
              </div>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer" className="btn-primary">Get Directions</a>
              <a href={site.phoneHref} className="btn-secondary">Call {site.phoneDisplay}</a>
            </div>
          </div>
        </div>
      </section>

      <section className="section-pad bg-ivory">
        <div className="container-site grid gap-12 lg:grid-cols-[.7fr_1.3fr]">
          <div>
            <p className="eyebrow">Good to know</p>
            <h2 className="mt-4 max-w-[11ch] font-serif text-section text-evergreen-deep">Questions people ask before reaching out.</h2>
            <p className="mt-5 max-w-[36ch] leading-7 text-charcoal-soft">Straight answers about getting started, telehealth, fees, and the first appointment.</p>
            <Link href="/faq" className="text-link mt-7">Read all FAQs <Icon name="arrow" className="h-4 w-4" /></Link>
          </div>
          <div className="rounded-[2rem] border border-evergreen/10 bg-white px-7 shadow-[0_25px_60px_rgba(17,44,36,.07)] sm:px-10">
            <Accordion items={homeFaqs.map(({ q, a, review }) => ({ q, a, review }))} />
          </div>
        </div>
      </section>

      <section className="section-pad pt-0 bg-ivory">
        <div className="container-site">
          <div className="relative overflow-hidden rounded-[2.7rem] bg-[#d7c8ae] px-7 py-14 sm:px-12 lg:px-16 lg:py-20">
            <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full border border-evergreen/15" />
            <div className="absolute -bottom-40 right-28 h-80 w-80 rounded-full bg-white/20 blur-2xl" />
            <div className="relative max-w-4xl">
              <p className="eyebrow">The next step</p>
              <h2 className="mt-5 max-w-[18ch] font-serif text-[clamp(2.6rem,5vw,5rem)] leading-[1.02] tracking-[-.04em] text-evergreen-deep">The first conversation does not commit you to treatment.</h2>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-evergreen-deep/70">It simply helps determine whether the practice is the right fit and what a thoughtful next step might look like.</p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <Link href="/request-consultation" className="btn-primary">Request a Consultation <Icon name="arrow" className="h-4 w-4" /></Link>
                <a href={site.phoneHref} className="btn-secondary !border-evergreen/25">Call the Office</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="mobile-action-bar lg:hidden">
        <a href={site.phoneHref} className="mobile-action-secondary"><Icon name="phone" className="h-4 w-4" /> Call</a>
        <Link href="/request-consultation" className="mobile-action-primary">Request Consultation</Link>
      </div>
    </>
  );
}
