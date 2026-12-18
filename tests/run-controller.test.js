import test from 'node:test';
import assert from 'node:assert/strict';
import { createCheckpointStore } from '../src/engine/checkpoint-store.js';
import { normalizeScope } from '../src/engine/filters.js';
import { authorizeRun, createReview } from '../src/engine/review.js';
import { createRunController } from '../src/engine/run-controller.js';
import { memoryStorage, setup, tick } from './helpers/harness.js';

function item(env, key, extra = {}) {
  const channelId = env.channels[key];
  const channel = env.fake.state.channels.get(channelId);
  const userId = channel.type === 1 ? channel.recipientIds.find((id) => id !== env.fake.me.id) : null;
  const relation = userId ? env.fake.state.relationships.get(userId) : null;
  return {
    channelId,
    userId,
    kind: channel.type === 3 ? 'group' : 'dm',
    name: key,
    status: channel.type === 3 ? 'group' : relation?.type === 1 ? 'friend' : relation?.type === 2 ? 'blocked' : 'none',
    expected: { messages: env.fake.myMessages(channelId).length },
    ...extra,
  };
}

function prepare(env, items, { scope = {}, defaultAfter = 'keep', allowPartialAfter = false, typed } = {}) {
  const review = createReview({
    accountId: env.fake.me.id, accountName: 'Test Me', tool: 'dm-cleaner',
    scope: normalizeScope(scope), defaultAfter, allowPartialAfter, items,
  }, { now: env.clock.now() });
  const grant = authorizeRun(review, { typed: typed ?? review.confirmation.phrase, accountId: env.fake.me.id, now: env.clock.now() });
  return { review, grant };
}

function controller(env, review, grant, extra = {}) {
  const events = [];
  const run = createRunController({
    client: env.client,
    pacer: env.pacer,
    review,
    grant,
    verifyAccount: async () => (await env.client.me()).user?.id ?? null,
    onEvent: (event) => events.push(event),
    now: env.clock.now,
    ...extra,
  });
  return { run, events };
}

test('a run deletes only my messages and leaves theirs', async () => {
  const env = setup();
  const theirsBefore = env.fake.theirMessages(env.channels.ben).length;
  const { review, grant } = prepare(env, [item(env, 'ben')]);
  const { run } = controller(env, review, grant);
  const summary = await run.start();
  assert.equal(summary.status, 'completed');
  assert.equal(env.fake.myMessages(env.channels.ben).length, 0);
  assert.equal(env.fake.theirMessages(env.channels.ben).length, theirsBefore);
  assert.equal(summary.tasks[0].status, 'verified');
  assert.equal(summary.totals.failed, 0);
});

test('pinned messages are kept by default and system messages are skipped', async () => {
  const env = setup();
  const { review, grant } = prepare(env, [item(env, 'ada')]);
  const { run } = controller(env, review, grant);
  const summary = await run.start();
  const left = env.fake.myMessages(env.channels.ada);
  assert.deepEqual(left.map((message) => message.pinned || message.type === 3).sort(), [true, true]);
  assert.equal(summary.tasks[0].skipped, 1, 'the call message is skipped');
  assert.equal(summary.tasks[0].kept, 1, 'the pinned message is kept');
});

test('a run without skip-pinned deletes pinned messages too', async () => {
  const env = setup();
  const { review, grant } = prepare(env, [item(env, 'ada')], { scope: { skipPinned: false } });
  await controller(env, review, grant).run.start();
  assert.ok(env.fake.myMessages(env.channels.ada).every((message) => message.type === 3));
});

test('only-links scope deletes my links and nothing else', async () => {
  const env = setup();
  const mineBefore = env.fake.myMessages(env.channels.ada).length;
  const { review, grant } = prepare(env, [item(env, 'ada')], { scope: { kinds: { links: true } } });
  const summary = await controller(env, review, grant).run.start();
  assert.equal(summary.totals.deleted, 1);
  assert.equal(env.fake.myMessages(env.channels.ada).length, mineBefore - 1);
  assert.ok(env.fake.myMessages(env.channels.ada).every((message) => !/https?:/.test(message.content)));
});

test('keep my last N keeps exactly the newest N', async () => {
  const env = setup();
  const mine = env.fake.myMessages(env.channels.ben);
  const newest = mine.slice(-3).map((message) => message.id);
  const { review, grant } = prepare(env, [item(env, 'ben')], { scope: { range: { mode: 'keep-last', keepLast: 3 } } });
  await controller(env, review, grant).run.start();
  assert.deepEqual(env.fake.myMessages(env.channels.ben).map((message) => message.id), newest);
});

test('older than N days keeps recent messages', async () => {
  const env = setup();
  const limit = env.clock.now() - 50 * 86_400_000;
  const olderBefore = env.fake.myMessages(env.channels.ivy).filter((message) => Date.parse(message.timestamp) < limit).length;
  assert.ok(olderBefore > 0);
  const { review, grant } = prepare(env, [item(env, 'ivy')], { scope: { range: { mode: 'older-than', olderThanDays: 50 } } });
  await controller(env, review, grant).run.start();
  const left = env.fake.myMessages(env.channels.ivy);
  assert.ok(left.length > 0, 'recent messages stay');
  assert.ok(left.every((message) => Date.parse(message.timestamp) >= limit), 'nothing older than the limit is left');
});

test('after-actions run only after a verified wipe: block then close', async () => {
  const env = setup();
  const { review, grant } = prepare(env, [item(env, 'ben', { after: 'block-close' })]);
  const summary = await controller(env, review, grant).run.start();
  assert.equal(summary.tasks[0].afterStatus, 'done');
  assert.deepEqual(summary.tasks[0].afterDone, ['block', 'close']);
  assert.equal(env.fake.state.relationships.get(env.ids.ben).type, 2);
  assert.equal(env.fake.state.channels.get(env.channels.ben).open, false);
});

test('a partial wipe holds the after-action unless the user allowed it', async () => {
  const env = setup();
  env.fake.knobs.notIndexed.set(env.channels.ben, 99);
  const { review, grant } = prepare(env, [item(env, 'ben', { after: 'unfriend-close' })]);
  const summary = await controller(env, review, grant).run.start();
  assert.equal(summary.tasks[0].status, 'partial');
  assert.equal(summary.tasks[0].reason, 'indexing');
  assert.equal(summary.tasks[0].afterStatus, 'held');
  assert.equal(env.fake.state.relationships.get(env.ids.ben).type, 1, 'still a friend');
  assert.equal(summary.status, 'partial');
});

test('not-indexed search waits the time Discord gives, then runs', async () => {
  const env = setup();
  env.fake.knobs.notIndexed.set(env.channels.ben, 2);
  const { review, grant } = prepare(env, [item(env, 'ben')]);
  const { run, events } = controller(env, review, grant);
  const summary = await run.start();
  assert.equal(summary.tasks[0].status, 'verified');
  assert.ok(events.some((event) => event.type === 'waiting' && event.waiting.reason === 'indexing'));
});

test('rate limits are honoured: the run slows down and still finishes', async () => {
  const env = setup({ profile: 'normal' });
  env.fake.knobs.rateLimits.write = { limit: 3, windowMs: 5000 };
  const { review, grant } = prepare(env, [item(env, 'big')]);
  const { run, events } = controller(env, review, grant);
  const summary = await run.start();
  assert.equal(summary.status, 'completed');
  assert.equal(env.fake.myMessages(env.channels.big).length, 0);
  assert.ok(env.pacer.rateLimits > 0, 'some 429s were met');
  assert.ok(env.pacer.multiplier > 1, 'the pacer slowed down');
  assert.ok(events.some((event) => event.type === 'waiting' && event.waiting.reason === 'rate-limited'));
});

test('a captcha pauses the run until the user resumes; nothing is solved', async () => {
  const env = setup();
  env.fake.knobs.captchaEveryWrites = 5;
  const { review, grant } = prepare(env, [item(env, 'ben')]);
  const { run, events } = controller(env, review, grant);
  const done = run.start();
  for (let index = 0; index < 200 && !events.some((event) => event.type === 'needs-user'); index += 1) await tick();
  const need = events.find((event) => event.type === 'needs-user');
  assert.equal(need.need, 'captcha');
  assert.equal(run.state().status, 'paused');
  env.fake.knobs.captchaEveryWrites = 0;
  env.fake.solveCaptcha();
  run.resume();
  const summary = await done;
  assert.equal(summary.status, 'completed');
  assert.equal(env.fake.myMessages(env.channels.ben).length, 0);
});

test('signing out stops the run', async () => {
  const env = setup();
  env.fake.knobs.signedOutAfter = env.fake.requestCount + 12;
  const { review, grant } = prepare(env, [item(env, 'ben'), item(env, 'ivy')]);
  const summary = await controller(env, review, grant).run.start();
  assert.equal(summary.status, 'stopped');
  assert.equal(summary.reason, 'signed-out');
  assert.ok(env.fake.myMessages(env.channels.ivy).length > 0, 'the second chat was not touched');
});

test('an account change stops the run before any change', async () => {
  const env = setup();
  const { review, grant } = prepare(env, [item(env, 'ben')]);
  const { run } = controller(env, review, grant, { verifyAccount: async () => '999999999999999999' });
  const before = env.fake.myMessages(env.channels.ben).length;
  const summary = await run.start();
  assert.equal(summary.reason, 'account-changed');
  assert.equal(env.fake.myMessages(env.channels.ben).length, before);
});

test('a run cannot start without a matching grant', () => {
  const env = setup();
  const { review } = prepare(env, [item(env, 'ben')]);
  assert.throws(() => createRunController({
    client: env.client, pacer: env.pacer, review, grant: { reviewId: 'other', accountId: env.fake.me.id }, verifyAccount: async () => env.fake.me.id,
  }), /grant-required/);
  assert.throws(() => createRunController({
    client: env.readClient, pacer: env.pacer, review,
    grant: authorizeRun(review, { typed: review.confirmation.phrase, accountId: env.fake.me.id, now: env.clock.now() }),
    verifyAccount: async () => env.fake.me.id,
  }), /write-client-required/);
});

test('thorough mode finds messages search missed', async () => {
  const env = setup();
  const missed = env.fake.myMessages(env.channels.ben).slice(0, 3).map((message) => message.id);
  for (const id of missed) env.fake.knobs.searchMisses.add(id);
  const quick = prepare(env, [item(env, 'ben')]);
  await controller(env, quick.review, quick.grant).run.start();
  assert.deepEqual(env.fake.myMessages(env.channels.ben).map((message) => message.id), missed);
  const thorough = prepare(env, [item(env, 'ben')], { scope: { thorough: true } });
  await controller(env, thorough.review, thorough.grant).run.start();
  assert.equal(env.fake.myMessages(env.channels.ben).length, 0);
});

test('my reactions on their messages are removed and counted apart', async () => {
  const env = setup();
  const { review, grant } = prepare(env, [item(env, 'ada')], { scope: { reactions: true } });
  const summary = await controller(env, review, grant).run.start();
  // 👍 plus the custom emoji as a normal and as a burst (super) reaction.
  assert.equal(summary.tasks[0].reactions, 3);
  const theirs = env.fake.theirMessages(env.channels.ada).find((message) => message.reactions.length);
  assert.ok(theirs.reactions.every((reaction) => !reaction.me && !reaction.me_burst));
});

test('stale search results never count twice', async () => {
  const env = setup();
  env.fake.knobs.staleSearches = 2;
  const expected = env.fake.myMessages(env.channels.ben).length;
  const { review, grant } = prepare(env, [item(env, 'ben')]);
  const summary = await controller(env, review, grant).run.start();
  assert.equal(summary.tasks[0].deleted, expected);
  assert.equal(summary.tasks[0].status, 'verified');
});

test('a group can be left silently after the wipe', async () => {
  const env = setup();
  const { review, grant } = prepare(env, [item(env, 'group', { after: 'leave-silent' })]);
  const summary = await controller(env, review, grant).run.start();
  const group = env.fake.state.channels.get(env.channels.group);
  assert.equal(group.left, true);
  assert.equal(group.leftSilently, true);
  assert.equal(summary.tasks[0].afterStatus, 'done');
});

test('extras clear my note and the friend nickname', async () => {
  const env = setup();
  const { review, grant } = prepare(env, [
    item(env, 'ada', { extras: { clearNote: true } }),
    item(env, 'ben', { extras: { clearNickname: true } }),
  ]);
  await controller(env, review, grant).run.start();
  assert.equal(env.fake.state.notes.has(env.ids.ada), false);
  assert.equal(env.fake.state.relationships.get(env.ids.ben).nickname, null);
});

test('a closed DM is wiped without being reopened', async () => {
  const env = setup();
  const { review, grant } = prepare(env, [item(env, 'cleo')]);
  await controller(env, review, grant).run.start();
  assert.equal(env.fake.myMessages(env.channels.cleo).length, 0);
  assert.equal(env.fake.state.channels.get(env.channels.cleo).open, false);
});

test('stop ends the run and skip moves to the next chat', async () => {
  const env = setup();
  const { review, grant } = prepare(env, [item(env, 'big'), item(env, 'ivy'), item(env, 'ben')]);
  const { run, events } = controller(env, review, grant);
  const done = run.start();
  for (let index = 0; index < 500 && !events.some((event) => event.type === 'progress'); index += 1) await tick();
  run.skipCurrent();
  for (let index = 0; index < 500 && run.state().currentIndex < 1; index += 1) await tick();
  run.stop();
  const summary = await done;
  assert.equal(summary.status, 'stopped');
  assert.equal(summary.reason, 'user-stop');
  assert.equal(summary.tasks[0].status, 'skipped');
  assert.ok(env.fake.myMessages(env.channels.big).length > 0);
  assert.ok(env.fake.myMessages(env.channels.ben).length > 0, 'the third chat was never reached');
});

test('pause holds the run and resume finishes it', async () => {
  const env = setup();
  const { review, grant } = prepare(env, [item(env, 'ben')]);
  const { run, events } = controller(env, review, grant);
  const done = run.start();
  for (let index = 0; index < 300 && !events.some((event) => event.type === 'progress'); index += 1) await tick();
  assert.equal(run.pause(), true);
  const requests = env.fake.requestCount;
  for (let index = 0; index < 50; index += 1) await tick();
  assert.ok(env.fake.requestCount - requests <= 1, 'at most the in-flight request completes');
  run.resume();
  const summary = await done;
  assert.equal(summary.status, 'completed');
});

test('checkpoints are saved, and a restored run comes back paused without permission', async () => {
  const env = setup();
  const storage = memoryStorage();
  const checkpoints = createCheckpointStore({ storage, now: env.clock.now });
  const { review, grant } = prepare(env, [item(env, 'big'), item(env, 'ben')]);
  const { run, events } = controller(env, review, grant, { checkpoints });
  const done = run.start();
  for (let index = 0; index < 2000 && events.filter((event) => event.type === 'progress').length < 25; index += 1) await tick();
  const saved = storage.value;
  assert.ok(saved.jobs.length === 1);
  assert.equal(saved.jobs[0].status, 'running');
  assert.doesNotMatch(JSON.stringify(saved), new RegExp(env.fake.token));
  assert.doesNotMatch(JSON.stringify(saved), /see you soon|sounds good|haha/);
  const restored = await checkpoints.loadInterrupted(env.fake.me.id);
  assert.equal(restored.status, 'paused');
  assert.equal(restored.reason, 'review-required-after-restart');
  assert.equal('grant' in restored, false);
  run.stop();
  await done;
});

test('a big chat of thousands of messages completes', async () => {
  const env = setup({ bigMessages: 3000, profile: 'normal' });
  const before = env.fake.myMessages(env.channels.big).length;
  assert.ok(before > 1500);
  const { review, grant } = prepare(env, [item(env, 'big')]);
  const summary = await controller(env, review, grant).run.start();
  assert.equal(summary.tasks[0].deleted, before);
  assert.equal(env.fake.myMessages(env.channels.big).length, 0);
});
