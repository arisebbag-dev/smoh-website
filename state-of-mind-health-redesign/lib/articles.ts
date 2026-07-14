import type { ContentBlock } from "./services";

export interface Article {
  slug: string;
  title: string;
  category: string;
  summary: string;
  seoDescription: string;
  blocks: ContentBlock[];
}

/**
 * Launch articles — complete drafts, not stubs. All medical content flagged
 * for provider review before publication.
 */
export const articles: Article[] = [
  {
    slug: "what-to-expect-first-psychiatric-evaluation",
    title: "What to Expect at Your First Psychiatric Evaluation",
    category: "Getting started",
    summary: "A plain-language walkthrough of the first appointment — what's asked, why, and what happens after.",
    seoDescription: "What actually happens at a first psychiatric evaluation: what you'll be asked, what to bring, and what happens afterward.",
    blocks: [
      { type: "p", text: "If you've never seen a psychiatric provider, the first appointment can feel like a leap into the unknown. Knowing the shape of the visit ahead of time makes it easier — and helps you get more out of it." },
      { type: "h2", text: "It's a conversation, not an interrogation" },
      { type: "p", text: "The heart of an evaluation is your story: what's been happening, when it started, how it affects your days. Your provider will ask about sleep, appetite, energy, mood, concentration, and history — both medical and psychiatric. None of the questions are tricks, and there are no wrong answers. If a question feels too personal to answer yet, you can say so." },
      { type: "h2", text: "Why so many questions about your body?" },
      { type: "p", review: true, text: "Physical health shapes mental health. Medical conditions, medications, and sleep can all influence psychiatric symptoms, which is why a thorough evaluation asks about them — and why your provider may occasionally suggest laboratory work before finalizing a plan." },
      { type: "h2", text: "What to bring" },
      { type: "list", items: ["A list of current medications and doses", "Anything you know about past psychiatric treatment — what was tried and what happened", "Recent lab results, if you have them", "For a child or teen: report cards, teacher comments, or prior evaluations if available", "Your questions — write them down; everyone forgets them in the room"] },
      { type: "h2", text: "What happens at the end" },
      { type: "p", text: "Your provider shares clinical impressions and discusses options — which might include medication, testing, therapy referral, or simply a follow-up plan. You should leave understanding what comes next and why. If anything is unclear, ask. The plan belongs to you." },
    ],
  },
  {
    slug: "medication-management-what-patients-should-know",
    title: "Medication Management: What Patients Should Know",
    category: "Treatment",
    summary: "How psychiatric medication decisions are made, what a fair trial looks like, and the questions worth asking.",
    seoDescription: "How psychiatric medication decisions are made: fair trials, side effects, follow-up, and the questions every patient should ask.",
    blocks: [
      { type: "p", text: "Psychiatric medication carries more mythology than almost any other area of medicine — that it changes who you are, that needing it is weakness, that once you start you can never stop. Good medication management replaces mythology with clear information and honest monitoring." },
      { type: "h2", text: "A fair trial takes time" },
      { type: "p", review: true, text: "Many psychiatric medications take weeks to show their full effect, and finding the right dose is part of the process. A medication hasn't 'failed' until it's had an adequate trial at an adequate dose — which is one reason a detailed history of past treatment matters so much." },
      { type: "h2", text: "Side effects are information" },
      { type: "p", text: "You should always know what side effects are common, which are temporary, and which warrant a call to the office. Reporting side effects honestly isn't complaining — it's data your provider needs to adjust the plan." },
      { type: "h2", text: "Questions worth asking your prescriber" },
      { type: "list", items: ["What is this medication intended to improve, specifically?", "How long until we know whether it's working?", "What side effects should I watch for, and which mean I should call?", "How does this interact with my other medications?", "What's the plan if it doesn't help?", "If it does help — how long would I take it, and how would we ever stop?"] },
      { type: "p", text: "A prescriber who welcomes these questions is a good sign. Medication decisions made with you — not at you — are the ones that tend to last." },
    ],
  },
  {
    slug: "pharmacogenomic-testing-what-it-can-and-cannot-tell-us",
    title: "What Pharmacogenomic Testing Can and Cannot Tell Us",
    category: "Testing",
    summary: "An honest look at genetic testing in psychiatry — genuinely useful in the right cases, oversold in others.",
    seoDescription: "An honest explanation of pharmacogenomic testing in psychiatry: what metabolism results actually mean, and what no genetic test can promise.",
    blocks: [
      { type: "p", text: "Genetic testing in psychiatry attracts two kinds of headlines: breathless promises that a cheek swab will find your perfect medication, and dismissals that it's useless. The truth sits between." },
      { type: "h2", text: "What the test actually measures" },
      { type: "p", review: true, text: "Pharmacogenomic panels look at genes involved in drug metabolism — how quickly your body processes certain medications. If you metabolize a drug unusually fast, a standard dose may do little; unusually slowly, and a standard dose may act more like a high one, with more side effects." },
      { type: "h2", text: "What it cannot do" },
      { type: "p", review: true, text: "No genetic test can tell you which medication will relieve your depression or anxiety. Response depends on far more than metabolism — diagnosis, biology we can't yet measure, other medications, health, and circumstances. Any marketing that promises 'the right medication for your DNA' is ahead of the science." },
      { type: "h2", text: "When it's genuinely useful" },
      { type: "list", review: true, items: ["Unexpected or severe side effects at normal doses", "Multiple medication trials with little effect", "Family history of unusual medication responses", "Complex medication combinations where metabolism interactions matter"] },
      { type: "p", text: "Used this way — as one input weighed with history, symptoms, and clinical judgment — testing can reduce guesswork. Used as an oracle, it disappoints. We offer it when it's likely to add something, and we'll tell you when it isn't." },
    ],
  },
  {
    slug: "understanding-out-of-network-benefits-superbills",
    title: "Understanding Out-of-Network Benefits and Superbills",
    category: "Fees & insurance",
    summary: "How out-of-network reimbursement actually works, and the five questions to ask your insurance company.",
    seoDescription: "How superbills and out-of-network mental health benefits work: what to ask your insurer and how reimbursement is calculated.",
    blocks: [
      { type: "p", text: "\"Out-of-network\" sounds like \"not covered,\" but for many insurance plans that's not true. If your plan includes out-of-network benefits, you can often recover a meaningful portion of what you pay for care — you just have to file for it. Here's how the pieces fit." },
      { type: "h2", text: "What a superbill is" },
      { type: "p", text: "A superbill is a detailed receipt with everything your insurer needs to process an out-of-network claim: provider information, dates of service, diagnostic and service codes, and amounts paid. We provide one after your visits; you submit it to your insurer through their claims process." },
      { type: "h2", text: "Five questions to ask your insurer" },
      { type: "list", items: ["Do I have out-of-network benefits for outpatient mental health?", "What is my out-of-network deductible, and how much of it have I met?", "What percentage do you reimburse after the deductible — and of what 'allowed amount'?", "How do I submit a superbill, and what's the filing deadline?", "Do you need any pre-authorization for outpatient psychiatric visits?"] },
      { type: "h2", text: "Why some practices work this way" },
      { type: "p", text: "Insurance networks constrain appointment length and treatment decisions in ways patients rarely see. Working out-of-network lets a small practice keep evaluations unhurried and decisions clinical. Whether that trade is right for you is a fair question — and we'd rather you make it with clear information." },
    ],
  },
  {
    slug: "when-hormonal-changes-may-affect-mental-health",
    title: "When Hormonal Changes May Affect Mental Health",
    category: "Whole-person care",
    summary: "Postpartum, perimenopause, thyroid — when it makes sense to look beyond a purely psychiatric explanation.",
    seoDescription: "How hormonal transitions like postpartum and perimenopause can influence mood and anxiety, and when evaluation should consider them.",
    blocks: [
      { type: "p", review: true, text: "Mood and hormones are connected — not in the vague way wellness marketing suggests, but in specific, well-documented windows: the postpartum period, perimenopause, thyroid dysfunction, and certain other transitions. Recognizing those windows matters, because treatment that ignores them can be incomplete." },
      { type: "h2", text: "Windows worth paying attention to" },
      { type: "list", review: true, items: ["Postpartum: mood and anxiety changes after childbirth are common, treatable, and nothing to be ashamed of — and severe symptoms deserve urgent attention", "Perimenopause: years of fluctuating hormones can bring new or returning mood symptoms, sleep disruption, and anxiety, sometimes before periods change noticeably", "Thyroid conditions: both overactive and underactive thyroid can mimic or worsen psychiatric symptoms", "Significant menstrual-cycle-linked mood symptoms that interfere with life each month"] },
      { type: "h2", text: "What a careful evaluation does differently" },
      { type: "p", review: true, text: "It asks about timing. Symptoms that track with a hormonal transition point toward different testing and sometimes different treatment than symptoms that don't. That may mean laboratory work, coordination with your gynecologist or endocrinologist, or simply factoring the transition into psychiatric treatment decisions." },
      { type: "p", text: "None of this replaces psychiatric care — it completes it. If you suspect a hormonal thread in your story, say so at your evaluation. It's exactly the kind of detail a complete picture is built from." },
    ],
  },
  {
    slug: "preparing-your-child-for-a-psychiatric-appointment",
    title: "Preparing Your Child for a Psychiatric Appointment",
    category: "Children & teens",
    summary: "How to talk about the visit beforehand, what to bring, and how to make the first appointment easier for everyone.",
    seoDescription: "Practical guidance for parents: how to explain a first psychiatric appointment to a child or teen and what to bring.",
    blocks: [
      { type: "p", text: "For a child, a first psychiatric appointment is mostly a conversation with a friendly adult who asks good questions. For a parent, it's often the end of a long, worried road. A little preparation makes it easier for both of you." },
      { type: "h2", text: "How to explain the visit" },
      { type: "p", text: "Keep it simple and honest, matched to age: \"We're going to see someone whose job is helping kids who feel worried / angry / sad a lot. She's going to ask us some questions so she can figure out how to help.\" Avoid framing it as a consequence of bad behavior, and avoid promising there will or won't be medication — that decision hasn't been made yet." },
      { type: "h2", text: "What helps the evaluation" },
      { type: "list", items: ["Specific examples: what happened, how often, what preceded it", "School input: report cards, teacher emails, any prior evaluations", "Medical history: your child's pediatrician, medications, sleep patterns", "Family history you're comfortable sharing — it's often clinically relevant", "Your own questions, written down"] },
      { type: "h2", text: "During and after" },
      { type: "p", text: "Expect the provider to talk with you together and, depending on age, with your child alone for part of the visit. Afterward, keep your own debrief low-pressure: \"What did you think of her?\" works better than a re-interrogation. And remember — bringing your child in wasn't an overreaction. It was parenting." },
    ],
  },
];

export function getArticle(slug: string) {
  return articles.find((a) => a.slug === slug);
}
