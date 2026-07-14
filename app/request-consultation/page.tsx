import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { ConsultationForm } from "@/components/ConsultationForm";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Request a New Patient Consultation",
  description:
    "Request a callback from State of Mind Health in Suffern, NY. A one-minute form with no clinical questions — the office calls you back to discuss fit, fees, and scheduling.",
  alternates: { canonical: "/request-consultation" },
  robots: { index: true, follow: true },
};

export default function RequestConsultationPage() {
  return (
    <>
      <PageHeader
        eyebrow="New patient consultation"
        title="Request a callback"
        lede="Under a minute, nothing clinical. The office calls you back — usually within one business day — to talk through fit, fees, and scheduling. Requesting a consultation doesn't commit you to anything."
        crumbs={[{ label: "Request a Consultation", href: "/request-consultation" }]}
      />

      <div className="container-site grid gap-12 py-14 lg:grid-cols-[1.6fr_1fr]">
        <ConsultationForm />

        <aside className="space-y-5">
          <div className="rounded-sm border border-stone-deep bg-ivory-deep p-6 text-sm leading-relaxed text-charcoal-soft">
            <h2 className="eyebrow">What happens next</h2>
            <ol className="mt-3 space-y-2.5">
              <li><strong className="font-semibold text-charcoal">1.</strong> The office reviews your request for basic fit — age, location, service, availability.</li>
              <li><strong className="font-semibold text-charcoal">2.</strong> You get a callback to answer questions and explain fees. Nothing is booked without your say-so.</li>
              <li><strong className="font-semibold text-charcoal">3.</strong> If it's a fit, you register through the practice's secure patient system and schedule your evaluation.</li>
            </ol>
          </div>
          <div className="rounded-sm border border-stone-deep bg-ivory-deep p-6 text-sm leading-relaxed text-charcoal-soft">
            <h2 className="eyebrow">Prefer the phone?</h2>
            <p className="mt-2">
              Call <a href={site.phoneHref} className="link-quiet font-medium">{site.phoneDisplay}</a> —
              some people find it easier to just talk, and that's fine.
            </p>
          </div>
          <div className="rounded-sm border border-alert-crisis/20 bg-alert-crisisBg p-5 text-sm leading-relaxed text-alert-crisis">
            <strong className="font-semibold">This form is not for emergencies.</strong> It isn't
            monitored continuously. In crisis, call or text{" "}
            <a href="tel:988" className="font-semibold underline underline-offset-2">988</a> or call{" "}
            <a href="tel:911" className="font-semibold underline underline-offset-2">911</a>.
          </div>
          <p className="text-xs leading-relaxed text-charcoal-muted">
            Your information is used only to respond to this request. See our{" "}
            <Link href="/legal/privacy-policy" className="underline underline-offset-2">privacy policy</Link>.
          </p>
        </aside>
      </div>
    </>
  );
}
