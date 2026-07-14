import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { legalPages, getLegalPage } from "@/lib/legal";
import { PageHeader } from "@/components/PageHeader";
import { Blocks } from "@/components/Blocks";
import { ReviewFlag } from "@/components/ReviewFlag";

export function generateStaticParams() {
  return legalPages.map((l) => ({ slug: l.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const page = getLegalPage(params.slug);
  if (!page) return {};
  return {
    title: page.title,
    description: page.summary,
    alternates: { canonical: `/legal/${page.slug}` },
  };
}

export default function LegalPageRoute({ params }: { params: { slug: string } }) {
  const page = getLegalPage(params.slug);
  if (!page) notFound();

  return (
    <>
      <PageHeader
        eyebrow="Policies"
        title={page.title}
        lede={page.summary}
        crumbs={[
          { label: "Policies", href: "/legal" },
          { label: page.title, href: `/legal/${page.slug}` },
        ]}
      />
      <div className="container-site py-14">
        <div className="max-w-3xl">
          <div className="mb-6">
            <ReviewFlag label="Draft — requires review by practice owner and healthcare counsel before launch" />
          </div>
          <Blocks blocks={page.blocks} />
          <p className="mt-10 border-t border-stone-deep/60 pt-5 text-sm text-charcoal-muted">
            Last updated: July 2026 · Questions: office@stateofmindhealth.com · (845) 653-7300
          </p>
        </div>
      </div>
    </>
  );
}
