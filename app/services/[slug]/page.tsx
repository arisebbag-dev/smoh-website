import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { services, getService } from "@/lib/services";
import { PageHeader } from "@/components/PageHeader";
import { Blocks } from "@/components/Blocks";
import { Accordion } from "@/components/Accordion";
import { NextStep } from "@/components/NextStep";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const service = getService(params.slug);
  if (!service) return {};
  return {
    title: service.seoTitle,
    description: service.seoDescription,
    alternates: { canonical: `/services/${service.slug}` },
  };
}

export default function ServicePage({ params }: { params: { slug: string } }) {
  const service = getService(params.slug);
  if (!service) notFound();

  const related = service.related
    .map((slug) => getService(slug))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));

  return (
    <>
      <PageHeader
        eyebrow="Services"
        title={service.name}
        lede={service.heroLede}
        crumbs={[
          { label: "Services", href: "/services" },
          { label: service.name, href: `/services/${service.slug}` },
        ]}
      />

      <div className="container-site grid gap-12 py-14 lg:grid-cols-[1.7fr_1fr]">
        <article>
          <Blocks blocks={service.blocks} />

          {service.faq.length > 0 && (
            <section className="mt-12" aria-labelledby="service-faq">
              <h2 id="service-faq" className="font-serif text-title text-evergreen-deep">
                Common questions about {service.name.toLowerCase()}
              </h2>
              <div className="mt-5">
                <Accordion items={service.faq} />
              </div>
            </section>
          )}
        </article>

        <aside className="space-y-5">
          <div className="rounded-sm border border-evergreen/20 bg-evergreen-tint/40 p-6">
            <h2 className="font-serif text-lg font-semibold text-evergreen-deep">Is this the right place to start?</h2>
            <p className="mt-2 text-sm leading-relaxed text-charcoal-soft">
              If you're not sure, that's normal — the office conversation after your request is exactly
              where fit gets figured out, with no obligation.
            </p>
            <Link href="/request-consultation" className="btn-primary mt-4 w-full">
              Request a New Patient Consultation
            </Link>
            <Link href="/new-patients/what-to-expect" className="btn-quiet mt-2 w-full">
              Learn What to Expect
            </Link>
          </div>
          <nav aria-label="Related services" className="rounded-sm border border-stone-deep bg-ivory-deep p-6">
            <h2 className="eyebrow">Related services</h2>
            <ul className="mt-3 space-y-2.5">
              {related.map((r) => (
                <li key={r.slug}>
                  <Link href={`/services/${r.slug}`} className="link-quiet text-sm font-medium">
                    {r.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <p className="text-xs leading-relaxed text-charcoal-muted">
            Educational content — not medical advice, and not a description of any individual's
            treatment. See our <Link href="/legal/medical-disclaimer" className="underline underline-offset-2">medical disclaimer</Link>.
          </p>
        </aside>
      </div>

      <NextStep secondary="call" />
    </>
  );
}
