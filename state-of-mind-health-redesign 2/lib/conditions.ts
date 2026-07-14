import type { ContentBlock } from "./services";

export interface Condition {
  slug: string;
  name: string;
  short: string;
  heroLede: string;
  seoTitle: string;
  seoDescription: string;
  blocks: ContentBlock[];
  relatedServices: string[];
}

/**
 * Condition content is educational, not diagnostic. Every page carries the
 * medical-disclaimer footer and a crisis notice. Clinically sensitive
 * statements are flagged review:true for provider sign-off before launch.
 */
export const conditions: Condition[] = [
  {
    slug: "anxiety",
    name: "Anxiety",
    short: "When worry stops being useful and starts running the show.",
    heroLede:
      "Everyone worries. Anxiety becomes a clinical concern when it's persistent, out of proportion, and interfering with sleep, work, school, or relationships.",
    seoTitle: "Anxiety Treatment in Suffern, NY — Evaluation & Medication Management",
    seoDescription:
      "Psychiatric evaluation and treatment for anxiety in Suffern, NY and via New York telehealth, for ages 7 and up. Thorough assessment before any prescription.",
    blocks: [
      {
        type: "p",
        text: "Anxiety can look like constant worry, but it can also look like irritability, stomachaches, sleepless nights, avoidance, or a mind that won't stop rehearsing worst cases. In children it often shows up as school refusal, clinginess, or physical complaints with no medical cause.",
      },
      { type: "h2", text: "How we evaluate anxiety" },
      {
        type: "p",
        text: "Because anxiety symptoms overlap with medical conditions, medication effects, and other psychiatric conditions, evaluation matters. We look at your history, health, sleep, substances like caffeine, and life context before drawing conclusions — and we consider whether what looks like anxiety may be something else, or something more.",
      },
      { type: "h2", text: "Treatment options" },
      {
        type: "p",
        review: true,
        text: "Depending on the picture, treatment may include medication, referral for evidence-based therapy such as CBT, or both — many people do best with a combination. When medication is part of the plan, we explain the reasoning, the realistic timeline, and what improvement should look like.",
      },
    ],
    relatedServices: ["comprehensive-psychiatric-evaluation", "medication-management", "child-adolescent-psychiatry"],
  },
  {
    slug: "depression",
    name: "Depression",
    short: "More than sadness — a change in energy, interest, sleep, and sense of self that deserves careful evaluation.",
    heroLede:
      "Depression is not a character flaw or a failure of will. It's a treatable condition — and treating it well starts with understanding your version of it.",
    seoTitle: "Depression Treatment in Suffern, NY — Psychiatric Evaluation",
    seoDescription:
      "Evaluation and individualized treatment for depression in Suffern, NY and via New York telehealth. Careful attention to medical contributors and prior treatment history.",
    blocks: [
      {
        type: "p",
        text: "Depression can mean deep sadness, but many people experience it as emptiness, exhaustion, loss of interest, difficulty concentrating, changes in sleep and appetite, or a persistent sense that nothing matters. In teens it often looks like irritability rather than sadness.",
      },
      { type: "h2", text: "Why evaluation matters" },
      {
        type: "p",
        review: true,
        text: "Thyroid conditions, anemia, medication effects, sleep disorders, and hormonal transitions can produce or worsen depressive symptoms. Prior treatment history matters too: what was tried, at what dose, for how long. A complete evaluation considers all of it before settling on a plan.",
      },
      { type: "h2", text: "If past treatment hasn't worked" },
      {
        type: "p",
        review: true,
        text: "Several unsuccessful medication trials is a reason for a more careful look, not less hope. Re-examining the diagnosis, considering medical contributors, reviewing whether trials were adequate, and — where appropriate — using laboratory or pharmacogenomic information can open reasonable next steps.",
      },
      {
        type: "p",
        text: "If you are having thoughts of suicide or self-harm, please don't wait for an appointment: call or text 988 (Suicide & Crisis Lifeline) or call 911 in an emergency.",
      },
    ],
    relatedServices: ["comprehensive-psychiatric-evaluation", "medication-management", "hormonal-laboratory-evaluation"],
  },
  {
    slug: "adhd",
    name: "ADHD",
    short: "Attention, focus, and follow-through problems — evaluated carefully in both children and adults.",
    heroLede:
      "ADHD is real, treatable, and frequently mislabeled in both directions. Careful evaluation protects you from both missed diagnoses and unnecessary medication.",
    seoTitle: "ADHD Evaluation & Treatment in Suffern, NY — Children & Adults",
    seoDescription:
      "ADHD evaluation and medication management for ages 7 and up in Suffern, NY. School coordination for children; honest assessment for adults wondering if it was missed.",
    blocks: [
      {
        type: "p",
        text: "In children, ADHD can look like restlessness, impulsivity, and struggling to finish anything. In adults it more often looks like chronic disorganization, missed deadlines, mental restlessness, and a lifetime of 'not living up to potential.' Many adults are evaluated for the first time after their child is.",
      },
      { type: "h2", text: "What a careful ADHD evaluation involves" },
      {
        type: "list",
        items: [
          "History going back to childhood — ADHD doesn't start at 35, though its consequences may peak then",
          "Input from multiple settings for children: home, school, activities",
          "Screening for look-alikes: anxiety, depression, sleep problems, learning differences, and medical factors",
          "An honest conclusion, including when the answer is 'this isn't ADHD'",
        ],
      },
      { type: "h2", text: "Treatment" },
      {
        type: "p",
        review: true,
        text: "When ADHD is confirmed, options include stimulant and non-stimulant medications, behavioral strategies, and school accommodations for students. Prescribing follows New York requirements for controlled substances where applicable, with monitoring built into the plan.",
      },
    ],
    relatedServices: ["child-adolescent-psychiatry", "adult-psychiatry", "medication-management"],
  },
  {
    slug: "ocd",
    name: "OCD",
    short: "Intrusive thoughts and compulsive rituals — a condition that responds to the right treatment, not willpower.",
    heroLede:
      "OCD is one of the most misunderstood psychiatric conditions — and one where getting the right diagnosis changes everything.",
    seoTitle: "OCD Treatment in Suffern, NY — Evaluation & Medication",
    seoDescription:
      "Evaluation and treatment of obsessive-compulsive disorder in Suffern, NY for ages 7 and up, coordinated with ERP therapy providers where appropriate.",
    blocks: [
      {
        type: "p",
        text: "OCD involves obsessions — intrusive, unwanted thoughts, images, or urges that cause real distress — and compulsions, the rituals or mental acts performed to neutralize them. It is not a personality quirk about tidiness. Many people hide their symptoms for years out of shame, especially when obsessions involve taboo themes.",
      },
      { type: "h2", text: "Getting the diagnosis right" },
      {
        type: "p",
        text: "OCD is commonly mistaken for anxiety, and its themes can be mistaken for other conditions entirely. An unhurried evaluation, where you can describe symptoms without being judged, is how the picture becomes clear. Nothing you say will shock us.",
      },
      { type: "h2", text: "Treatment" },
      {
        type: "p",
        review: true,
        text: "Effective care typically combines medication with exposure and response prevention (ERP), a specific form of therapy with strong evidence for OCD. We manage the medication side and coordinate with ERP-trained therapists — and can help you find one if you don't have one.",
      },
    ],
    relatedServices: ["comprehensive-psychiatric-evaluation", "medication-management", "collaborative-consultation"],
  },
  {
    slug: "mood-disorders",
    name: "Mood Disorders",
    short: "Cycling energy, mood swings, and patterns that don't fit simple depression — evaluated with care.",
    heroLede:
      "When mood moves in patterns — highs, lows, cycles that don't fit ordinary ups and downs — the diagnosis matters enormously, because the treatments differ.",
    seoTitle: "Mood Disorder Evaluation & Treatment in Suffern, NY",
    seoDescription:
      "Careful evaluation of bipolar spectrum and other mood disorders in Suffern, NY. Diagnosis before treatment — because mood disorder treatments differ significantly.",
    blocks: [
      {
        type: "p",
        text: "\"Mood disorder\" covers a range of conditions — from persistent low-grade depression to bipolar disorders involving episodes of unusually elevated energy, reduced need for sleep, racing thoughts, or impulsive decisions. The differences between them aren't academic: a medication that helps one can worsen another.",
      },
      { type: "h2", text: "Why careful diagnosis comes first" },
      {
        type: "p",
        review: true,
        text: "Bipolar spectrum conditions are frequently misdiagnosed as depression for years, because people seek help during lows and don't report highs they didn't experience as a problem. A thorough evaluation asks about the whole pattern — energy, sleep, spending, speech, behavior over time, and family history — before any treatment is chosen.",
      },
      { type: "h2", text: "Ongoing care" },
      {
        type: "p",
        text: "Mood disorders are usually managed over time rather than fixed in one visit. That means monitoring, honest conversations about how treatment is working, attention to sleep and routine, and coordination with your therapist and physicians. Stability is the goal — and it's achievable.",
      },
    ],
    relatedServices: ["comprehensive-psychiatric-evaluation", "medication-management", "adult-psychiatry"],
  },
  {
    slug: "irritability-emotional-dysregulation",
    name: "Irritability & Emotional Dysregulation",
    short: "Outbursts, rage, and emotional storms — in children or adults — that have outgrown 'just a temper.'",
    heroLede:
      "Frequent outbursts and emotional storms are a signal worth taking seriously — not a character verdict on you or your child.",
    seoTitle: "Irritability & Emotional Dysregulation Treatment — Suffern, NY",
    seoDescription:
      "Evaluation of severe irritability and emotional dysregulation in children, teens, and adults in Suffern, NY. Understanding what's underneath the outbursts before treating them.",
    blocks: [
      {
        type: "p",
        text: "Irritability is one of the least specific symptoms in psychiatry — and one of the most disruptive to family life. In children, chronic severe outbursts may relate to ADHD, anxiety, mood conditions, or developmental factors. In adults, a short fuse can accompany depression, sleep deprivation, substance effects, hormonal transitions, or chronic stress.",
      },
      { type: "h2", text: "The evaluation question: what's underneath?" },
      {
        type: "p",
        text: "Treating irritability directly, without understanding what drives it, rarely works. Our evaluation looks for the pattern: when outbursts happen, what precedes them, what home and school or work report, what sleep looks like, and what else is going on medically and emotionally.",
      },
      { type: "h2", text: "What helps" },
      {
        type: "p",
        review: true,
        text: "Treatment follows the cause: managing an underlying condition, adjusting a medication that's contributing, behavioral strategies for families, school coordination, and — where clinically appropriate — medication targeted at the underlying diagnosis rather than the anger itself.",
      },
    ],
    relatedServices: ["child-adolescent-psychiatry", "comprehensive-psychiatric-evaluation", "collaborative-consultation"],
  },
];

export function getCondition(slug: string) {
  return conditions.find((c) => c.slug === slug);
}
