import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { articles, getArticle } from "@/lib/articles";
import { PageHeader } from "@/components/PageHeader";
import { Blocks } from "@/components/Blocks";
import { NextStep } from "@/components/NextStep";

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const article = getArticle(params.slug);
  if (!article) return {};
  return {
    title: article.title,
    description: article.seoDescription,
    alternates: { canonical: `/patient-resources/${article.slug}` },
  };
}

export default function ArticlePage({ params }: { params: { slug: string } }) {
  const article = getArticle(params.slug);
  if (!article) notFound();

  const others = articles.filter((a) => a.slug !== article.slug).slice(0, 3);

  return (
    <>
      <PageHeader
        eyebrow={article.category}
        title={article.title}
        lede={article.summary}
        crumbs={[
          { label: "Patient Resources", href: "/patient-resources" },
          { label: article.title, href: `/patient-resources/${article.slug}` },
        ]}
      />

      <div className="container-site grid gap-12 py-14 lg:grid-cols-[1.7fr_1fr]">
        <article>
          <Blocks blocks={article.blocks} />
          <p className="mt-10 max-w-measure border-t border-stone-deep/60 pt-5 text-sm leading-relaxed text-charcoal-muted">
            Educational content, not medical advice — and not a substitute for individual evaluation.
            Medical statements are reviewed by the provider before publication.
          </p>
        </article>

        <aside className="space-y-5">
          <nav aria-label="More articles" className="rounded-sm border border-stone-deep bg-ivory-deep p-6">
            <h2 className="eyebrow">Keep reading</h2>
            <ul className="mt-3 space-y-3">
              {others.map((o) => (
                <li key={o.slug}>
                  <Link href={`/patient-resources/${o.slug}`} className="link-quiet text-sm font-medium">
                    {o.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="rounded-sm border border-evergreen/20 bg-evergreen-tint/40 p-6">
            <h2 className="font-serif text-lg font-semibold text-evergreen-deep">Questions this article raised?</h2>
            <p className="mt-2 text-sm leading-relaxed text-charcoal-soft">
              An evaluation is where general information becomes personal answers.
            </p>
            <Link href="/request-consultation" className="btn-primary mt-4 w-full">
              Request a New Patient Consultation
            </Link>
          </div>
        </aside>
      </div>

      <NextStep secondary="resources" />
    </>
  );
}
