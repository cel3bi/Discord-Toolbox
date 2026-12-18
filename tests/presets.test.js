import test from 'node:test';
import assert from 'node:assert/strict';
import { createDiscovery } from '../src/engine/discovery.js';
import { normalizeScope } from '../src/engine/filters.js';
import { applyQuickPick, QUICK_PICKS, quickPick } from '../src/engine/presets.js';
import { authorizeRun, createReview, resolveAfterAction } from '../src/engine/review.js';
import { createRunController } from '../src/engine/run-controller.js';
import { setup } from './helpers/harness.js';

async function inbox(env) {
  const discovery = createDiscovery({ client: env.readClient, pacer: env.pacer, meId: env.fake.me.id });
  await discovery.loadOpen();
  await discovery.findClosedWithPeople();
  await discovery.scanAllMyChats();
  await discovery.countAll(undefined, { theirs: true });
  return discovery;
}

test('every quick pick has a label, a summary and a valid after-action and scope', () => {
  const ids = new Set();
  for (const pick of QUICK_PICKS) {
    assert.ok(!ids.has(pick.id), `duplicate ${pick.id}`);
    ids.add(pick.id);
    assert.ok(pick.label && pick.summary);
    assert.doesNotThrow(() => normalizeScope(pick.scope ?? {}), pick.id);
    assert.ok(['keep', 'close', 'unfriend-close', 'block-close', 'ignore-close', 'mute', 'leave', 'leave-silent'].includes(pick.after));
  }
});

test('"not my friends" and its opposite split the DMs cleanly', async () => {
  const env = setup();
  const discovery = await inbox(env);
  const list = discovery.list();
  const notFriends = applyQuickPick(quickPick('not-friends-block'), list).selected;
  const friends = applyQuickPick(quickPick('friends-unfriend'), list).selected;
  assert.ok(notFriends.length > 0 && friends.length > 0);
  assert.equal(notFriends.filter((id) => friends.includes(id)).length, 0, 'no chat is in both');
  assert.ok(notFriends.includes(env.channels.gus), 'a closed chat with a stranger is found');
  assert.ok(notFriends.includes(env.channels.fay), 'a blocked person counts as not a friend');
  assert.ok(!notFriends.includes(env.channels.gone), 'deleted accounts are not blocked');
  assert.ok(friends.includes(env.channels.ben) && friends.includes(env.channels.cleo));
  assert.ok(!notFriends.includes(env.channels.group) && !friends.includes(env.channels.group), 'groups are left out');
});

test('starred people are never picked', async () => {
  const env = setup();
  const discovery = await inbox(env);
  const starred = new Set([env.ids.ben]);
  const result = applyQuickPick(quickPick('friends-unfriend'), discovery.list(), { isProtected: (c) => starred.has(c.userId) });
  assert.ok(!result.selected.includes(env.channels.ben));
  assert.equal(result.protectedCount, 1);
});

test('picks that need their count report the chats still uncounted', async () => {
  const env = setup();
  const discovery = createDiscovery({ client: env.readClient, pacer: env.pacer, meId: env.fake.me.id });
  await discovery.loadOpen();
  const before = applyQuickPick(quickPick('strangers-silent'), discovery.list());
  assert.equal(before.selected.length, 0);
  assert.ok(before.unknown > 0);
  await discovery.countAll(undefined, { theirs: true });
  const after = applyQuickPick(quickPick('strangers-silent'), discovery.list());
  assert.equal(after.unknown, 0);
  assert.deepEqual(after.selected, [env.channels.noReply], 'the stranger who never wrote back');
  const friendsSilent = applyQuickPick(quickPick('friends-silent'), discovery.list());
  assert.ok(!friendsSilent.selected.includes(env.channels.ben));
});

test('"not my friends: wipe, then block" runs end to end on the fake API', async () => {
  const env = setup();
  const discovery = await inbox(env);
  const pick = quickPick('not-friends-block');
  const ids = applyQuickPick(pick, discovery.list()).selected;
  const items = ids.map((id) => {
    const c = discovery.get(id);
    return { channelId: c.id, userId: c.userId, kind: c.kind, name: c.name, status: c.status, expected: { messages: c.counts.mine ?? 0 } };
  });
  const review = createReview({ accountId: env.fake.me.id, tool: 'dm-cleaner', scope: normalizeScope(pick.scope ?? {}), defaultAfter: pick.after, items }, { now: env.clock.now() });
  const grant = authorizeRun(review, { typed: review.confirmation.phrase, accountId: env.fake.me.id, now: env.clock.now() });
  const run = createRunController({
    client: env.client, pacer: env.pacer, review, grant, now: env.clock.now,
    verifyAccount: async () => (await env.client.me()).user?.id ?? null,
  });
  const summary = await run.start();
  assert.equal(summary.status, 'completed');
  for (const id of ids) {
    const userId = discovery.get(id).userId;
    assert.equal(env.fake.myMessages(id).length, 0);
    assert.equal(env.fake.state.relationships.get(userId)?.type, 2, 'blocked');
    assert.equal(env.fake.state.channels.get(id).open, false, 'closed');
  }
  assert.equal(env.fake.state.relationships.get(env.ids.ben).type, 1, 'friends untouched');
  assert.ok(env.fake.myMessages(env.channels.ben).length > 0);
});

test('"take back my reactions" keeps every message', async () => {
  const env = setup();
  const pick = quickPick('reactions-only');
  const mineBefore = env.fake.myMessages(env.channels.ada).length;
  const review = createReview({
    accountId: env.fake.me.id, tool: 'dm-cleaner', scope: normalizeScope(pick.scope), defaultAfter: pick.after,
    items: [{ channelId: env.channels.ada, userId: env.ids.ada, kind: 'dm', name: 'ada', status: 'friend', expected: { messages: 0 } }],
  }, { now: env.clock.now() });
  const grant = authorizeRun(review, { accountId: env.fake.me.id, now: env.clock.now() });
  const summary = await createRunController({
    client: env.client, pacer: env.pacer, review, grant, now: env.clock.now, verifyAccount: async () => env.fake.me.id,
  }).start();
  assert.equal(env.fake.myMessages(env.channels.ada).length, mineBefore);
  assert.equal(summary.tasks[0].reactions, 3);
  assert.equal(summary.tasks[0].status, 'verified');
  assert.throws(() => normalizeScope({ deleteMessages: false }), /Choose something to remove/);
});

test('a non-friend unfriend pick falls back to close', () => {
  assert.equal(resolveAfterAction({ kind: 'dm', status: 'blocked', after: 'unfriend-close' }), 'close');
});
