import { ReviewFlag } from "./ReviewFlag";

export function Accordion({ items }: { items: { q: string; a: string; review?: boolean }[] }) {
  return (
    <div className="divide-y divide-evergreen/10">
      {items.map((item, index) => (
        <details key={index} className="group py-2">
          <summary className="flex min-h-[64px] cursor-pointer list-none items-center justify-between gap-5 py-4 font-sans font-bold text-evergreen-deep marker:hidden [&::-webkit-details-marker]:hidden">
            <span>{item.q}</span>
            <span aria-hidden="true" className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-evergreen/15 text-xl font-light text-evergreen transition-all duration-300 group-open:rotate-45 group-open:bg-evergreen group-open:text-ivory">+</span>
          </summary>
          <div className="prose-measure pb-6 pr-10">
            {item.review && <ReviewFlag />}
            <p className="leading-7 text-charcoal-soft">{item.a}</p>
          </div>
        </details>
      ))}
    </div>
  );
}
