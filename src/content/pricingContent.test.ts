import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative, resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  BUSINESS_MODEL,
  ENGAGEMENT,
  FINAL_CTA,
  FINANCIAL_SENSE,
  HERO,
  PRICING,
  SUPPORT,
} from './pricingContent';

/** The unlaunched /pricing page (Design System §82, issue #94). */

const SRC = resolve(__dirname, '..');
const read = (path: string) => readFileSync(resolve(__dirname, path), 'utf8');

/** Every string in the page's copy. */
function allCopy(): string[] {
  const out: string[] = [];
  const walk = (value: unknown) => {
    if (typeof value === 'string') out.push(value);
    else if (Array.isArray(value)) value.forEach(walk);
    else if (value && typeof value === 'object') Object.values(value).forEach(walk);
  };
  [HERO, PRICING, ENGAGEMENT, SUPPORT, FINANCIAL_SENSE, BUSINESS_MODEL, FINAL_CTA].forEach(walk);
  return out;
}

function sourceFiles(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return sourceFiles(path);
    return /\.(tsx?|jsx?)$/.test(name) ? [path] : [];
  });
}

describe('pricing page copy', () => {
  it('introduces the illustrative fees with the approved sentence', () => {
    expect(ENGAGEMENT.intro).toBe(
      'The following examples illustrate what you might expect to invest in a JiTpro Procurement Playbook across a range of project sizes.',
    );
  });

  it('shows the three approved illustrative contract values, fee ranges and percentage ranges', () => {
    expect(ENGAGEMENT.exampleCaption).toBe('Illustrative project fees');
    expect(ENGAGEMENT.columns).toEqual(['Contract value', 'Estimated fee']);
    expect(ENGAGEMENT.rows.map((r) => [r.contractValue, r.percentRange, r.feeRange])).toEqual([
      ['$1 million', '0.90% – 1.10%', '$9,000 – $11,000'],
      ['$3.5 million', '0.40% – 0.60%', '$14,000 – $21,000'],
      ['$10 million', '0.28% – 0.42%', '$28,000 – $42,000'],
    ]);
  });

  it('keeps each percentage range consistent with its fee range', () => {
    const num = (s: string) => Number(s.replace(/[$,%]/g, ''));
    const dollars = (s: string) => Number(s.replace(/[$a-z ]/g, '')) * 1_000_000;
    for (const { contractValue, percentRange, feeRange } of ENGAGEMENT.rows) {
      const percents = percentRange.split(' – ').map(num);
      feeRange
        .split(' – ')
        .map(num)
        .forEach((fee, i) => expect((fee / dollars(contractValue)) * 100).toBeCloseTo(percents[i], 4));
    }
  });

  it('lists the three approved fee factors', () => {
    expect(ENGAGEMENT.factorsHeading).toBe('What determines your fee?');
    expect(ENGAGEMENT.factors).toEqual([
      {
        name: 'Project documentation',
        description: 'The completeness of available drawings, specifications, schedules, and supporting information.',
      },
      { name: 'Project complexity', description: 'The scope, systems, and procurement requirements unique to your project.' },
      {
        name: 'Engagement timing',
        description:
          'The time available to establish procurement control before critical project deadlines. Engaging JiTpro early allows us to plan and allocate resources more efficiently.',
      },
    ]);
  });

  it('keeps the approved disclaimer and promise exactly', () => {
    expect(ENGAGEMENT.disclaimer).toEqual([
      'These figures are illustrative estimates, not fixed pricing packages.',
      'Every engagement is individually scoped and priced following a review of your project information.',
    ]);
    expect(ENGAGEMENT.promise).toBe("You'll know what we're delivering and what it will cost before we begin.");
  });

  it('never suggests that waiting to engage JiTpro reduces the cost', () => {
    const banned = [/\bwait/i, /\blater?\b/i, /\bdelay/i, /\bpostpon/i];
    for (const text of allCopy()) for (const pattern of banned) expect(text).not.toMatch(pattern);
  });

  it('does not publish the internal pricing formula', () => {
    for (const text of allCopy()) expect(text).not.toMatch(/formula|multiplier|coefficient|sliding|per million/i);
  });

  it('keeps the approved pricing intro, never referring to project stage', () => {
    expect(PRICING.intro[1]).toBe(
      'We evaluate the scale and complexity of your project, the completeness of available project documentation, and the timing of your engagement to establish a fee for developing your JiTpro Procurement Playbook.',
    );
    expect(PRICING.intro[1]).not.toMatch(/\bdevelopment\b|\bstage/i);
  });

  it('names the Playbook only as the JiTpro Procurement Playbook', () => {
    for (const text of allCopy()) expect(text).not.toContain('Project Readiness Playbook');
    expect(SUPPORT.paragraph).toMatch(/^Once your JiTpro Procurement Playbook is established,/);
  });

  it('introduces the deliverables as the JiTpro Procurement Playbook', () => {
    expect(ENGAGEMENT.deliverablesHeading).toBe('Your JiTpro Procurement Playbook');
    expect(ENGAGEMENT.deliverablesIntro).toBe(
      'Every engagement delivers a comprehensive, project-specific procurement plan supported by seven integrated deliverables:',
    );
  });

  it('publishes no monthly support price', () => {
    for (const text of Object.values(SUPPORT).flat()) {
      expect(text).not.toMatch(/\$\s?\d/);
    }
  });

  it('lists the seven deliverables in order, names only', () => {
    expect(ENGAGEMENT.deliverables).toEqual([
      'Scope Validation & Coverage',
      'Project Readiness Gap Assignment',
      'Commitment Register',
      'Product Register',
      'Submittal Register',
      'Procurement Register',
      'Procurement Schedule',
    ]);
  });

  it('keeps the approved "already paying" copy and closing statement exactly', () => {
    expect(FINANCIAL_SENSE.heading).toBe("You're already paying for this work.");
    expect(FINANCIAL_SENSE.paragraphs).toEqual([
      'Every construction project needs a procurement plan that is as deliberate as its construction schedule.',
      'But when a new project begins, your team faces two competing demands: getting construction underway and preparing everything the field will need in the months ahead.',
      'Both are essential. Both require time. And both compete for the same people.',
    ]);
    expect(FINANCIAL_SENSE.turn).toBe('JiTpro provides a dedicated team to develop your project-specific Procurement Playbook.');
    expect(FINANCIAL_SENSE.afterTurn).toEqual([
      'The Playbook establishes what needs to happen, who is responsible, and when each requirement must be completed. It gives your team a step-by-step plan for managing upstream decisions, approvals, and commitments on time.',
      "Your team already has to do this work. We're here to make sure it's planned early and deliberately, protecting your construction schedule and your profits.",
    ]);
    expect(FINANCIAL_SENSE.statement).toBe('We believe JiTpro costs less than recovering from a single significant procurement error.');
  });

  it('uses no em dashes', () => {
    for (const text of allCopy()) expect(text).not.toContain('—');
    expect(read('../pages/Pricing.tsx')).not.toContain('—');
  });

  it('makes no promises it must not make', () => {
    const banned = [/no contracts?\b/i, /guarantee/i, /\bSaaS\b/i, /platform/i, /poorly/i, /badly/i, /deficien/i, /\beliminat/i, /unlimited/i];
    for (const text of allCopy()) for (const pattern of banned) expect(text).not.toMatch(pattern);
  });

  it('mentions subscriptions and licenses only to say JiTpro has none', () => {
    for (const text of allCopy().filter((t) => /subscription|licen[cs]e/i.test(t))) expect(text).toMatch(/^No /);
  });
});

describe('pricing page launch restrictions', () => {
  it('marks the route noindex, nofollow', () => {
    expect(read('../App.tsx')).toMatch(/path="\/pricing"\s+element=\{[\s\S]*?<RobotsNoindex \/>[\s\S]*?<Pricing \/>/);
    expect(readFileSync(resolve(SRC, '../public/_headers'), 'utf8')).toMatch(/\/pricing\n\s+X-Robots-Tag: noindex, nofollow/);
  });

  it('is not linked from the header, the footer or any other page', () => {
    const allowed = new Set(['App.tsx', 'pages/Pricing.tsx', 'content/pricingContent.ts', 'content/pricingContent.test.ts']);
    const linking = sourceFiles(SRC)
      .map((path) => relative(SRC, path))
      .filter((path) => !allowed.has(path))
      .filter((path) => /['"`]\/pricing\b/.test(readFileSync(join(SRC, path), 'utf8')));
    expect(linking).toEqual([]);
  });
});
