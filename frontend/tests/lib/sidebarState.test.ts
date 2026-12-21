import { test } from 'node:test';
import assert from 'node:assert/strict';
import { sidebarOpenFromCookie } from '../../src/lib/sidebarState.ts';

test('the page list stays closed after a reload when the person closed it', () => {
  assert.equal(sidebarOpenFromCookie('theme=dark; sidebar_state=false; other=1'), false);
});

test('the page list opens when the person left it open', () => {
  assert.equal(sidebarOpenFromCookie('sidebar_state=true'), true);
});

test('the page list opens on a first visit with no cookie', () => {
  assert.equal(sidebarOpenFromCookie(''), true);
  assert.equal(sidebarOpenFromCookie('not_sidebar_state=false'), true);
});
