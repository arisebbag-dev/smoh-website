import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { Icon } from "@/components/Icon";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact & Location — Suffern, NY",
  description:
    "Reach State of Mind Health: (845) 653-7300, office@stateofmindhealth.com, or visit 222 NY-59 Suite 304, Suffern, NY. Telehealth available for New York patients.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact & location"
        title="A real office, with real people answering"
        lede="Call, email, or send a consultation request—whichever feels easiest. Questions are welcome before you decide whether to schedule."
        crumbs={[{ label: "Contact", href: "/contact" }]}
      />

      <div className="container-site grid gap-14 py-16 lg:grid-cols-[.9fr_1.1fr] lg:py-24">
        <div className="space-y-8">
          <div className="rounded-[1.8rem] border border-evergreen/10 bg-white p-7 shadow-whisper">
            <div className="flex gap-4">
              <span className="icon-disc"><Icon name="phone" className="h-5 w-5" /></span>
              <div>
                <h2 className="eyebrow">Phone</h2>
                <a href={site.phoneHref} className="mt-2 block font-serif text-3xl text-evergreen hover:text-evergreen-deep">{site.phoneDisplay}</a>
                <p className="mt-2 text-sm leading-6 text-charcoal-muted">The fastest way to reach the office. {site.hours}</p>
              </div>
            </div>
          </div>

          <div className="rounded-[1.8rem] border border-evergreen/10 bg-white p-7 shadow-whisper">
            <div className="flex gap-4">
              <span className="icon-disc"><span className="text-lg font-bold">@</span></span>
              <div>
                <h2 className="eyebrow">Email</h2>
                <a href={`mailto:${site.email}`} className="link-quiet mt-2 block break-all text-lg font-semibold">{site.email}</a>
                <p className="mt-2 text-sm leading-6 text-charcoal-muted">For general questions. Please do not email clinical details or urgent matters.</p>
              </div>
            </div>
          </div>

          <div className="rounded-[1.8rem] border border-evergreen/10 bg-[#e8eee9] p-7">
            <h2 className="eyebrow">Office & telehealth</h2>
            <address className="mt-4 not-italic leading-7 text-charcoal-soft">
              <strong className="font-bold text-evergreen-deep">{site.name}</strong><br />
              {site.address.street}<br />
              {site.address.city}, {site.address.state} {site.address.zip}
            </address>
            <p className="mt-4 text-sm leading-6 text-charcoal-soft">In-person appointments are available in Suffern. Secure video visits are available for patients physically located in New York at the time of the appointment.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer" className="btn-primary">Get Directions</a>
              <Link href="/services/telepsychiatry" className="btn-secondary">Telehealth Details</Link>
            </div>
          </div>
        </div>

        <div className="space-y-5">
          <div className="relative min-h-[470px] overflow-hidden rounded-[2.2rem] shadow-lift">
            <Image
              src="/images/suffern-office.webp"
              alt="State of Mind Health office in Suffern, New York"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 55vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_45%,rgba(16,47,39,.80)_100%)]" />
            <div className="absolute inset-x-6 bottom-6 rounded-2xl border border-white/15 bg-evergreen-deep/82 p-6 text-ivory backdrop-blur-md sm:left-auto sm:max-w-md">
              <p className="text-xs font-bold uppercase tracking-[.16em] text-bronze-soft">222 NY-59, Suite 304</p>
              <p className="mt-2 font-serif text-2xl">Private psychiatric care in the Ramapo Medical & Professional Building.</p>
            </div>
          </div>

          <div className="rounded-[1.8rem] border border-evergreen/10 bg-[#d8c9af] p-8">
            <h2 className="font-serif text-title text-evergreen-deep">Ready to begin?</h2>
            <p className="mt-3 max-w-measure leading-7 text-evergreen-deep/70">The consultation request asks only for the information needed to contact you. The office will call to discuss fit, fees, and scheduling.</p>
            <Link href="/request-consultation" className="btn-primary mt-6">Request a Consultation</Link>
          </div>

          <div className="rounded-[1.5rem] border border-alert-crisis/20 bg-alert-crisisBg p-6 text-sm leading-7 text-alert-crisis">
            <strong className="font-bold">In crisis?</strong> Do not use this page. Call or text <a href="tel:988" className="font-bold underline underline-offset-2">988</a>, or call <a href="tel:911" className="font-bold underline underline-offset-2">911</a> in an emergency. <Link href="/legal/crisis-resources" className="underline underline-offset-2">More crisis resources</Link>
          </div>
        </div>
      </div>
    </>
  );
}
