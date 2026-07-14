import { NextResponse } from "next/server";

/**
 * Consultation-request endpoint.
 *
 * Privacy by design:
 * - Accepts only the minimal, non-clinical fields defined below.
 * - Unknown fields are discarded; free-text is not accepted.
 * - Nothing is logged to third parties; no analytics or pixels fire here.
 *
 * Delivery: forwards to the office via the CONSULTATION_WEBHOOK_URL secret
 * (e.g. a HIPAA-appropriate intake inbox integration configured at deploy
 * time). Until that is configured, submissions fail safely with a message
 * directing the visitor to call — the form never pretends to succeed.
 */

const ALLOWED_AGE = ["Child (7–12)", "Teen (13–17)", "Adult (18+)"];
const ALLOWED_STATE = ["New York (telehealth or in person)", "Another state (in person in Suffern)"];
const ALLOWED_SERVICE = [
  "Comprehensive evaluation",
  "Medication management",
  "Genetic testing information",
  "Hormonal / laboratory evaluation",
  "Child & adolescent care",
  "Telepsychiatry (NY)",
  "Not sure yet",
];
const ALLOWED_CONTACT = ["Phone call", "Text", "Email"];
const ALLOWED_TIME = ["Morning", "Afternoon", "Evening"];
const ALLOWED_SOURCE = ["Referral from a professional", "Friend or family", "Search", "Other / prefer not to say"];

function clean(v: unknown, max = 120): string {
  return typeof v === "string" ? v.trim().slice(0, max) : "";
}

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: real users never fill this hidden field.
  if (clean(body.company)) {
    return NextResponse.json({ ok: true }); // silently drop bots
  }

  const submission = {
    firstName: clean(body.firstName, 60),
    lastName: clean(body.lastName, 60),
    phone: clean(body.phone, 25),
    email: clean(body.email, 120),
    contactMethod: ALLOWED_CONTACT.includes(clean(body.contactMethod)) ? clean(body.contactMethod) : "",
    bestTime: ALLOWED_TIME.includes(clean(body.bestTime)) ? clean(body.bestTime) : "",
    ageCategory: ALLOWED_AGE.includes(clean(body.ageCategory)) ? clean(body.ageCategory) : "",
    careState: ALLOWED_STATE.includes(clean(body.careState)) ? clean(body.careState) : "",
    service: ALLOWED_SERVICE.includes(clean(body.service)) ? clean(body.service) : "",
    source: ALLOWED_SOURCE.includes(clean(body.source)) ? clean(body.source) : "",
    consent: body.consent === true,
    receivedAt: new Date().toISOString(),
  };

  const missing = (["firstName", "lastName", "phone", "email", "contactMethod", "ageCategory", "careState"] as const)
    .filter((k) => !submission[k]);
  if (missing.length || !submission.consent) {
    return NextResponse.json({ ok: false, error: "Please complete the required fields." }, { status: 422 });
  }

  const webhook = process.env.CONSULTATION_WEBHOOK_URL;
  if (!webhook) {
    // Not configured yet — fail honestly rather than losing the inquiry.
    return NextResponse.json(
      { ok: false, error: "Online requests aren't available right now. Please call the office at (845) 653-7300." },
      { status: 503 },
    );
  }

  try {
    const res = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(submission),
    });
    if (!res.ok) throw new Error(`Webhook ${res.status}`);
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Something went wrong sending your request. Please call the office at (845) 653-7300." },
      { status: 502 },
    );
  }
}
