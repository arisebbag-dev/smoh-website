export interface Faq {
  q: string;
  a: string;
  category: "Getting started" | "Fees & insurance" | "Appointments" | "Care & privacy";
  home?: boolean; // curated subset for home page
  review?: boolean;
}

export const faqs: Faq[] = [
  {
    q: "How do I become a patient?",
    a: "Submit a consultation request through the website or call the office at (845) 653-7300. We'll call you back to confirm fit — age, location, service needed, and availability — then explain fees and scheduling before anything is booked. There's no obligation at any point in that conversation.",
    category: "Getting started",
    home: true,
  },
  {
    q: "Do you take insurance?",
    a: "We are an out-of-network practice and don't bill insurance directly. We provide detailed superbills you can submit to your insurer for possible out-of-network reimbursement — many plans reimburse a portion of the cost. Our Fees, Insurance & Superbills page explains exactly how this works and what to ask your insurer.",
    category: "Fees & insurance",
    home: true,
  },
  {
    q: "What ages do you see?",
    a: "Patients ages 7 and up — children, adolescents, and adults.",
    category: "Getting started",
    home: true,
  },
  {
    q: "Do you offer telehealth?",
    a: "Yes, for patients physically located in New York State at the time of their visit. In-person appointments are available at our Suffern office. If you're located in another state, call the office to discuss options.",
    category: "Appointments",
    home: true,
  },
  {
    q: "What happens at the first appointment?",
    a: "A comprehensive evaluation: your history, current concerns, relevant medical background, and goals — with enough time that you never feel rushed. It ends with a discussion of impressions and options, not a rushed prescription. Our What to Expect page walks through it step by step.",
    category: "Appointments",
    home: true,
  },
  {
    q: "Will I be prescribed medication at the first visit?",
    a: "Only if the complete clinical picture supports it and you're comfortable with the plan. Some evaluations lead to medication; others lead to testing, therapy referral, or monitoring. Nothing is automatic.",
    category: "Care & privacy",
  },
  {
    q: "How much does an appointment cost?",
    a: "The office will explain current fees when you call, before anything is scheduled — no surprises. Detailed superbills are provided for possible out-of-network reimbursement.",
    category: "Fees & insurance",
    review: true,
  },
  {
    q: "Is what I share private?",
    a: "Yes. Clinical information is protected under HIPAA and shared only with your consent, except in the narrow circumstances the law requires. The website itself is built the same way: our forms collect the minimum needed to call you back, and we ask you not to include medical details in them.",
    category: "Care & privacy",
    home: true,
  },
  {
    q: "Can you coordinate with my therapist or my child's school?",
    a: "Yes — with your written consent, coordination with therapists, physicians, and schools is a normal and encouraged part of care here.",
    category: "Care & privacy",
  },
  {
    q: "Do you provide therapy?",
    a: "The practice's core services are psychiatric evaluation and medication management. When therapy is part of the right plan, the practice can coordinate with outside therapists as appropriate.",
    category: "Getting started",
    review: true,
  },
  {
    q: "What if I need to cancel an appointment?",
    a: "Please give the office as much notice as possible. Current cancellation policies are explained before your first visit and are available from the office.",
    category: "Appointments",
    review: true,
  },
  {
    q: "What if I'm in crisis right now?",
    a: "Please don't wait for an appointment. Call or text 988 (Suicide & Crisis Lifeline) or call 911 in an emergency. This website and our contact forms are not monitored for urgent messages.",
    category: "Care & privacy",
    home: true,
  },
];
