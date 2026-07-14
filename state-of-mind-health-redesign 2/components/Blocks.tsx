import type { ContentBlock } from "@/lib/services";
import { ReviewFlag } from "./ReviewFlag";

/** Renders structured content blocks with review flags where required. */
export function Blocks({ blocks }: { blocks: ContentBlock[] }) {
  return (
    <div className="prose-measure space-y-5">
      {blocks.map((block, i) => {
        if (block.type === "h2") {
          return (
            <h2 key={i} className="pt-4 font-serif text-title text-evergreen-deep">
              {block.text}
            </h2>
          );
        }
        if (block.type === "list") {
          return (
            <div key={i}>
              {block.review && <ReviewFlag />}
              <ul className="space-y-2.5">
                {block.items.map((item, j) => (
                  <li key={j} className="flex gap-3 leading-relaxed">
                    <span aria-hidden="true" className="mt-[0.72em] h-px w-4 shrink-0 bg-bronze" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          );
        }
        return (
          <div key={i}>
            {block.review && <ReviewFlag />}
            <p className="leading-relaxed text-charcoal-soft">{block.text}</p>
          </div>
        );
      })}
    </div>
  );
}
