import test from 'node:test';
import assert from 'node:assert/strict';
import {
  describeScope, matchesConversationFilter, matchesKinds, messageInScope, normalizeScope, searchBounds,
} from '../src/engine/filters.js';
import { authorizeRun, createReview, resolveAfterAction } from '../src/engine/review.js';
import { createWhitelist, resolvePastedPeople } from '../src/engine/whitelist.js';
import { snowflakeFromTime, snowflakeTime, isSnowflake, compareSnowflakes } from '../src/engine/snowflake.js';
import { redact } from '../src/engine/redact.js';
import { memoryStorage } from './helpers/harness.js';

const ME = '100000000000000001';
const conversation = (extra = {}) => ({
  id: '300000000000000001', kind: 'dm', name: 'Ada', userId: '200000000000000001', status: 'friend',
  recipients: [{ id: '200000000000000001', username: 'ada_lane', globalName: 'Ada' }],
  lastActivityAt: Date.parse('2026-01-01'), counts: { mine: 10, theirs: 3 }, ...extra,
});

test('snowflakes convert to and from time', () => {
  const at = Date.parse('2024-05-01T00:00:00Z');
  const id = snowflakeFromTime(at);
  assert.equal(snowflakeTime(id), at);
  assert.equal(isSnowflake(id), true);
  assert.equal(isSnowflake('12a'), false);
  assert.equal(compareSnowflakes('2', '10'), -1);
});

test('redact removes token-shaped strings and known secrets', () => {
  assert.equal(redact('token secret-value-123 here', ['secret-value-123']), 'token [redacted] here');
  const shaped = ['MTAwMDAwMDAwMDAwMDAwMDAx', 'GabcdE', 'abcdefghijklmnopqrstuvwxyz0123'].join('.');
  assert.match(redact(`x ${shaped} y`), /\[redacted\]/);
});

test('conversation filters stack', () => {
  const now = Date.parse('2026-12-01');
  assert.equal(matchesConversationFilter(conversation(), { statuses: ['friend'] }, now), true);
  assert.equal(matchesConversationFilter(conversation(), { statuses: ['blocked'] }, now), false);
  assert.equal(matchesConversationFilter(conversation(), { quietMonths: 6 }, now), true);
  assert.equal(matchesConversationFilter(conversation(), { quietMonths: 12 }, now), false);
  assert.equal(matchesConversationFilter(conversation(), { minMine: 11 }, now), false);
  assert.equal(matchesConversationFilter(conversation(), { maxMine: 10 }, now), true);
  assert.equal(matchesConversationFilter(conversation(), { nameContains: 'LANE' }, now), true);
  assert.equal(matchesConversationFilter(conversation(), { onlyITalked: true }, now), false);
  assert.equal(matchesConversationFilter(conversation({ counts: { mine: 4, theirs: 0 } }), { onlyITalked: true }, now), true);
});

test('scope normalisation rejects bad input with plain messages', () => {
  assert.throws(() => normalizeScope({ range: { mode: 'between', after: '2025-01-01', before: '2024-01-01' } }), /start date must be before/);
  assert.throws(() => normalizeScope({ range: { mode: 'keep-last', keepLast: 0 } }), /whole number/);
  assert.throws(() => normalizeScope({ kinds: { regex: '(' } }), /not a valid regular expression/);
  const scope = normalizeScope({});
  assert.equal(scope.skipPinned, true);
  assert.equal(scope.range.mode, 'all');
});

test('kinds match attachments, images, files, links and voice', () => {
  const scope = (kinds) => normalizeScope({ kinds });
  const image = { content: '', attachments: [{ filename: 'a.png', content_type: 'image/png' }] };
  const file = { content: '', attachments: [{ filename: 'a.pdf', content_type: 'application/pdf' }] };
  const voice = { content: '', flags: 1 << 13, attachments: [{ filename: 'voice-message.ogg', content_type: 'audio/ogg' }] };
  const link = { content: 'see https://example.com' };
  assert.equal(matchesKinds(image, scope({ images: true })), true);
  assert.equal(matchesKinds(file, scope({ images: true })), false);
  assert.equal(matchesKinds(file, scope({ files: true })), true);
  assert.equal(matchesKinds(voice, scope({ files: true })), false);
  assert.equal(matchesKinds(voice, scope({ voice: true })), true);
  assert.equal(matchesKinds(link, scope({ links: true })), true);
  assert.equal(matchesKinds(link, scope({ text: 'EXAMPLE' })), true);
  assert.equal(matchesKinds(link, scope({ regex: '^see' })), true);
  assert.equal(matchesKinds(link, scope({})), true);
});

test('dates bound search and single messages alike', () => {
  const scope = normalizeScope({ range: { mode: 'between', after: '2024-01-01', before: '2024-06-01' } });
  const bounds = searchBounds(scope);
  assert.equal(snowflakeTime(bounds.minId), Date.parse('2024-01-01'));
  assert.equal(snowflakeTime(bounds.maxId), Date.parse('2024-06-01'));
  assert.equal(messageInScope({ timestamp: '2024-03-01T00:00:00Z' }, scope).inScope, true);
  assert.equal(messageInScope({ timestamp: '2023-03-01T00:00:00Z' }, scope).reason, 'out-of-range');
  assert.equal(messageInScope({ timestamp: '2024-03-01T00:00:00Z', pinned: true }, scope).reason, 'pinned');
  assert.match(describeScope(scope), /between 2024-01-01 and 2024-06-01/);
});

test('the whitelist is per account and protects DMs and groups', async () => {
  const storage = memoryStorage();
  const list = createWhitelist({ storage, accountId: ME, now: () => 1 });
  await list.load();
  await list.starUsers([{ id: '200000000000000001', label: 'Ada' }]);
  assert.equal(list.protects(conversation()), true);
  assert.equal(list.protects(conversation({ kind: 'group', userId: null })), true, 'a group with a starred person');
  const other = createWhitelist({ storage, accountId: '100000000000000002' });
  await other.load();
  assert.equal(other.protects(conversation()), false);
  assert.equal(await list.toggle(conversation()), false);
  assert.equal(list.protects(conversation()), false);
});

test('pasted usernames and IDs resolve against known people', () => {
  const known = [{ id: '200000000000000001', username: 'ada_lane', globalName: 'Ada' }];
  const { matched, unknown } = resolvePastedPeople('@ada_lane, 200000000000000099\nnobody', known);
  assert.deepEqual(matched.map((entry) => entry.id), ['200000000000000001', '200000000000000099']);
  assert.deepEqual(unknown, ['nobody']);
});

test('after-actions fall back safely by chat kind and relationship', () => {
  assert.equal(resolveAfterAction({ kind: 'dm', status: 'none', after: 'unfriend-close' }), 'close');
  assert.equal(resolveAfterAction({ kind: 'group', after: 'block-close' }), 'leave');
  assert.equal(resolveAfterAction({ kind: 'dm', after: 'leave-silent' }), 'close');
  assert.equal(resolveAfterAction({ kind: 'group', after: 'mute' }), 'mute');
});

function plan(items, extra = {}) {
  return { accountId: ME, accountName: 'Me', scope: normalizeScope({}), items, ...extra };
}
const dm = (n, extra = {}) => ({
  channelId: `30000000000000000${n}`, userId: `20000000000000000${n}`, kind: 'dm', name: `P${n}`, status: 'friend',
  expected: { messages: 100 }, ...extra,
});

test('no run needs a typed phrase: the confirm sheet is the confirmation', () => {
  const big = createReview(plan([dm(1, { expected: { messages: 1284 } })]), { now: 0 });
  assert.equal(big.confirmation.required, false);
  const unfriend = createReview(plan([dm(1, { after: 'unfriend-close', expected: { messages: 0 } })]), { now: 0 });
  assert.equal(unfriend.confirmation.required, false);
  assert.ok(authorizeRun(unfriend, { accountId: ME, now: 0 }));
});

test('counts not known yet are marked, so the run counts as it goes', () => {
  const known = createReview(plan([dm(1), dm(2)]), { now: 0 });
  assert.equal(known.totals.known, true);
  const mixed = createReview(plan([dm(1), dm(2, { expected: { messages: 0, known: false } })]), { now: 0 });
  assert.equal(mixed.items[1].expected.known, false);
  assert.equal(mixed.totals.known, false);
  assert.equal(mixed.totals.messages, 100);
});

test('a review is frozen and binds the account, chats and expiry', () => {
  const review = createReview(plan([dm(1), dm(2, { after: 'block-close' })]), { now: 1000 });
  assert.ok(Object.isFrozen(review.items[0]));
  assert.throws(() => { review.items[0].after = 'keep'; });
  assert.throws(() => authorizeRun(review, { accountId: '100000000000000009', now: 1000 }), /account-changed/);
  assert.throws(() => authorizeRun(review, { accountId: ME, now: review.expiresAt }), /review-expired/);
  const grant = authorizeRun(review, { accountId: ME, now: 1000 });
  assert.equal(grant.reviewId, review.id);
  assert.throws(() => createReview(plan([dm(1), dm(1)])), /review-duplicate/);
});
