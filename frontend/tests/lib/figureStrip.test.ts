import { test } from 'node:test';
import assert from 'node:assert/strict';
import { figureColumns } from '../../src/lib/figureStrip.ts';

test('a strip of up to five figures shows them all in one row', () => {
  assert.equal(figureColumns(3), 3);
  assert.equal(figureColumns(5), 5);
  assert.equal(figureColumns(2), 2);
  assert.equal(figureColumns(0), 1);
});

test('a longer strip wraps into even rows of three to five', () => {
  assert.equal(figureColumns(6), 3);
  assert.equal(figureColumns(8), 4);
  assert.equal(figureColumns(10), 5);
  assert.equal(figureColumns(7), 4);
});
