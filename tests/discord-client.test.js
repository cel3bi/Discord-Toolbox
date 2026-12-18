import test from 'node:test';
import assert from 'node:assert/strict';
import { classifyResponse, createDiscordClient, emojiPath, ReadOnlyError } from '../src/engine/discord-client.js';
import { setup } from './helpers/harness.js';

test('classifyResponse maps Discord replies to engine outcomes', () => {
  assert.equal(classifyResponse(204, null).kind, 'ok');
  assert.deepEqual(classifyResponse(202, { code: 110000 }, { 'retry-after': '3' }).retryAfterMs, 3000);
  assert.equal(classifyResponse(202, {}, {}).retryAfterMs, 5000);
  const limited = classifyResponse(429, { retry_after: 1.25, global: true }, { 'retry-after': '1' });
  assert.equal(limited.kind, 'rate-limited');
  assert.equal(limited.retryAfterMs, 1250);
  assert.equal(limited.global, true);
  assert.equal(classifyResponse(400, { captcha_key: ['captcha-required'], captcha_sitekey: 'x' }).kind, 'captcha');
  assert.equal(classifyResponse(401, { code: 0 }).kind, 'signed-out');
  assert.equal(classifyResponse(403, { code: 40002 }).kind, 'verification');
  assert.equal(classifyResponse(404, { code: 10008 }).kind, 'unknown-message');
  assert.equal(classifyResponse(400, { code: 50021 }).kind, 'system-message');
  assert.equal(classifyResponse(403, { code: 50003 }).kind, 'forbidden');
  assert.equal(classifyResponse(404, { code: 10003 }).kind, 'unknown-channel');
  assert.equal(classifyResponse(500, null).kind, 'server');
  assert.equal(classifyResponse(418, null).kind, 'other');
});

test('requests carry only Authorization, plus Content-Type when there is a body', async () => {
  const { fake, client, channels } = setup();
  await client.me();
  await client.searchAllDms({ authorId: fake.me.id });
  await client.deleteMessage(channels.ben, fake.myMessages(channels.ben)[0].id);
  for (const entry of fake.log) {
    const allowed = entry.method === 'POST' || entry.method === 'PUT' || entry.method === 'PATCH'
      ? [['Authorization'], ['Authorization', 'Content-Type']]
      : [['Authorization']];
    assert.ok(allowed.some((names) => JSON.stringify(names) === JSON.stringify(entry.headerNames)),
      `${entry.method} ${entry.path} sent ${entry.headerNames.join(', ')}`);
  }
});

test('a read-only client refuses every write before any request', async () => {
  const { fake, readClient, channels, ids } = setup();
  const before = fake.requestCount;
  for (const call of [
    () => readClient.deleteMessage(channels.ben, fake.myMessages(channels.ben)[0].id),
    () => readClient.closeChannel(channels.ben),
    () => readClient.block(ids.ben),
    () => readClient.removeRelationship(ids.ben),
    () => readClient.ignore(ids.ben),
    () => readClient.clearNote(ids.ada),
    () => readClient.openDm(ids.cleo),
  ]) {
    await assert.rejects(call(), ReadOnlyError);
  }
  assert.equal(fake.requestCount, before);
});

test('search uses the live client query and keeps only hits', async () => {
  const { fake, client, channels } = setup();
  const result = await client.searchChannel(channels.ben, { authorId: fake.me.id });
  assert.equal(result.kind, 'ok');
  assert.equal(result.total, fake.myMessages(channels.ben).length);
  assert.ok(result.messages.every((message) => message.author.id === fake.me.id));
  const last = fake.log.at(-1);
  assert.match(last.query, /author_id=100000000000000001/);
  assert.match(last.query, /sort_by=timestamp/);
  assert.match(last.query, /sort_order=desc/);
  assert.match(last.query, /offset=0/);
});

test('a missing token reads as signed out without a request', async () => {
  const { fake } = setup();
  const client = createDiscordClient({ fetch: fake.fetch, getToken: async () => null });
  const before = fake.requestCount;
  assert.equal((await client.me()).kind, 'signed-out');
  assert.equal(fake.requestCount, before);
});

test('network errors never echo the token', async () => {
  // Built from parts so no token-shaped literal sits in the repository.
  const token = ['abcdefghijklmnopqrstuvwx', 'ABCDEF', 'abcdefghijklmnopqrstuvwxyz1234'].join('.');
  const client = createDiscordClient({
    fetch: async () => { throw new Error(`failed with ${token}`); },
    getToken: async () => token,
  });
  const result = await client.me();
  assert.equal(result.kind, 'network');
  assert.doesNotMatch(result.error, /abcdefghijklmnop/);
});

test('emoji paths encode unicode and custom emoji', () => {
  assert.equal(emojiPath({ name: '👍', id: null }), encodeURIComponent('👍'));
  assert.equal(emojiPath({ name: 'party', id: '300000000000000001' }), 'party%3A300000000000000001');
  assert.throws(() => emojiPath({}), TypeError);
});

test('IDs are validated before a request is built', async () => {
  const { client } = setup();
  assert.throws(() => client.channel('../../users/@me'), TypeError);
  assert.throws(() => client.deleteMessage('1', 'x'), TypeError);
});
