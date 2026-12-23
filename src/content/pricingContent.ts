/**
 * Copy for the unlaunched /pricing page (Design System §82, issue #94).
 *
 * Revision 3 (2026-11-21, final direction): the Project Readiness Engagement
 * (one-time, project-specific fee) and optional Ongoing Procurement Support
 * (monthly). Founder-supplied copy, used exactly, with headings and the
 * button in sentence case (§7.7). The example fees are illustrative for one
 * example contract; the internal pricing model and any monthly support price
 * are not published.
 *
 * Revision 4 (2026-12-21): the engagement's example table is categorised by the
 * completeness of the project documentation, and the deliverables are
 * introduced as the JiTpro Procurement Playbook.
 *
 * Revision 5 (2026-12-22): the engagement shows fee ranges for three
 * illustrative contract values and the three factors that determine the fee.
 */

export const PRICING_META = {
  title: 'Pricing | JiTpro',
  description:
    'Straightforward, project-by-project pricing for the JiTpro Project Readiness Engagement and optional Ongoing Procurement Support. No software subscriptions or annual license fees.',
} as const;

export const HERO = {
  eyebrow: 'Pricing',
  headline: ['Straightforward pricing.', 'One project at a time.'],
  lead: 'No software subscriptions. No annual license fees. No long-term commitments.',
  paragraph:
    'JiTpro provides experienced construction professionals dedicated to preparing your project for successful execution while your team focuses on getting construction underway.',
  statement: 'You bring us in when you win a project. You pay for the services that project needs. Nothing more.',
} as const;

export const PRICING = {
  heading: 'What does JiTpro cost?',
  intro: [
    'Every project is different, but our pricing follows a consistent approach.',
    'We evaluate the scale and complexity of your project, the completeness of available project documentation, and the timing of your engagement to establish a fee for developing your JiTpro Procurement Playbook.',
  ],
} as const;

export interface PriceExample {
  contractValue: string;
  percentRange: string;
  feeRange: string;
}

export interface FeeFactor {
  name: string;
  description: string;
}

export const ENGAGEMENT: {
  name: string;
  tag: string;
  intro: string;
  exampleCaption: string;
  columns: readonly [string, string];
  rows: readonly PriceExample[];
  factorsHeading: string;
  factors: readonly FeeFactor[];
  disclaimer: readonly string[];
  promise: string;
  deliverablesHeading: string;
  deliverablesIntro: string;
  deliverables: readonly string[];
} = {
  name: 'Project Readiness Engagement',
  tag: 'One-time, project-specific fee.',
  intro:
    'The following examples illustrate what you might expect to invest in a JiTpro Procurement Playbook across a range of project sizes.',
  /* Revision 5 (§82): three illustrative contract values with fee and percentage ranges, exactly as approved. The
     internal sliding-scale formula is not published; these are display strings, not inputs to a calculation. */
  exampleCaption: 'Illustrative project fees',
  columns: ['Contract value', 'Estimated fee'],
  rows: [
    { contractValue: '$1 million', percentRange: '0.90% – 1.10%', feeRange: '$9,000 – $11,000' },
    { contractValue: '$3.5 million', percentRange: '0.40% – 0.60%', feeRange: '$14,000 – $21,000' },
    { contractValue: '$10 million', percentRange: '0.28% – 0.42%', feeRange: '$28,000 – $42,000' },
  ],
  factorsHeading: 'What determines your fee?',
  factors: [
    {
      name: 'Project documentation',
      description: 'The completeness of available drawings, specifications, schedules, and supporting information.',
    },
    {
      name: 'Project complexity',
      description: 'The scope, systems, and procurement requirements unique to your project.',
    },
    {
      name: 'Engagement timing',
      description:
        'The time available to establish procurement control before critical project deadlines. Engaging JiTpro early allows us to plan and allocate resources more efficiently.',
    },
  ],
  disclaimer: [
    'These figures are illustrative estimates, not fixed pricing packages.',
    'Every engagement is individually scoped and priced following a review of your project information.',
  ],
  promise: "You'll know what we're delivering and what it will cost before we begin.",
  deliverablesHeading: 'Your JiTpro Procurement Playbook',
  deliverablesIntro:
    'Every engagement delivers a comprehensive, project-specific procurement plan supported by seven integrated deliverables:',
  deliverables: [
    'Scope Validation & Coverage',
    'Project Readiness Gap Assignment',
    'Commitment Register',
    'Product Register',
    'Submittal Register',
    'Procurement Register',
    'Procurement Schedule',
  ],
};

export const SUPPORT = {
  name: 'Ongoing Procurement Support',
  tag: 'Optional monthly service.',
  paragraph:
    'Once your JiTpro Procurement Playbook is established, JiTpro can remain involved to help maintain procurement control as construction progresses.',
  listIntro: 'For a defined monthly fee, we can provide an agreed workflow that includes:',
  items: [
    'Weekly procurement status reviews.',
    'Maintenance of the Procurement Schedule and applicable registers.',
    'Monitoring upcoming and outstanding commitments.',
    'Identification of actions requiring attention.',
    'Concise weekly readiness updates.',
    'Monthly project leadership review.',
  ],
  note: 'The actual support scope, meeting frequency, responsibilities, and monthly fee are established in the proposal.',
  promise: 'Continue for as long as your project needs our support.',
} as const;

export const FINANCIAL_SENSE = {
  heading: "You're already paying for this work.",
  paragraphs: [
    'Every construction project needs a procurement plan that is as deliberate as its construction schedule.',
    'But when a new project begins, your team faces two competing demands: getting construction underway and preparing everything the field will need in the months ahead.',
    'Both are essential. Both require time. And both compete for the same people.',
  ],
  turn: 'JiTpro provides a dedicated team to develop your project-specific Procurement Playbook.',
  afterTurn: [
    'The Playbook establishes what needs to happen, who is responsible, and when each requirement must be completed. It gives your team a step-by-step plan for managing upstream decisions, approvals, and commitments on time.',
    "Your team already has to do this work. We're here to make sure it's planned early and deliberately, protecting your construction schedule and your profits.",
  ],
  statement: 'We believe JiTpro costs less than recovering from a single significant procurement error.',
} as const;

export const BUSINESS_MODEL = {
  heading: 'One project. Your choice.',
  lead: 'No company-wide subscriptions. No annual software licenses. No obligation to hire JiTpro on your next project.',
  lines: ['Win a project? Bring us in.', "Don't have a project that needs us? You don't pay us."],
  belief: 'We believe the value of our work should be the reason you bring us back, not a long-term contractual obligation.',
  goal: 'Our goal is simple: Help you keep more of the profit you worked so hard to earn.',
} as const;

export const FINAL_CTA = {
  heading: "Let's get your next project ready.",
  lead: 'No new software to master. No additional full-time staff to hire.',
  paragraph:
    'Just experienced construction professionals helping your team establish the clarity, planning, and accountability needed to support field execution.',
  action: "Let's talk about your project",
} as const;
