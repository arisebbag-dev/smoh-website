import Link from "next/link";
import { site, ctas } from "@/lib/site";
import { Icon } from "./Icon";

export function NextStep({
  heading = "Ready when you are.",
  body = "Request a consultation and the office will call you back to talk through fit, fees, and scheduling—without pressure or obligation.",
  secondary = "call",
}: {
  heading?: string;
  body?: string;
  secondary?: keyof typeof ctas;
}) {
  const sec = ctas[secondary];
  const isTel = sec.href.startsWith("tel:");

  return (
    <section aria-label="Next step" className="container-site mt-16 pb-20 lg:mt-24 lg:pb-28">
      <div className="relative overflow-hidden rounded-[2.2rem] bg-[#d8c9af] p-8 sm:p-12 lg:flex lg:items-center lg:justify-between lg:gap-12 lg:p-14">
        <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full border border-evergreen/15" aria-hidden="true" />
        <div className="relative max-w-2xl">
          <p className="eyebrow">The next step</p>
          <h2 className="mt-4 font-serif text-title text-evergreen-deep">{heading}</h2>
          <p className="mt-3 max-w-measure leading-7 text-evergreen-deep/70">{body}</p>
        </div>
        <div className="relative mt-7 flex shrink-0 flex-col gap-3 sm:flex-row lg:mt-0">
          <Link href={ctas.primary.href} className="btn-primary">Request a Consultation <Icon name="arrow" className="h-4 w-4" /></Link>
          {isTel ? (
            <a href={sec.href} className="btn-secondary !border-evergreen/25">Call {site.phoneDisplay}</a>
          ) : (
            <Link href={sec.href} className="btn-secondary !border-evergreen/25">{sec.label}</Link>
          )}
        </div>
      </div>
    </section>
  );
}
