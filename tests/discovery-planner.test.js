import test from 'node:test';
import assert from 'node:assert/strict';
import { createDiscovery } from '../src/engine/discovery.js';
import { normalizeScope } from '../src/engine/filters.js';
import { estimateRunMs, planConversation } from '../src/engine/planner.js';
import { setup } from './helpers/harness.js';

const writesIn = (fake) => fake.log.filter((entry) => entry.method !== 'GET'
  && entry.path !== '/users/@me/messages/search/tabs');

test('finding conversations changes nothing: no reopen, no ack, no write', async () => {
  const env = setup();
  const discovery = createDiscovery({ client: env.readClient, pacer: env.pacer, meId: env.fake.me.id });
  const open = await discovery.loadOpen();
  const openIdsBefore = [...env.fake.state.channels.values()].filter((channel) => channel.open).map((channel) => channel.id).sort();
  assert.ok(open.every((conversation) => conversation.open));
  await discovery.findClosedWithPeople();
  await discovery.scanAllMyChats();
  await discovery.countAll(undefined, { theirs: true });
  const openIdsAfter = [...env.fake.state.channels.values()].filter((channel) => channel.open).map((channel) => channel.id).sort();
  assert.deepEqual(openIdsAfter, openIdsBefore);
  assert.deepEqual(writesIn(env.fake), []);
  assert.equal(env.fake.state.acked.length, 0);
});

test('closed DMs come from friends and from the DM-wide search', async () => {
  const env = setup();
  const discovery = createDiscovery({ client: env.readClient, pacer: env.pacer, meId: env.fake.me.id });
  await discovery.loadOpen();
  assert.equal(discovery.get(env.channels.cleo), null);
  await discovery.findClosedWithPeople();
  const cleo = discovery.get(env.channels.cleo);
  assert.equal(cleo.open, false);
  assert.deepEqual(cleo.sources, ['friends']);
  assert.equal(discovery.get(env.channels.gus), null, 'not a friend: only the search finds it');
  const scan = await discovery.scanAllMyChats();
  assert.ok(scan.found >= 1);
  assert.deepEqual(discovery.get(env.channels.gus).sources, ['search']);
  assert.equal(discovery.get(env.channels.gus).status, 'none');
});

test('a closed-chat search cut short picks up where it stopped', async () => {
  const env = setup();
  const fresh = createDiscovery({ client: env.readClient, pacer: env.pacer, meId: env.fake.me.id });
  await fresh.loadOpen();
  await fresh.findClosedWithPeople();
  const total = fresh.progress().friendsTotal;
  assert.ok(total >= 2, 'the fixture needs at least two people without an open DM');

  const calls = [];
  let controller = new AbortController();
  let stopAt = 2;
  const client = {
    ...env.readClient,
    dmChannelFor: (userId) => {
      calls.push(userId);
      if (calls.length === stopAt) controller.abort();
      return env.readClient.dmChannelFor(userId);
    },
  };
  const discovery = createDiscovery({ client, pacer: env.pacer, meId: env.fake.me.id });
  await discovery.loadOpen();
  await assert.rejects(discovery.findClosedWithPeople({ signal: controller.signal }), { name: 'AbortedError' });
  const first = calls[0];
  calls.length = 0;
  stopAt = Infinity;
  controller = new AbortController();
  await discovery.findClosedWithPeople({ signal: controller.signal });
  assert.ok(!calls.includes(first), 'the person checked before the stop is not asked again');
  const progress = discovery.progress();
  assert.equal(progress.friendsTotal, total, 'the total stays the same');
  assert.equal(progress.friendsDone, total);
  assert.equal(progress.friends, 'done');
  assert.deepEqual(discovery.list().map((c) => c.id).sort(), fresh.list().map((c) => c.id).sort());
});

test('rows show status, my count and my first and last dates', async () => {
  const env = setup();
  const discovery = createDiscovery({ client: env.readClient, pacer: env.pacer, meId: env.fake.me.id });
  await discovery.loadOpen();
  await discovery.countAll(undefined, { theirs: true });
  const ben = discovery.get(env.channels.ben);
  const mine = env.fake.myMessages(env.channels.ben);
  assert.equal(ben.status, 'friend');
  assert.equal(ben.counts.state, 'counted');
  assert.equal(ben.counts.mine, mine.length);
  assert.equal(ben.counts.lastMineAt, Date.parse(mine.at(-1).timestamp));
  assert.equal(ben.counts.firstMineAt, Date.parse(mine[0].timestamp));
  assert.equal(discovery.get(env.channels.fay).status, 'blocked');
  assert.equal(discovery.get(env.channels.gone).status, 'deleted');
  assert.equal(discovery.get(env.channels.group).kind, 'group');
  assert.equal(discovery.get(env.channels.noReply).counts.theirs, 0, 'only I talked');
});

test('an unindexed chat is marked for counting later', async () => {
  const env = setup();
  env.fake.knobs.notIndexed.set(env.channels.ben, 99);
  const discovery = createDiscovery({ client: env.readClient, pacer: env.pacer, meId: env.fake.me.id });
  await discovery.loadOpen();
  await discovery.count(env.channels.ben);
  assert.equal(discovery.get(env.channels.ben).counts.state, 'indexing');
});

test('package channels are read for details while counting', async () => {
  const env = setup();
  const discovery = createDiscovery({ client: env.readClient, pacer: env.pacer, meId: env.fake.me.id });
  await discovery.loadOpen();
  discovery.addFromPackage([{ channelId: env.channels.gus, kind: 'dm', recipientIds: [env.fake.me.id, env.ids.gus], name: 'gus' }]);
  await discovery.count(env.channels.gus);
  const gus = discovery.get(env.channels.gus);
  assert.equal(gus.name, 'Gus');
  assert.equal(gus.counts.mine, env.fake.myMessages(env.channels.gus).length);
});

test('the dry run matches what a run would delete', async () => {
  const env = setup();
  const conversation = { id: env.channels.ada };
  const all = await planConversation({ client: env.readClient, pacer: env.pacer, meId: env.fake.me.id, conversation, scope: normalizeScope({}) });
  const mine = env.fake.myMessages(env.channels.ada);
  assert.equal(all.messages, mine.length - 1, 'the pinned one is kept');
  assert.equal(all.exact, true);
  const links = await planConversation({ client: env.readClient, pacer: env.pacer, meId: env.fake.me.id, conversation, scope: normalizeScope({ kinds: { links: true } }) });
  assert.equal(links.messages, 1);
  const keep = await planConversation({ client: env.readClient, pacer: env.pacer, meId: env.fake.me.id, conversation: { id: env.channels.ben }, scope: normalizeScope({ range: { mode: 'keep-last', keepLast: 5 } }) });
  assert.equal(keep.messages, env.fake.myMessages(env.channels.ben).length - 5);
  const reactions = await planConversation({ client: env.readClient, pacer: env.pacer, meId: env.fake.me.id, conversation, scope: normalizeScope({ reactions: true }) });
  assert.equal(reactions.reactions, 3);
  assert.deepEqual(writesIn(env.fake), []);
});

test('the time estimate grows with the work', () => {
  const env = setup();
  const small = estimateRunMs(env.pacer, [{ expected: { messages: 10 }, after: 'keep' }], normalizeScope({}));
  const big = estimateRunMs(env.pacer, [{ expected: { messages: 1000 }, after: 'block-close' }], normalizeScope({}));
  assert.ok(big > small * 50);
});
