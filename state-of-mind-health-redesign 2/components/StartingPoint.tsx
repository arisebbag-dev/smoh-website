"use client";

import Link from "next/link";
import { useState } from "react";

/**
 * "Find the right starting point" — a non-diagnostic navigator.
 * Stores nothing, sends nothing, asks nothing clinical: it simply routes
 * visitors to the most relevant page based on what brought them here.
 */
const paths = [
  {
    label: "Care for myself",
    description: "Evaluation and treatment for adults",
    href: "/services/adult-psychiatry",
    next: "Adult psychiatry — what care looks like and how to begin.",
  },
  {
    label: "Care for my child or teen",
    description: "Ages 7 and up, with parents involved",
    href: "/services/child-adolescent-psychiatry",
    next: "Child & adolescent psychiatry — how we work with families.",
  },
  {
    label: "Medication questions",
    description: "Starting, reviewing, or rethinking medication",
    href: "/services/medication-management",
    next: "Medication management — careful prescribing and honest follow-up.",
  },
  {
    label: "Genetic testing information",
    description: "What pharmacogenomic testing can and can't do",
    href: "/services/genetic-testing",
    next: "An honest explanation of testing — no overselling.",
  },
  {
    label: "Hormonal concerns",
    description: "When mood may have a medical or hormonal thread",
    href: "/services/hormonal-laboratory-evaluation",
    next: "How we consider hormonal and laboratory factors.",
  },
  {
    label: "Telehealth eligibility",
    description: "Video visits for patients located in New York",
    href: "/services/telepsychiatry",
    next: "Who's eligible for telehealth and how video visits work.",
  },
  {
    label: "I'm a professional referring a patient",
    description: "Therapists, physicians, schools",
    href: "/for-professionals",
    next: "How to refer, what to send, and what your patient can expect.",
  },
] as const;

export function StartingPoint() {
  const [selected, setSelected] = useState<number | null>(null);

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_1.1fr]">
      <fieldset>
        <legend className="sr-only">What brings you here today?</legend>
        <div className="flex flex-col gap-2" role="radiogroup" aria-label="What brings you here today?">
          {paths.map((p, i) => (
            <button
              key={p.label}
              type="button"
              role="radio"
              aria-checked={selected === i}
              onClick={() => setSelected(i)}
              className={`min-h-[52px] rounded-sm border px-4 py-3 text-left transition-colors duration-150 ease-calm ${
                selected === i
                  ? "border-evergreen bg-evergreen-tint/70"
                  : "border-stone-deep bg-white/60 hover:border-evergreen/50"
              }`}
            >
              <span className="block font-sans font-semibold text-charcoal">{p.label}</span>
              <span className="block text-sm text-charcoal-muted">{p.description}</span>
            </button>
          ))}
        </div>
      </fieldset>

      <div aria-live="polite" className="flex items-start">
        {selected === null ? (
          <div className="w-full rounded-sm border border-dashed border-stone-deep p-8 text-charcoal-muted">
            <p className="font-serif text-lg text-charcoal-soft">Choose what fits best.</p>
            <p className="mt-2 text-sm leading-relaxed">
              This isn't a screening tool and nothing you choose is saved — it just points you to the
              most useful page. If nothing fits, call the office and we'll figure it out together.
            </p>
          </div>
        ) : (
          <div className="w-full rounded-sm border border-evergreen/25 bg-white/70 p-8 shadow-whisper">
            <p className="eyebrow">Your starting point</p>
            <p className="mt-2 font-serif text-title text-evergreen-deep">{paths[selected].label}</p>
            <p className="mt-2 leading-relaxed text-charcoal-soft">{paths[selected].next}</p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link href={paths[selected].href} className="btn-primary">
                Take me there
              </Link>
              <Link href="/request-consultation" className="btn-quiet">
                Or skip ahead — request a consultation
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
