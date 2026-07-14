import Link from "next/link";
import { site } from "@/lib/site";
import { BrandMark } from "./BrandMark";
import { Icon } from "./Icon";

const columns = [
  {
    heading: "Care",
    links: [
      ["Our Approach", "/approach"],
      ["Services", "/services"],
      ["Conditions", "/conditions"],
      ["Child & Adolescent Care", "/services/child-adolescent-psychiatry"],
      ["Adult Psychiatry", "/services/adult-psychiatry"],
    ],
  },
  {
    heading: "New Patients",
    links: [
      ["Getting Started", "/new-patients"],
      ["What to Expect", "/new-patients/what-to-expect"],
      ["Fees & Superbills", "/new-patients/fees-insurance-superbills"],
      ["Frequently Asked Questions", "/faq"],
      ["Request a Consultation", "/request-consultation"],
    ],
  },
  {
    heading: "Practice",
    links: [
      ["About State of Mind Health", "/about"],
      ["Meet Nechama", "/nechama-keller-sabel"],
      ["For Professionals", "/for-professionals"],
      ["Patient Resources", "/patient-resources"],
      ["Contact & Location", "/contact"],
    ],
  },
] as const;

export function Footer() {
  return (
    <footer className="bg-[#0d2821] text-ivory">
      <div className="border-y border-white/10 bg-[#15372e]">
        <div className="container-site flex flex-col gap-3 py-5 text-sm leading-6 text-ivory/70 md:flex-row md:items-center md:justify-between">
          <p>
            <strong className="text-ivory">Need immediate help?</strong> This website is not monitored for urgent messages. Call or text <a href="tel:988" className="font-bold text-ivory underline underline-offset-4">988</a>, or call <a href="tel:911" className="font-bold text-ivory underline underline-offset-4">911</a> in an emergency.
          </p>
          <Link href="/legal/crisis-resources" className="shrink-0 font-bold text-bronze-soft underline underline-offset-4">Crisis resources</Link>
        </div>
      </div>

      <div className="container-site grid gap-12 py-16 lg:grid-cols-[1.2fr_1.8fr] lg:py-20">
        <div>
          <BrandMark inverse />
          <p className="mt-6 max-w-[36ch] leading-7 text-ivory/60">
            Thoughtful psychiatric evaluation and medication management for children, adolescents, and adults in Suffern and throughout New York by telehealth.
          </p>
          <div className="mt-7 space-y-3 text-sm text-ivory/70">
            <a href={site.phoneHref} className="flex items-center gap-3 hover:text-ivory"><Icon name="phone" className="h-4 w-4 text-bronze-soft" />{site.phoneDisplay}</a>
            <a href={`mailto:${site.email}`} className="flex items-center gap-3 hover:text-ivory"><span className="text-bronze-soft">@</span>{site.email}</a>
            <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer" className="flex items-start gap-3 hover:text-ivory"><Icon name="location" className="mt-0.5 h-4 w-4 shrink-0 text-bronze-soft" /><span>{site.address.street}<br />{site.address.city}, {site.address.state} {site.address.zip}</span></a>
          </div>
        </div>

        <div className="grid gap-9 sm:grid-cols-3">
          {columns.map((column) => (
            <nav key={column.heading} aria-label={column.heading}>
              <h2 className="text-xs font-bold uppercase tracking-[.18em] text-bronze-soft">{column.heading}</h2>
              <ul className="mt-5 space-y-3">
                {column.links.map(([label, href]) => (
                  <li key={href}>
                    <Link href={href} className="text-sm text-ivory/60 transition-colors hover:text-ivory">{label}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-site flex flex-col gap-4 py-6 text-xs text-ivory/45 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} State of Mind Health Psychiatry NP, PLLC. All rights reserved.</p>
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            <Link href="/legal/privacy-policy" className="hover:text-ivory">Privacy</Link>
            <Link href="/legal/notice-of-privacy-practices" className="hover:text-ivory">Notice of Privacy Practices</Link>
            <Link href="/legal/accessibility-statement" className="hover:text-ivory">Accessibility</Link>
            <Link href="/legal/terms-of-use" className="hover:text-ivory">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
