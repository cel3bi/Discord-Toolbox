import test from 'node:test';
import assert from 'node:assert/strict';
import { createTokenReader, findTokenModule } from '../src/platform/tampermonkey.js';

const TOKEN = 'a-session-value-for-tests-only-0123456789';

// Four runtimes chained on one chunk array, as on discord.com: only the first
// has the full module cache with the token module.
function fakePage({ withModule = true, hidden = true } = {}) {
  const tokenModule = {
    getToken: () => TOKEN,
    hideToken() {},
    showToken() {},
  };
  const runtimes = [
    { c: { 1: { exports: { other: true } }, 247775: { exports: withModule ? tokenModule : {} } }, m: {} },
    { m: {} },
    { c: { 9: { exports: { getToken: () => 'not-it' } } }, m: {} },
  ];
  const chunks = [];
  chunks.push = (entry) => {
    for (const runtime of runtimes) entry[2]?.(runtime);
    return Array.prototype.push.call(chunks, entry);
  };
  return { page: { webpackChunkdiscord_app: chunks }, storage: hidden ? null : JSON.stringify(TOKEN) };
}

function fakeDoc(storageValue) {
  const appended = [];
  const doc = {
    body: { append: (node) => appended.push(node) },
    createElement: () => ({
      style: {}, setAttribute() {}, remove() { appended.pop(); },
      contentWindow: { localStorage: { getItem: () => storageValue } },
    }),
  };
  return { doc, appended };
}

test('the token module is found by its exports, across chained runtimes', () => {
  const { page } = fakePage();
  const found = findTokenModule(page);
  assert.equal(found.getToken(), TOKEN);
  assert.equal(page.webpackChunkdiscord_app.length, 0, 'the probe chunk is removed again');
  assert.equal(findTokenModule({}), null);
});

test('the reader prefers the module while Discord hides the token from storage', async () => {
  const { page } = fakePage({ hidden: true });
  const { doc } = fakeDoc(null);
  assert.equal(await createTokenReader(doc, page).get(), TOKEN);
});

test('the reader falls back to storage, and leaves no frame behind', async () => {
  const { page } = fakePage({ withModule: false, hidden: false });
  const { doc, appended } = fakeDoc(JSON.stringify(TOKEN));
  assert.equal(await createTokenReader(doc, page).get(), TOKEN);
  assert.equal(appended.length, 0);
});

test('no module and no storage reads as signed out', async () => {
  const { doc } = fakeDoc(null);
  assert.equal(await createTokenReader(doc, {}).get(), null);
});
