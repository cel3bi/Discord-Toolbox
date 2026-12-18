import test from 'node:test';
import assert from 'node:assert/strict';
import { authorizeRun, createReview } from '../src/engine/review.js';
import { createRunController } from '../src/engine/run-controller.js';
import { setup } from './helpers/harness.js';

function actionRun(env, tool, items) {
  const review = createReview({
    accountId: env.fake.me.id, tool, scope: null, defaultAfter: 'keep',
    items: items.map((item) => ({ kind: 'dm', expected: { messages: 0 }, after: 'keep', name: item.name ?? 'x', ...item })),
  }, { now: env.clock.now() });
  const grant = authorizeRun(review, { typed: review.confirmation.phrase, accountId: env.fake.me.id, now: env.clock.now() });
  return { review, run: createRunController({ client: env.client, pacer: env.pacer, review, grant, now: env.clock.now, verifyAccount: async () => env.fake.me.id }) };
}

test('people actions: unfriend, block, unblock, ignore and unignore', async () => {
  const env = setup();
  const { review, run } = actionRun(env, 'people', [
    { userId: env.ids.ada, action: 'unfriend' },
    { userId: env.ids.ben, action: 'block' },
    { userId: env.ids.fay, action: 'unblock' },
    { userId: env.ids.ivy, action: 'ignore' },
  ]);
  assert.equal(review.totals.unfriends, 1);
  assert.equal(review.totals.blocks, 1);
  assert.equal(review.confirmation.required, true, 'unfriend and block need the typed confirmation');
  const summary = await run.start();
  assert.equal(summary.status, 'completed');
  assert.equal(env.fake.state.relationships.has(env.ids.ada), false);
  assert.equal(env.fake.state.relationships.get(env.ids.ben).type, 2);
  assert.equal(env.fake.state.relationships.has(env.ids.fay), false);
  assert.equal(env.fake.state.relationships.get(env.ids.ivy).user_ignored, true);
  const undo = actionRun(env, 'undo', [{ userId: env.ids.ivy, action: 'unignore' }]);
  await undo.run.start();
  assert.equal(env.fake.state.relationships.get(env.ids.ivy).user_ignored, false);
});

test('requests: cancel outgoing, decline incoming, re-friend sends a request', async () => {
  const env = setup();
  const { run } = actionRun(env, 'tidy', [
    { userId: env.ids.pending, action: 'cancel-request' },
    { userId: env.ids.hal, action: 'decline-request' },
    { userId: env.ids.gus, action: 'refriend' },
  ]);
  const summary = await run.start();
  assert.equal(summary.status, 'completed');
  assert.equal(env.fake.state.relationships.has(env.ids.pending), false);
  assert.equal(env.fake.state.relationships.has(env.ids.hal), false);
  assert.equal(env.fake.state.relationships.get(env.ids.gus).type, 4, 'an outgoing request, never an automatic friendship');
});

test('tidy actions: close, leave a group, reject a message request, mark read', async () => {
  const env = setup();
  const group = env.fake.state.channels.get(env.channels.emptyGroup);
  const ben = env.fake.state.channels.get(env.channels.ben);
  const { run } = actionRun(env, 'tidy', [
    { channelId: env.channels.gone, action: 'close' },
    { channelId: env.channels.emptyGroup, kind: 'group', action: 'leave' },
    { channelId: env.channels.request, action: 'reject-request' },
    { channelId: env.channels.ben, action: 'mark-read', lastMessageId: ben.lastMessageId },
  ]);
  const summary = await run.start();
  assert.equal(summary.status, 'completed');
  assert.equal(env.fake.state.channels.get(env.channels.gone).open, false);
  assert.equal(group.left, true);
  assert.deepEqual(env.fake.state.rejected, [env.channels.request]);
  assert.equal(env.fake.state.acked.length, 1);
  assert.equal(env.fake.state.acked[0].message_id, ben.lastMessageId);
  for (const id of [env.channels.ada, env.channels.big]) assert.ok(env.fake.myMessages(id).length > 0, 'tidy deletes nothing');
});

test('notes and nicknames can be cleared in bulk', async () => {
  const env = setup();
  const { run } = actionRun(env, 'people', [
    { userId: env.ids.ada, action: 'clear-note' },
    { userId: env.ids.ben, action: 'clear-nickname' },
  ]);
  await run.start();
  assert.equal(env.fake.state.notes.has(env.ids.ada), false);
  assert.equal(env.fake.state.relationships.get(env.ids.ben).nickname, null);
});
