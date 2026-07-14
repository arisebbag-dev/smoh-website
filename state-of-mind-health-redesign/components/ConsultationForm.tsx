"use client";

import { useState } from "react";
import { site } from "@/lib/site";

type Status = "idle" | "submitting" | "success" | "error";

const fields = {
  contactMethod: ["Phone call", "Text", "Email"],
  bestTime: ["Morning", "Afternoon", "Evening"],
  ageCategory: ["Child (7–12)", "Teen (13–17)", "Adult (18+)"],
  careState: ["New York (telehealth or in person)", "Another state (in person in Suffern)"],
  service: [
    "Comprehensive evaluation",
    "Medication management",
    "Genetic testing information",
    "Hormonal / laboratory evaluation",
    "Child & adolescent care",
    "Telepsychiatry (NY)",
    "Not sure yet",
  ],
  source: ["Referral from a professional", "Friend or family", "Search", "Other / prefer not to say"],
};

export function ConsultationForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [serverError, setServerError] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    const consent = (form.elements.namedItem("consent") as HTMLInputElement)?.checked;

    const next: Record<string, string> = {};
    if (!String(data.firstName || "").trim()) next.firstName = "Please enter a first name.";
    if (!String(data.lastName || "").trim()) next.lastName = "Please enter a last name.";
    if (!/^[\d\s()+.-]{7,}$/.test(String(data.phone || ""))) next.phone = "Please enter a phone number we can call.";
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(String(data.email || ""))) next.email = "Please enter a valid email address.";
    if (!data.contactMethod) next.contactMethod = "Please choose how you'd like us to reach you.";
    if (!data.ageCategory) next.ageCategory = "Please tell us who the care is for.";
    if (!data.careState) next.careState = "Please tell us where care would take place.";
    if (!consent) next.consent = "Please confirm we may contact you.";
    setErrors(next);
    if (Object.keys(next).length) {
      // Move focus to the first error for keyboard and screen-reader users
      const first = form.querySelector<HTMLElement>("[aria-invalid='true']");
      first?.focus();
      return;
    }

    setStatus("submitting");
    setServerError("");
    try {
      const res = await fetch("/api/consultation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, consent: true }),
      });
      const json = await res.json();
      if (json.ok) {
        setStatus("success");
      } else {
        setStatus("error");
        setServerError(json.error || "Something went wrong. Please call the office.");
      }
    } catch {
      setStatus("error");
      setServerError(`Something went wrong. Please call the office at ${site.phoneDisplay}.`);
    }
  }

  if (status === "success") {
    return (
      <div role="status" className="rounded-sm border border-evergreen/25 bg-evergreen-tint/60 p-8">
        <h2 className="font-serif text-title text-evergreen-deep">Request received — thank you.</h2>
        <p className="mt-3 max-w-measure leading-relaxed text-charcoal-soft">
          The office will call you back, usually within one business day, to talk through fit, fees, and
          scheduling. Nothing is booked until you've had that conversation and you're comfortable.
        </p>
        <p className="mt-3 text-sm text-charcoal-muted">
          Need to reach us sooner? Call <a className="link-quiet font-medium" href={site.phoneHref}>{site.phoneDisplay}</a>.
        </p>
      </div>
    );
  }

  const err = (k: string) =>
    errors[k] ? (
      <span id={`${k}-error`} className="field-error" role="alert">
        {errors[k]}
      </span>
    ) : null;

  return (
    <form onSubmit={onSubmit} noValidate className="max-w-2xl space-y-6">
      <div aria-live="polite" className="sr-only">
        {status === "submitting" ? "Sending your request…" : ""}
      </div>

      <div className="rounded-sm border border-stone-deep bg-ivory-deep p-4 text-sm leading-relaxed text-charcoal-soft">
        <strong className="font-semibold text-charcoal">Please don't include medical details here.</strong>{" "}
        This form only lets us call you back — everything clinical is discussed privately, by phone,
        with the office. Fields marked * are required.
      </div>

      {/* Honeypot — hidden from real users and assistive tech */}
      <div className="hidden" aria-hidden="true">
        <label>
          Company
          <input type="text" name="company" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="firstName" className="field-label">First name *</label>
          <input id="firstName" name="firstName" autoComplete="given-name" required
            aria-invalid={!!errors.firstName} aria-describedby={errors.firstName ? "firstName-error" : undefined}
            className="field-input" />
          {err("firstName")}
        </div>
        <div>
          <label htmlFor="lastName" className="field-label">Last name *</label>
          <input id="lastName" name="lastName" autoComplete="family-name" required
            aria-invalid={!!errors.lastName} aria-describedby={errors.lastName ? "lastName-error" : undefined}
            className="field-input" />
          {err("lastName")}
        </div>
        <div>
          <label htmlFor="phone" className="field-label">Phone *</label>
          <input id="phone" name="phone" type="tel" autoComplete="tel" required
            aria-invalid={!!errors.phone} aria-describedby={errors.phone ? "phone-error" : undefined}
            className="field-input" />
          {err("phone")}
        </div>
        <div>
          <label htmlFor="email" className="field-label">Email *</label>
          <input id="email" name="email" type="email" autoComplete="email" required
            aria-invalid={!!errors.email} aria-describedby={errors.email ? "email-error" : undefined}
            className="field-input" />
          {err("email")}
        </div>
        <div>
          <label htmlFor="contactMethod" className="field-label">Preferred contact method *</label>
          <select id="contactMethod" name="contactMethod" required defaultValue=""
            aria-invalid={!!errors.contactMethod} aria-describedby={errors.contactMethod ? "contactMethod-error" : undefined}
            className="field-input">
            <option value="" disabled>Choose…</option>
            {fields.contactMethod.map((o) => <option key={o}>{o}</option>)}
          </select>
          {err("contactMethod")}
        </div>
        <div>
          <label htmlFor="bestTime" className="field-label">Best time to reach you</label>
          <select id="bestTime" name="bestTime" defaultValue="" className="field-input">
            <option value="" disabled>Choose…</option>
            {fields.bestTime.map((o) => <option key={o}>{o}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="ageCategory" className="field-label">Care is for *</label>
          <select id="ageCategory" name="ageCategory" required defaultValue=""
            aria-invalid={!!errors.ageCategory} aria-describedby={errors.ageCategory ? "ageCategory-error" : undefined}
            className="field-input">
            <option value="" disabled>Choose…</option>
            {fields.ageCategory.map((o) => <option key={o}>{o}</option>)}
          </select>
          {err("ageCategory")}
        </div>
        <div>
          <label htmlFor="careState" className="field-label">Where care would take place *</label>
          <select id="careState" name="careState" required defaultValue=""
            aria-invalid={!!errors.careState} aria-describedby={errors.careState ? "careState-error" : undefined}
            className="field-input">
            <option value="" disabled>Choose…</option>
            {fields.careState.map((o) => <option key={o}>{o}</option>)}
          </select>
          {err("careState")}
        </div>
        <div>
          <label htmlFor="service" className="field-label">General area of interest</label>
          <select id="service" name="service" defaultValue="" className="field-input">
            <option value="" disabled>Choose…</option>
            {fields.service.map((o) => <option key={o}>{o}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="source" className="field-label">How did you hear about us?</label>
          <select id="source" name="source" defaultValue="" className="field-input">
            <option value="" disabled>Choose…</option>
            {fields.source.map((o) => <option key={o}>{o}</option>)}
          </select>
        </div>
      </div>

      <div>
        <label className="flex items-start gap-3">
          <input type="checkbox" name="consent" className="mt-1 h-5 w-5 accent-[#1E4D40]"
            aria-invalid={!!errors.consent} aria-describedby={errors.consent ? "consent-error" : undefined} />
          <span className="text-sm leading-relaxed text-charcoal-soft">
            I consent to State of Mind Health contacting me using the details above to respond to this
            request. I understand this form is not for emergencies and that submitting it does not
            establish a provider–patient relationship. *
          </span>
        </label>
        {err("consent")}
      </div>

      {status === "error" && (
        <div role="alert" className="rounded-sm border border-alert-crisis/30 bg-alert-crisisBg p-4 text-sm text-alert-crisis">
          {serverError}
        </div>
      )}

      <button type="submit" disabled={status === "submitting"} className="btn-primary disabled:opacity-60">
        {status === "submitting" ? "Sending…" : "Send my request"}
      </button>
      <p className="text-xs text-charcoal-muted">
        Prefer to talk? Call <a className="link-quiet" href={site.phoneHref}>{site.phoneDisplay}</a> — the
        office is happy to answer questions before you decide anything.
      </p>
    </form>
  );
}
