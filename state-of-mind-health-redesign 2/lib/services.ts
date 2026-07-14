export type ContentBlock =
  | { type: "p"; text: string; review?: boolean }
  | { type: "h2"; text: string }
  | { type: "list"; items: string[]; review?: boolean };

export interface Service {
  slug: string;
  name: string;
  short: string; // one-line summary for hub cards & home
  heroLede: string;
  seoTitle: string;
  seoDescription: string;
  blocks: ContentBlock[];
  faq: { q: string; a: string; review?: boolean }[];
  related: string[]; // slugs
}

export const services: Service[] = [
  {
    slug: "comprehensive-psychiatric-evaluation",
    name: "Comprehensive Psychiatric Evaluation",
    short: "An unhurried first assessment of your history, health, and goals — the foundation for everything that follows.",
    heroLede:
      "Good treatment decisions start with a complete picture. Your initial evaluation is a thorough, unhurried conversation — not a fifteen-minute checklist.",
    seoTitle: "Comprehensive Psychiatric Evaluation in Suffern, NY",
    seoDescription:
      "Thorough, unhurried psychiatric evaluations in Suffern, NY for ages 7 and up. Medical history, life context, and — when clinically appropriate — laboratory and genetic testing.",
    blocks: [
      {
        type: "p",
        text: "Psychiatric symptoms rarely arrive with a single, obvious explanation. Sleep, physical health, medications you already take, life circumstances, and family history can all shape how you feel. A comprehensive evaluation takes the time to consider these together, so that any treatment plan rests on understanding rather than assumption.",
      },
      { type: "h2", text: "What the evaluation includes" },
      {
        type: "list",
        items: [
          "A detailed discussion of your current concerns, in your own words and at your own pace",
          "Your psychiatric history, including what has and hasn't helped before",
          "Relevant medical history and current medications",
          "Family history where it may be informative",
          "Life context — work, school, relationships, sleep, and stressors",
          "When clinically appropriate, discussion of laboratory, hormonal, or pharmacogenomic testing as possible additional inputs",
        ],
      },
      { type: "h2", text: "What happens next" },
      {
        type: "p",
        text: "At the end of the evaluation, your provider discusses her clinical impressions with you and outlines options. Treatment plans are individualized: for some people that means medication; for others, testing, coordination with a therapist or physician, or watchful monitoring. Nothing is decided without you understanding the reasoning.",
      },
      {
        type: "p",
        review: true,
        text: "Initial evaluations are scheduled with enough time to avoid rushing — typically longer than a standard medication visit. The office will confirm the current appointment length and fee when you call.",
      },
    ],
    faq: [
      {
        q: "How long does the initial evaluation take?",
        a: "Longer than a routine follow-up — the office will confirm current scheduling when you book. The goal is that you never feel rushed.",
        review: true,
      },
      {
        q: "Should I bring anything?",
        a: "A list of current medications, any prior records or test results you have access to, and — for children and teens — any school reports or prior evaluations that feel relevant.",
      },
      {
        q: "Will I definitely be prescribed medication?",
        a: "No. Medication is one option among several, and it is only recommended when the complete clinical picture supports it. Some evaluations end with monitoring, testing, or referral instead.",
      },
    ],
    related: ["medication-management", "genetic-testing", "hormonal-laboratory-evaluation"],
  },
  {
    slug: "medication-management",
    name: "Medication Management",
    short: "Careful prescribing, honest conversations about effects, and adjustments guided by how you actually respond.",
    heroLede:
      "Medication can help — when it's chosen thoughtfully, monitored honestly, and adjusted around your real response rather than a standard script.",
    seoTitle: "Psychiatric Medication Management in Suffern, NY",
    seoDescription:
      "Individualized psychiatric medication management in Suffern, NY and via New York telehealth. Decisions based on your history, response, and preferences — not a one-size-fits-all protocol.",
    blocks: [
      {
        type: "p",
        text: "Many people arrive at our practice after treatments that didn't work, or worked at first and then stopped. Often the issue isn't that medication can't help — it's that decisions were made quickly, without a full picture of history, health, and prior response.",
      },
      { type: "h2", text: "How we approach prescribing" },
      {
        type: "list",
        items: [
          "Every recommendation begins with a comprehensive evaluation, not a symptom checklist",
          "You'll understand what a medication is intended to do, what side effects to watch for, and how long a fair trial takes",
          "Follow-up visits track your actual response, and plans change when the evidence says they should",
          "Where clinically appropriate, laboratory or pharmacogenomic results are considered alongside history and symptoms",
          "Deprescribing is part of the job: if a medication isn't earning its place, we discuss tapering it safely",
        ],
      },
      { type: "h2", text: "Working with your other providers" },
      {
        type: "p",
        text: "With your consent, we coordinate with your therapist, primary care provider, or specialists so that everyone treating you is working from the same information. Medication works best as part of a coherent plan, not in isolation.",
      },
    ],
    faq: [
      {
        q: "I've tried several medications that didn't work. Is it worth trying again?",
        a: "A history of disappointing trials is exactly the situation a thorough re-evaluation is for. Understanding what was tried, at what dose, for how long, and what happened often reveals reasonable next options.",
      },
      {
        q: "How often are follow-up visits?",
        a: "It depends on where you are in treatment. Visits are more frequent when starting or changing medication, and spaced out once things are stable. Your provider will discuss the plan with you.",
      },
      {
        q: "Do you prescribe controlled substances?",
        a: "Prescribing decisions are individualized and made only after a complete evaluation, consistent with New York regulations and clinical judgment. The office can answer general policy questions by phone.",
        review: true,
      },
    ],
    related: ["comprehensive-psychiatric-evaluation", "genetic-testing", "telepsychiatry"],
  },
  {
    slug: "genetic-testing",
    name: "Genetic & Pharmacogenomic Testing",
    short: "When appropriate, a simple test that adds one more piece of information to medication decisions.",
    heroLede:
      "Pharmacogenomic testing looks at how your body may process certain medications. It doesn't pick your prescription — it adds context that can make decisions better informed.",
    seoTitle: "Pharmacogenomic (Genetic) Testing for Psychiatry in Suffern, NY",
    seoDescription:
      "Pharmacogenomic testing offered when clinically appropriate at State of Mind Health in Suffern, NY — explained honestly: one input among many, considered with history, symptoms, and response.",
    blocks: [
      {
        type: "p",
        text: "Pharmacogenomic testing — usually a simple cheek swab — examines genes involved in how your body metabolizes certain medications. For some people, results help explain why a past medication caused unusual side effects or seemed to do little at a standard dose.",
      },
      { type: "h2", text: "What testing can and cannot tell us" },
      {
        type: "p",
        review: true,
        text: "It's important to be honest about the limits. Testing cannot identify “the right medication” for you, and results never replace clinical judgment. What it can do is flag metabolism patterns that may make certain doses or medications more or less suitable — information your provider weighs together with your history, symptoms, prior response, other medications, and preferences.",
      },
      {
        type: "list",
        review: true,
        items: [
          "Testing is offered when clinically appropriate — not routinely for every patient",
          "Results are reviewed with you in plain language",
          "Decisions remain clinical: testing informs, it does not decide",
          "Costs and insurance coverage for testing vary; the office can explain current options before anything is ordered",
        ],
      },
      { type: "h2", text: "Is testing right for you?" },
      {
        type: "p",
        text: "It may be worth discussing if you've had unexpected side effects, several unsuccessful medication trials, or a family history of unusual medication responses. The place to start is a comprehensive evaluation, where your provider can tell you whether testing would add anything in your specific situation.",
      },
    ],
    faq: [
      {
        q: "Will genetic testing tell me which antidepressant will work?",
        a: "No test can do that, and we won't tell you otherwise. Testing describes how your body may process certain medications — useful context, but only one input among many.",
        review: true,
      },
      {
        q: "Is the test invasive?",
        a: "Typically it's a cheek swab collected in the office — quick and painless.",
      },
      {
        q: "Is my genetic information kept private?",
        a: "Test results become part of your confidential clinical record, handled under the same privacy protections as the rest of your care. Ask the office if you'd like details about the specific laboratory used.",
        review: true,
      },
    ],
    related: ["medication-management", "comprehensive-psychiatric-evaluation", "hormonal-laboratory-evaluation"],
  },
  {
    slug: "hormonal-laboratory-evaluation",
    name: "Hormonal & Laboratory Evaluation",
    short: "Considering whether medical or hormonal factors may be contributing to how you feel.",
    heroLede:
      "Sometimes what looks purely psychiatric has a medical thread running through it. When the clinical picture suggests it, we look.",
    seoTitle: "Hormonal & Laboratory Evaluation in Psychiatric Care — Suffern, NY",
    seoDescription:
      "State of Mind Health considers hormonal and medical contributors to psychiatric symptoms when clinically indicated, coordinating laboratory work and specialist care from Suffern, NY.",
    blocks: [
      {
        type: "p",
        review: true,
        text: "Thyroid function, perimenopause and other hormonal transitions, vitamin deficiencies, and certain medical conditions can influence mood, energy, sleep, and concentration. None of this means every symptom has a hormonal explanation — most don't — but ignoring the possibility can leave treatment incomplete. Where your history suggests it, your provider may recommend laboratory work or coordinate evaluation with your primary care provider or a specialist.",
      },
      { type: "h2", text: "When this comes up" },
      {
        type: "list",
        review: true,
        items: [
          "Mood or anxiety changes that track with hormonal transitions such as the postpartum period or perimenopause",
          "Fatigue, weight, or temperature changes that suggest thyroid involvement",
          "Symptoms that haven't responded as expected to appropriate psychiatric treatment",
          "A medical history that makes ruling out physical contributors prudent before or alongside psychiatric treatment",
        ],
      },
      { type: "h2", text: "How it works" },
      {
        type: "p",
        text: "This is an evaluation service, not a hormone clinic. Where results suggest a medical issue, we coordinate with the right physician rather than working beyond our scope. Where they inform psychiatric treatment, they become part of your complete picture — considered alongside history, symptoms, and everything else we know.",
        review: true,
      },
    ],
    faq: [
      {
        q: "Do you prescribe hormone replacement therapy?",
        a: "Questions about HRT are best answered in an evaluation, where the provider can discuss what falls within the practice's scope and when referral to gynecology or endocrinology is the right path.",
        review: true,
      },
      {
        q: "Will I need blood work before starting treatment?",
        a: "Not necessarily. Laboratory work is recommended only when your history makes it informative — your provider will explain the reasoning if it's suggested.",
      },
    ],
    related: ["comprehensive-psychiatric-evaluation", "adult-psychiatry", "collaborative-consultation"],
  },
  {
    slug: "child-adolescent-psychiatry",
    name: "Child & Adolescent Psychiatry",
    short: "Thoughtful psychiatric care for ages 7 and up, with parents involved and schools coordinated.",
    heroLede:
      "When your child is struggling, you want someone who will take the time to understand them — not just their symptoms. We see patients from age 7.",
    seoTitle: "Child & Adolescent Psychiatry in Suffern, NY — Ages 7+",
    seoDescription:
      "Child and adolescent psychiatric evaluation and medication management in Suffern, NY for ages 7 and up. Parent involvement, school coordination, and scheduling that works around school.",
    blocks: [
      {
        type: "p",
        text: "Deciding to seek psychiatric care for your child is hard, and most parents arrive with more questions than answers. Is this a phase? Is it anxiety, attention, mood — or just being twelve? A careful evaluation is how those questions get honest answers, without rushing to medicate and without dismissing what you're seeing at home.",
      },
      { type: "h2", text: "How we work with families" },
      {
        type: "list",
        items: [
          "Evaluations include the child's perspective and the family's — both matter",
          "Parents are involved in every treatment decision for minors",
          "With your consent, we coordinate with schools, pediatricians, and therapists so support is consistent across settings",
          "Appointment times are planned around school schedules where possible",
          "Medication, when recommended, is explained fully — including what to watch for and how progress will be measured",
        ],
      },
      { type: "h2", text: "What we treat in children and teens" },
      {
        type: "p",
        text: "Common reasons families come to us include anxiety, ADHD and attention concerns, depression, OCD, irritability and emotional outbursts, and mood changes that are interfering with school, friendships, or home life. If we're not the right fit for your child's needs, we'll say so and help you find the right resource.",
      },
    ],
    faq: [
      {
        q: "Will my child definitely be put on medication?",
        a: "No. Evaluation comes first, and many plans begin with monitoring, therapy referral, or school coordination. When medication is recommended, the reasoning is explained and the decision is made with you.",
      },
      {
        q: "Can my teen be seen without me in the room?",
        a: "Adolescents often benefit from time to speak privately, and parents remain involved in evaluation and treatment decisions. How this is balanced depends on age and situation — your provider will discuss it with you.",
      },
      {
        q: "Do you talk to the school?",
        a: "With your written consent, yes — coordination with school staff can be one of the most useful parts of treatment for school-age patients.",
      },
    ],
    related: ["comprehensive-psychiatric-evaluation", "medication-management", "collaborative-consultation"],
  },
  {
    slug: "adult-psychiatry",
    name: "Adult Psychiatry",
    short: "Evaluation and ongoing care for adults — built around your history, health, and what you want back.",
    heroLede:
      "Adult life doesn't pause for anxiety, depression, or attention problems. Care here is designed around understanding you — and fitting into a real schedule.",
    seoTitle: "Adult Psychiatry in Suffern, NY & New York Telehealth",
    seoDescription:
      "Psychiatric evaluation and medication management for adults in Suffern, NY, with telehealth for patients located in New York. Personal, unhurried, and coordinated with your other providers.",
    blocks: [
      {
        type: "p",
        text: "Some adults come to us in a crisis of function — sleep gone, focus gone, work suffering. Others have managed for years and are tired of managing. Either way, the pattern is the same: you deserve an evaluation that looks at the whole of your health and life, and a plan that's actually yours.",
      },
      { type: "h2", text: "What adult care looks like here" },
      {
        type: "list",
        items: [
          "A comprehensive first evaluation, with time to tell the whole story",
          "Treatment plans that may include medication, testing where appropriate, therapy referral, or coordination with your physicians",
          "Follow-up that measures real change — sleep, function, energy, relationships — not just symptom scores",
          "Flexible scheduling around work, and telehealth for patients located in New York",
          "Discretion throughout: care here is private, personal, and unhurried",
        ],
      },
      { type: "h2", text: "Conditions we commonly treat" },
      {
        type: "p",
        text: "Anxiety, depression, ADHD, OCD, mood disorders, and irritability or emotional dysregulation — including presentations complicated by medical factors, prior unsuccessful treatment, or major life transitions.",
      },
    ],
    faq: [
      {
        q: "I already see a therapist. Can you work with them?",
        a: "Yes — that's often the ideal arrangement. With your consent we coordinate so therapy and medication decisions inform each other.",
      },
      {
        q: "Can I be seen by telehealth only?",
        a: "Telehealth is available for patients located in New York. Whether ongoing care can be fully virtual depends on your clinical needs — your provider will discuss what's appropriate.",
      },
    ],
    related: ["comprehensive-psychiatric-evaluation", "medication-management", "hormonal-laboratory-evaluation"],
  },
  {
    slug: "telepsychiatry",
    name: "Telepsychiatry",
    short: "Secure video visits for patients located in New York — the same care, without the commute.",
    heroLede:
      "For patients located in New York, secure video appointments bring the same unhurried, private care to wherever you are.",
    seoTitle: "Telepsychiatry for New York Patients | State of Mind Health",
    seoDescription:
      "Secure telepsychiatry from State of Mind Health for patients physically located in New York. Evaluations and medication management by video, with in-person care available in Suffern.",
    blocks: [
      {
        type: "p",
        text: "Telehealth removes the commute, the waiting room, and — for many people — the biggest barrier to starting care at all. Video visits at State of Mind Health use secure, private technology and follow the same clinical standards as in-person appointments.",
      },
      { type: "h2", text: "Who is eligible" },
      {
        type: "p",
        text: "Telehealth appointments are available to patients who are physically located in New York State at the time of their visit. This is a licensure requirement, not a preference — if you'll be outside New York, the visit must be rescheduled. If you're located in another state, call the office to discuss options.",
      },
      { type: "h2", text: "How video visits work" },
      {
        type: "list",
        items: [
          "You'll receive a secure link before your appointment — no account creation required beyond the practice's approved system",
          "Choose a private space where you can speak freely",
          "Initial evaluations may be recommended in person depending on clinical needs; your provider will advise",
          "Prescriptions, follow-ups, and coordination work the same as in-person care",
        ],
        review: true,
      },
      { type: "h2", text: "When in-person is better" },
      {
        type: "p",
        text: "Some situations call for an office visit — certain evaluations, some testing, or simply your own preference. Many patients combine both: an in-person evaluation, then video follow-ups. The Suffern office is in the Ramapo Medical & Professional Building on Route 59.",
      },
    ],
    faq: [
      {
        q: "I live in New Jersey, ten minutes from Suffern. Can I do video visits?",
        a: "Video visits require you to be physically located in New York during the appointment. Many nearby New Jersey residents choose in-person care at the Suffern office instead — call and we'll figure out what works.",
      },
      {
        q: "Is the video platform private?",
        a: "Visits are conducted through a secure platform appropriate for confidential clinical care. Ask the office if you'd like details about the specific system used.",
        review: true,
      },
    ],
    related: ["adult-psychiatry", "medication-management", "comprehensive-psychiatric-evaluation"],
  },
  {
    slug: "collaborative-consultation",
    name: "Collaborative Consultation & Care Coordination",
    short: "Working alongside your therapist, physician, or school — and offering consultation to other clinicians.",
    heroLede:
      "Good psychiatric care rarely happens in isolation. We coordinate with the people already helping you — and consult with clinicians who want a psychiatric perspective.",
    seoTitle: "Psychiatric Consultation & Care Coordination — Suffern, NY",
    seoDescription:
      "State of Mind Health coordinates care with therapists, physicians, and schools, and provides collaborative psychiatric consultation for clinicians in Rockland County and New York.",
    blocks: [
      {
        type: "p",
        text: "Whether you're a patient with an existing care team or a clinician seeking psychiatric input, collaboration is built into how this practice works. Fragmented care — where the therapist, prescriber, and physician never speak — is one of the most common reasons treatment stalls.",
      },
      { type: "h2", text: "For patients" },
      {
        type: "list",
        items: [
          "With your consent, we share relevant updates with your therapist, primary care provider, or specialists",
          "For school-age patients, we coordinate with school staff on accommodations and consistency",
          "If another provider is better positioned to help with part of your care, we'll say so and make the connection",
        ],
      },
      { type: "h2", text: "For clinicians and schools" },
      {
        type: "p",
        text: "Therapists, primary care providers, pediatricians, and school professionals are welcome to discuss potential referrals or consultation. See our page for referring professionals for how to reach the practice directly, what information is helpful, and what your patient can expect.",
      },
    ],
    faq: [
      {
        q: "Will you talk to my therapist without asking me?",
        a: "No. Coordination happens only with your written consent, and you decide what's shared.",
      },
      {
        q: "I'm a therapist. How do I refer a client?",
        a: "Call the office or see the For Referring Professionals page. A brief summary of your concerns and goals for the referral is the most useful starting point.",
      },
    ],
    related: ["child-adolescent-psychiatry", "comprehensive-psychiatric-evaluation", "adult-psychiatry"],
  },
];

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}
