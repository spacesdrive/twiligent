import { test } from 'node:test';
import assert from 'node:assert/strict';
import { automationFigures, automationTitle, sharePercent } from '../../../src/features/automations/automationInsights.ts';
import type { AutomationSummary } from '../../../src/features/automations/automationData.ts';

function summary(overrides: Partial<AutomationSummary> = {}): AutomationSummary {
  return { received: 40, matched: 12, accepted: 11, publicPosted: 6, waiting: 1, attention: 0, rateLimited: 0, ...overrides };
}

test('the title is the plain page name until the counts arrive', () => {
  assert.equal(automationTitle(null, 'Last 7 days'), 'Instagram automation');
});

test('the title says how many comments the rules answered in the period', () => {
  assert.equal(automationTitle(summary(), 'Last 7 days'), 'Rules answered 12 of 40 comments in the last 7 days');
});

test('replies that need attention lead the title, in the singular for one', () => {
  assert.equal(automationTitle(summary({ attention: 1 }), 'Last 24 hours'), '1 reply needs your attention in the last 24 hours');
  assert.equal(automationTitle(summary({ attention: 3 }), 'Last 24 hours'), '3 replies need your attention in the last 24 hours');
});

test('a period without comments says so instead of showing zero of zero', () => {
  assert.equal(automationTitle(summary({ received: 0, matched: 0 }), 'Last 30 days'), 'No comments on accounts with an active rule in the last 30 days');
});

test('a share has no value when there is nothing to compare with', () => {
  assert.equal(sharePercent(3, 0), null);
  assert.equal(sharePercent(1, 3), 33);
});

test('every figure carries a comparison and missing counts show as missing', () => {
  const figures = automationFigures(summary());
  assert.equal(figures.length, 5);
  assert.deepEqual(figures.map(figure => figure.context), ['on active accounts', '30% of comments', '92% of matches', '50% of matches', '1 waiting, 0 rate limited']);
  assert.ok(automationFigures(null).every(figure => figure.value === null));
});

test('a tiny share reads as under one percent, never as none', () => {
  const figures = automationFigures(summary({ received: 1000, matched: 2 }));
  assert.equal(figures[1].context, '<1% of comments');
});
