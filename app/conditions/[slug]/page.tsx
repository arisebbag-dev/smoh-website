import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { conditions, getCondition } from "@/lib/conditions";
import { getService } from "@/lib/services";
import { PageHeader } from "@/components/PageHeader";
import { Blocks } from "@/components/Blocks";
import { NextStep } from "@/components/NextStep";

export function generateStaticParams() {
  return conditions.map((c) => ({ slug: c.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const condition = getCondition(params.slug);
  if (!condition) return {};
  return {
    title: condition.seoTitle,
    description: condition.seoDescription,
    alternates: { canonical: `/conditions/${condition.slug}` },
  };
}

export default function ConditionPage({ params }: { params: { slug: string } }) {
  const condition = getCondition(params.slug);
  if (!condition) notFound();

  const related = condition.relatedServices
    .map((slug) => getService(slug))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));

  return (
    <>
      <PageHeader
        eyebrow="Conditions we treat"
        title={condition.name}
        lede={condition.heroLede}
        crumbs={[
          { label: "Conditions", href: "/conditions" },
          { label: condition.name, href: `/conditions/${condition.slug}` },
        ]}
      />

      <div className="container-site grid gap-12 py-14 lg:grid-cols-[1.7fr_1fr]">
        <article>
          <Blocks blocks={condition.blocks} />
          <p className="mt-10 max-w-measure rounded-sm border border-stone-deep bg-ivory-deep p-5 text-sm leading-relaxed text-charcoal-soft">
            This page is educational and can't diagnose anyone — including you. If what you've read
            feels familiar, a comprehensive evaluation is how it becomes an answer.
          </p>
        </article>

        <aside className="space-y-5">
          <div className="rounded-sm border border-evergreen/20 bg-evergreen-tint/40 p-6">
            <h2 className="font-serif text-lg font-semibold text-evergreen-deep">Sound familiar?</h2>
            <p className="mt-2 text-sm leading-relaxed text-charcoal-soft">
              An evaluation gives you an answer either way — and reaching out doesn't commit you to
              anything.
            </p>
            <Link href="/request-consultation" className="btn-primary mt-4 w-full">
              Request a New Patient Consultation
            </Link>
          </div>
          <nav aria-label="Relevant services" className="rounded-sm border border-stone-deep bg-ivory-deep p-6">
            <h2 className="eyebrow">How we can help</h2>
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
          <div className="rounded-sm border border-alert-crisis/20 bg-alert-crisisBg p-5 text-sm leading-relaxed text-alert-crisis">
            If you're in crisis or having thoughts of harming yourself, call or text{" "}
            <a href="tel:988" className="font-semibold underline underline-offset-2">988</a> now, or
            call <a href="tel:911" className="font-semibold underline underline-offset-2">911</a> in an
            emergency. Don't wait for an appointment.
          </div>
        </aside>
      </div>

      <NextStep secondary="expect" />
    </>
  );
}
