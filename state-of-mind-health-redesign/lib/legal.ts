import type { ContentBlock } from "./services";

export interface LegalPage {
  slug: string;
  title: string;
  summary: string;
  blocks: ContentBlock[];
}

/**
 * DRAFT legal content. Every page here requires review by healthcare/privacy
 * counsel and the practice owner before launch. Drafts are substantive (no
 * "coming soon" pages) but are labeled as drafts in the UI via the review flag.
 */
export const legalPages: LegalPage[] = [
  {
    slug: "privacy-policy",
    title: "Website Privacy Policy",
    summary: "How this website handles information — separate from your rights as a patient.",
    blocks: [
      { type: "p", review: true, text: "This policy describes how the State of Mind Health website handles information you provide through it. It covers the website only; your rights regarding clinical information are described in our Notice of Privacy Practices." },
      { type: "h2", text: "What we collect" },
      { type: "list", review: true, items: ["Information you submit through our consultation-request and contact forms: name, contact details, and the general, non-clinical fields shown on the form", "Basic technical information necessary to operate the site securely"] },
      { type: "h2", text: "What we deliberately do not do" },
      { type: "list", review: true, items: ["We do not use advertising pixels, session-replay tools, or third-party ad trackers on this site", "We ask you not to submit medical details through website forms, and our forms are designed to make that unnecessary", "We do not sell or share visitor information for marketing purposes"] },
      { type: "h2", text: "Analytics" },
      { type: "p", review: true, text: "If analytics are used, they are privacy-conscious, configured following a compliance review, and excluded from sensitive pathways." },
      { type: "h2", text: "Contact" },
      { type: "p", text: "Questions about this policy: office@stateofmindhealth.com or (845) 653-7300." },
    ],
  },
  {
    slug: "notice-of-privacy-practices",
    title: "Notice of Privacy Practices",
    summary: "Your HIPAA rights regarding protected health information.",
    blocks: [
      { type: "p", review: true, text: "This notice describes how medical information about you may be used and disclosed and how you can get access to this information. It applies to protected health information created or received by State of Mind Health in the course of your care. [FULL HIPAA NOTICE TO BE FINALIZED WITH COUNSEL — the summary below reflects standard patient rights and must be verified against the practice's actual policies.]" },
      { type: "h2", text: "Your rights include" },
      { type: "list", review: true, items: ["Receiving a copy of your medical record", "Requesting corrections to your record", "Requesting confidential communications", "Asking us to limit what we share", "Receiving a list of certain disclosures", "Receiving a paper copy of the full notice", "Filing a complaint without retaliation"] },
      { type: "h2", text: "How we typically use information" },
      { type: "p", review: true, text: "For treatment, payment, and healthcare operations — for example, coordinating with other providers you've consented to involve, or providing superbills. Uses beyond these categories generally require your written authorization." },
      { type: "p", text: "To exercise any right or ask questions, contact the office at (845) 653-7300 or office@stateofmindhealth.com." },
    ],
  },
  {
    slug: "terms-of-use",
    title: "Website Terms of Use",
    summary: "The terms governing use of this website.",
    blocks: [
      { type: "p", review: true, text: "By using this website you agree to these terms. The site is provided for general information about State of Mind Health and its services." },
      { type: "h2", text: "No medical advice; no provider relationship" },
      { type: "p", review: true, text: "Content on this website is educational and does not constitute medical advice, diagnosis, or treatment. Using this website, or submitting a consultation request, does not create a provider–patient relationship. That relationship begins only when the practice accepts you as a patient and care begins." },
      { type: "h2", text: "Emergencies" },
      { type: "p", text: "This website and its forms are not monitored for urgent messages. In an emergency, call 911; for a mental health crisis, call or text 988." },
      { type: "h2", text: "Intellectual property and acceptable use" },
      { type: "p", review: true, text: "Site content belongs to State of Mind Health and may not be reproduced for commercial use without permission. You agree not to misuse the site, attempt to breach its security, or submit unlawful content through its forms." },
    ],
  },
  {
    slug: "accessibility-statement",
    title: "Accessibility Statement",
    summary: "Our commitment to an accessible website, and how to reach us if something isn't working.",
    blocks: [
      { type: "p", text: "State of Mind Health is committed to making this website usable by everyone, including people using assistive technologies. The site is built to target WCAG 2.2 Level AA: semantic structure, keyboard operability, visible focus indicators, sufficient color contrast, reduced-motion support, and meaningful alternative text." },
      { type: "h2", text: "If you encounter a barrier" },
      { type: "p", text: "Accessibility is an ongoing effort, and we want to know when something doesn't work. Contact the office at (845) 653-7300 or office@stateofmindhealth.com and describe the issue and the page. We will make reasonable efforts to address barriers promptly and to provide the information you need in an alternative format in the meantime." },
    ],
  },
  {
    slug: "medical-disclaimer",
    title: "Medical Disclaimer",
    summary: "What website content is — and isn't.",
    blocks: [
      { type: "p", review: true, text: "The content of this website — including service descriptions, condition information, articles, and FAQs — is provided for general educational purposes only. It is not medical advice, does not describe or predict the care any individual patient will receive, and is not a substitute for evaluation by a qualified clinician who knows your history." },
      { type: "p", review: true, text: "Individual treatment decisions are made only within an established provider–patient relationship, after appropriate evaluation. No outcome described or implied on this website is promised to any patient; responses to psychiatric treatment vary." },
      { type: "p", text: "If you are experiencing a medical or mental health emergency, call 911 or call/text 988. Do not rely on this website in an emergency." },
    ],
  },
  {
    slug: "office-policies",
    title: "Office Policies",
    summary: "Practical policies for appointments, communication, and prescriptions.",
    blocks: [
      { type: "p", review: true, text: "The policies below summarize how the office runs. Current, complete policies are provided during registration, and the office can answer questions by phone." },
      { type: "h2", text: "Appointments" },
      { type: "list", review: true, items: ["New patients are accepted after a brief fit-and-availability conversation with the office", "Please arrive (or join your video visit) on time; late arrivals may need to be rescheduled", "Cancellation notice requirements and any late-cancellation fees are explained before your first visit"] },
      { type: "h2", text: "Communication" },
      { type: "list", review: true, items: ["The office phone is the fastest way to reach us: (845) 653-7300", "Website forms and email are not monitored for urgent clinical matters", "Prescription refill requests should be made with several business days' notice"] },
    ],
  },
  {
    slug: "financial-cancellation-policies",
    title: "Financial & Cancellation Policies",
    summary: "How payment, superbills, and cancellations work.",
    blocks: [
      { type: "p", review: true, text: "State of Mind Health is an out-of-network practice. Payment is due at the time of service, and detailed superbills are provided for patients who wish to seek out-of-network reimbursement from their insurance plan." },
      { type: "h2", text: "What to expect" },
      { type: "list", review: true, items: ["Fees are explained clearly before your first appointment — there are no surprise charges", "Superbills include the codes and details insurers require for out-of-network claims", "Reimbursement depends on your specific plan; our article on out-of-network benefits explains the questions to ask your insurer", "Missed appointments and late cancellations may incur a fee, explained during registration"] },
    ],
  },
  {
    slug: "telehealth-policies",
    title: "Telehealth Policies",
    summary: "Eligibility, technology, and expectations for video visits.",
    blocks: [
      { type: "p", text: "Telehealth appointments are available to patients physically located in New York State at the time of their visit. This is a legal licensure requirement: if you will be outside New York at the appointment time, the visit must be rescheduled or converted to in-person." },
      { type: "h2", text: "Expectations for video visits" },
      { type: "list", review: true, items: ["Join from a private, quiet location where you can speak freely", "Visits use a secure platform appropriate for clinical care; a link is provided before each appointment", "Have your current medication list available", "If technology fails, the office will call you at the number on file", "Certain visits may be required in person based on clinical judgment"] },
      { type: "p", text: "Telehealth is not appropriate for emergencies. In a crisis, call 911 or call/text 988." },
    ],
  },
  {
    slug: "communications-consent",
    title: "Communications & SMS Consent",
    summary: "How the office communicates, and your choices about it.",
    blocks: [
      { type: "p", review: true, text: "With your consent, the office may contact you by phone, voicemail, email, or text message for scheduling and administrative purposes. Because standard email and SMS are not fully secure channels, we keep such messages minimal and free of detailed clinical information. [SMS PROGRAM DETAILS, OPT-IN LANGUAGE, AND CARRIER DISCLOSURES TO BE FINALIZED IF TEXTING IS OFFERED]" },
      { type: "list", review: true, items: ["You choose your preferred contact method during registration and can change it anytime", "Reply STOP to opt out of text messages at any time; message and data rates may apply", "For anything urgent or clinical, call the office rather than texting"] },
    ],
  },
  {
    slug: "crisis-resources",
    title: "Crisis & Emergency Resources",
    summary: "If you need help right now, start here.",
    blocks: [
      { type: "p", text: "State of Mind Health is an outpatient practice and is not equipped to respond to emergencies. If you or someone you care about is in danger or crisis, use the resources below immediately — do not wait for an appointment or a callback." },
      { type: "h2", text: "Immediate help" },
      { type: "list", items: ["Emergency (danger to self or others): call 911", "Suicide & Crisis Lifeline: call or text 988, or chat at 988lifeline.org — free, confidential, 24/7", "Crisis Text Line: text HOME to 741741", "Or go to your nearest emergency room"] },
      { type: "h2", text: "For non-urgent support" },
      { type: "p", text: "If you're struggling but not in immediate danger, calling the office at (845) 653-7300 during business hours is welcome, and our consultation-request form is available anytime. Reaching out is a strength, whatever form it takes." },
    ],
  },
];

export function getLegalPage(slug: string) {
  return legalPages.find((l) => l.slug === slug);
}
