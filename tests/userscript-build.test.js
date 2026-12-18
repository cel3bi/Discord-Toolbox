import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { reviewCells, runCells, taskResult } from '../src/ui/views/dm-cleaner.js';

const script = await readFile(new URL('../userscripts/discord-toolbox.user.js', import.meta.url), 'utf8');
const metadata = script.slice(0, script.indexOf('// ==/UserScript=='));

test('the metadata matches the brief', () => {
  assert.match(metadata, /^\/\/ @name {9}Discord Toolbox$/m);
  assert.match(metadata, /^\/\/ @namespace {4}https:\/\/github\.com\/cel3bi\/Discord-Toolbox$/m);
  assert.match(metadata, /^\/\/ @version {6}1\.0\.0$/m);
  assert.match(metadata, /^\/\/ @author {7}@cel3bi$/m);
  assert.match(metadata, /^\/\/ @license {6}MIT$/m);
  for (const host of ['discord.com', 'ptb.discord.com', 'canary.discord.com']) {
    assert.match(metadata, new RegExp(`^// @match {8}https://${host.replace(/\./g, '\\.')}/\\*$`, 'm'));
  }
  assert.match(metadata, /@downloadURL\s+https:\/\/github\.com\/cel3bi\/Discord-Toolbox\/releases\/latest\/download\/discord-toolbox\.user\.js/);
  assert.match(metadata, /@updateURL\s+https:\/\/github\.com\/cel3bi\/Discord-Toolbox\/releases\/latest\/download\/discord-toolbox\.user\.js/);
  assert.doesNotMatch(metadata, /@require|@resource|@connect/);
});

test('the build carries the engine but never the fake API or test hooks for Discord', () => {
  assert.doesNotMatch(script, /createFakeDiscord|buildStandardFixture/);
  assert.match(script, /createRunController/);
  assert.match(script, /hostname === '127\.0\.0\.1'/, 'QA timing only applies on the local QA page');
  assert.doesNotMatch(script, /X-Super-Properties|X-Fingerprint/, 'no copied client headers');
  assert.doesNotMatch(script, /localStorage\.setItem|GM_xmlhttpRequest/);
});

test('the review strip shows what goes and what stays', () => {
  assert.deepEqual(reviewCells({ messages: 0, kept: 0 }), ['empty']);
  assert.deepEqual(reviewCells({ messages: 5, kept: 1 }), ['go', 'go', 'go', 'go', 'go', 'kept'], 'one block per message up to 24');
  const half = reviewCells({ messages: 100, kept: 100 });
  assert.equal(half.length, 24);
  assert.equal(half.filter((cell) => cell === 'go').length, 12);
  assert.equal(reviewCells({ messages: 1, kept: 1000 }).filter((cell) => cell === 'go').length, 1, 'never hides a small run');
});

test('the run strip clears as deletes verify and marks failures', () => {
  assert.equal(runCells({ deleted: 2, alreadyGone: 0, failed: 0, uncertain: 0, status: 'running' }, 5).length, 5);
  const cells = runCells({ deleted: 12, alreadyGone: 0, failed: 1, uncertain: 1, status: 'running' }, 24);
  assert.equal(cells.filter((cell) => cell === 'done').length, 12);
  assert.ok(cells.includes('failed') && cells.includes('uncertain'));
  assert.equal(taskResult({ status: 'verified', after: { status: 'done' } }).tone, 'ok');
  assert.equal(taskResult({ status: 'partial', after: { status: 'held' } }).text, 'Partly wiped; after-action held');
});
