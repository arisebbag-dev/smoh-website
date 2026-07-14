import Link from "next/link";
import { BrandSymbol } from "./BrandMark";

export function PageHeader({
  eyebrow,
  title,
  lede,
  crumbs,
}: {
  eyebrow: string;
  title: string;
  lede?: string;
  crumbs?: { label: string; href: string }[];
}) {
  return (
    <div className="relative isolate overflow-hidden border-b border-evergreen/10 bg-[#e8eee9]">
      <div className="absolute -right-20 -top-32 h-96 w-96 rounded-full border border-evergreen/10" aria-hidden="true" />
      <div className="absolute right-24 top-10 h-56 w-56 rounded-full bg-white/40 blur-3xl" aria-hidden="true" />
      <div className="container-site relative py-16 sm:py-20 lg:py-24">
        {crumbs && crumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-7">
            <ol className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-[.12em] text-charcoal-muted">
              <li><Link href="/" className="hover:text-evergreen">Home</Link></li>
              {crumbs.map((crumb) => (
                <li key={crumb.href} className="flex items-center gap-2">
                  <span aria-hidden="true" className="text-bronze">/</span>
                  <Link href={crumb.href} className="hover:text-evergreen">{crumb.label}</Link>
                </li>
              ))}
            </ol>
          </nav>
        )}
        <div className="grid items-end gap-8 md:grid-cols-[1fr_auto]">
          <div>
            <p className="eyebrow">{eyebrow}</p>
            <h1 className="mt-4 max-w-[18ch] font-serif text-headline text-evergreen-deep">{title}</h1>
            {lede && <p className="mt-6 max-w-[62ch] text-lede text-charcoal-soft">{lede}</p>}
          </div>
          <BrandSymbol className="hidden h-24 w-24 text-evergreen/20 md:block" />
        </div>
      </div>
    </div>
  );
}
