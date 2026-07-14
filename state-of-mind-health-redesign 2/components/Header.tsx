"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { site } from "@/lib/site";
import { BrandMark } from "./BrandMark";
import { Icon } from "./Icon";

const nav = [
  { label: "Approach", href: "/approach" },
  { label: "Services", href: "/services" },
  { label: "Conditions", href: "/conditions" },
  { label: "New Patients", href: "/new-patients" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const home = pathname === "/";
  const dark = home && !scrolled && !open;

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        dark
          ? "border-b border-white/10 bg-evergreen-deep text-ivory"
          : "border-b border-stone-deep/70 bg-ivory/95 text-charcoal shadow-[0_10px_35px_rgba(17,44,36,.06)] backdrop-blur-xl"
      }`}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-evergreen focus:px-5 focus:py-3 focus:text-ivory"
      >
        Skip to main content
      </a>

      <div className="container-site flex min-h-[82px] items-center justify-between gap-5">
        <BrandMark inverse={dark} />

        <nav aria-label="Primary" className="hidden items-center gap-7 xl:flex">
          {nav.map((item) => {
            const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`relative py-3 text-[0.88rem] font-semibold tracking-[-0.01em] transition-colors after:absolute after:inset-x-0 after:bottom-1 after:h-px after:origin-left after:scale-x-0 after:transition-transform hover:after:scale-x-100 ${
                  dark
                    ? "text-ivory/75 hover:text-ivory after:bg-bronze-soft"
                    : "text-charcoal-soft hover:text-evergreen after:bg-bronze"
                } ${active ? "after:scale-x-100" : ""}`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 xl:flex">
          <a
            href={site.phoneHref}
            className={`inline-flex min-h-[44px] items-center gap-2 px-2 text-sm font-semibold ${dark ? "text-ivory/85" : "text-evergreen"}`}
          >
            <Icon name="phone" className="h-4 w-4" />
            {site.phoneDisplay}
          </a>
          <Link
            href="/request-consultation"
            className={dark ? "btn-light" : "btn-primary"}
          >
            Request a Consultation
            <Icon name="arrow" className="h-4 w-4" />
          </Link>
        </div>

        <button
          type="button"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((value) => !value)}
          className={`inline-flex h-11 w-11 items-center justify-center rounded-full border xl:hidden ${
            dark ? "border-white/20 text-ivory" : "border-evergreen/15 text-evergreen"
          }`}
        >
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          <span className="relative h-4 w-5">
            <span className={`absolute left-0 top-0 h-px w-5 bg-current transition-transform ${open ? "translate-y-[7px] rotate-45" : ""}`} />
            <span className={`absolute left-0 top-[7px] h-px w-5 bg-current transition-opacity ${open ? "opacity-0" : ""}`} />
            <span className={`absolute left-0 top-[14px] h-px w-5 bg-current transition-transform ${open ? "-translate-y-[7px] -rotate-45" : ""}`} />
          </span>
        </button>
      </div>

      {open && (
        <nav id="mobile-nav" aria-label="Primary" className="border-t border-stone-deep/60 bg-ivory text-charcoal xl:hidden">
          <div className="container-site py-5">
            <ul className="grid gap-1 sm:grid-cols-2">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="flex min-h-[50px] items-center justify-between rounded-xl px-4 py-3 font-semibold hover:bg-evergreen-tint/60 hover:text-evergreen"
                  >
                    {item.label}
                    <Icon name="arrow" className="h-4 w-4" />
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-4 grid gap-3 border-t border-stone-deep/60 pt-5 sm:grid-cols-2">
              <Link href="/request-consultation" className="btn-primary w-full">Request a Consultation</Link>
              <a href={site.phoneHref} className="btn-secondary w-full">Call {site.phoneDisplay}</a>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
