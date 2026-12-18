import test from 'node:test';
import assert from 'node:assert/strict';
import { createCheckpointStore, sanitizeJob, MAX_JOBS } from '../src/engine/checkpoint-store.js';
import { createHistoryLog, friendsToCsv, runsToCsv } from '../src/engine/history-log.js';
import { listZipEntries, parsePackageChannels, readPackageChannels } from '../src/engine/data-package.js';
import { backupFileName, collectConversation, toBackupHtml, toBackupJson } from '../src/engine/exporter.js';
import { memoryStorage, setup } from './helpers/harness.js';

const ME = '100000000000000001';
const review = (id = 'r1', accountId = ME) => ({
  version: 1, id, tool: 'dm-cleaner', accountId, accountName: 'Me', scope: { range: { mode: 'all' } },
  items: [{ channelId: '300000000000000001', userId: '200000000000000001', kind: 'dm', name: 'Ada', expected: { messages: 5 }, after: 'close', extras: {} }],
  totals: { messages: 5 }, reviewedAt: 1,
});
const job = (extra = {}) => ({
  version: 1, review: review(), status: 'running', reason: null, currentIndex: 0,
  tasks: [{ channelId: '300000000000000001', status: 'running', deleted: 2, after: { status: 'pending', done: [] } }],
  pendingWrite: { taskIndex: 0, kind: 'message' },
  ...extra,
});

test('checkpoints keep only allowlisted fields', () => {
  const clean = sanitizeJob({ ...job(), token: 'x', tasks: [{ ...job().tasks[0], content: 'secret', reason: 'some raw error text' }] });
  assert.equal('token' in clean, false);
  assert.equal('content' in clean.tasks[0], false);
  assert.equal(clean.tasks[0].reason, 'other');
  assert.throws(() => sanitizeJob({ ...job(), status: 'armed' }), /checkpoint-invalid/);
  assert.throws(() => sanitizeJob({ ...job(), tasks: [] }), /checkpoint-invalid/);
});

test('a restored checkpoint is paused, needs review, and marks a sent write uncertain', async () => {
  const storage = memoryStorage();
  const store = createCheckpointStore({ storage, now: () => 5 });
  await store.save(job());
  const restored = await store.loadInterrupted(ME);
  assert.equal(restored.status, 'paused');
  assert.equal(restored.reason, 'review-required-after-restart');
  assert.equal(restored.tasks[0].status, 'partial');
  assert.equal(restored.tasks[0].uncertain, 1);
  assert.equal(await store.loadInterrupted('100000000000000002'), null, 'other accounts see nothing');
});

test('checkpoint history replaces the same review and caps at twenty', async () => {
  const storage = memoryStorage();
  const store = createCheckpointStore({ storage, now: () => 5 });
  for (let index = 0; index < MAX_JOBS + 5; index += 1) await store.save(job({ review: review(`r${index}`) }));
  await store.save(job({ review: review('r24'), status: 'completed' }));
  assert.equal(storage.value.jobs.length, MAX_JOBS);
  assert.equal(storage.value.jobs[0].review.id, 'r24');
  assert.equal(storage.value.jobs.filter((entry) => entry.review.id === 'r24').length, 1);
});

test('a failed write fences the store', async () => {
  let fail = true;
  const store = createCheckpointStore({
    storage: { read: async () => null, write: async () => { if (fail) throw new Error('disk'); } },
  });
  await assert.rejects(store.save(job()));
  fail = false;
  await assert.rejects(store.save(job()), /storage-failed/);
});

test('history records runs without message text, and exports safe CSV', async () => {
  const storage = memoryStorage();
  const log = createHistoryLog({ storage, now: () => 10 });
  await log.record({
    id: 'run-1', accountId: ME, tool: 'dm-cleaner', startedAt: 1, reason: 'completed', scope: 'All my messages.',
    reviewed: { conversations: 1, messages: 5 }, totals: { deleted: 5 },
    results: [{ channelId: '300000000000000001', name: '=HYPERLINK("x")', status: 'verified', deleted: 5, content: 'hello there' }],
  });
  const runs = await log.runs(ME);
  assert.equal(runs.length, 1);
  assert.doesNotMatch(JSON.stringify(storage.value), /hello there/);
  const csv = runsToCsv(runs);
  assert.match(csv, /'=HYPERLINK/);
  await log.saveFriendBackup(ME, [{ id: '200000000000000001', username: 'ada_lane', globalName: 'Ada' }]);
  const [backup] = await log.friendBackups(ME);
  assert.match(friendsToCsv(backup), /200000000000000001,ada_lane,Ada/);
  await log.clear(ME);
  assert.deepEqual(await log.runs(ME), []);
});

// A minimal zip writer for the package tests (stored and deflated entries).
async function zip(files) {
  const encoder = new TextEncoder();
  const parts = [];
  const central = [];
  let offset = 0;
  const crcTable = Array.from({ length: 256 }, (_, n) => {
    let c = n;
    for (let k = 0; k < 8; k += 1) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    return c >>> 0;
  });
  const crc32 = (bytes) => {
    let c = 0xffffffff;
    for (const byte of bytes) c = crcTable[(c ^ byte) & 0xff] ^ (c >>> 8);
    return (c ^ 0xffffffff) >>> 0;
  };
  for (const [name, text, deflate] of files) {
    const raw = encoder.encode(text);
    let data = raw;
    if (deflate) data = new Uint8Array(await new Response(new Blob([raw]).stream().pipeThrough(new CompressionStream('deflate-raw'))).arrayBuffer());
    const nameBytes = encoder.encode(name);
    const local = new DataView(new ArrayBuffer(30));
    local.setUint32(0, 0x04034b50, true);
    local.setUint16(8, deflate ? 8 : 0, true);
    local.setUint32(14, crc32(raw), true);
    local.setUint32(18, data.length, true);
    local.setUint32(22, raw.length, true);
    local.setUint16(26, nameBytes.length, true);
    parts.push(new Uint8Array(local.buffer), nameBytes, data);
    const entry = new DataView(new ArrayBuffer(46));
    entry.setUint32(0, 0x02014b50, true);
    entry.setUint16(10, deflate ? 8 : 0, true);
    entry.setUint32(16, crc32(raw), true);
    entry.setUint32(20, data.length, true);
    entry.setUint32(24, raw.length, true);
    entry.setUint16(28, nameBytes.length, true);
    entry.setUint32(42, offset, true);
    central.push(new Uint8Array(entry.buffer), nameBytes);
    offset += 30 + nameBytes.length + data.length;
  }
  const centralSize = central.reduce((sum, part) => sum + part.length, 0);
  const end = new DataView(new ArrayBuffer(22));
  end.setUint32(0, 0x06054b50, true);
  end.setUint16(8, files.length, true);
  end.setUint16(10, files.length, true);
  end.setUint32(12, centralSize, true);
  end.setUint32(16, offset, true);
  return new Blob([...parts, ...central, new Uint8Array(end.buffer)]);
}

test('the data package reader reads only the index and channel files', async () => {
  const blob = await zip([
    ['package/Messages/index.json', JSON.stringify({ '300000000000000001': 'Direct Message with ada_lane#0', '300000000000000002': 'Weekend plans', '300000000000000003': 'general in Some Server' }), true],
    ['package/Messages/c300000000000000001/channel.json', JSON.stringify({ id: '300000000000000001', type: 1, recipients: [ME, '200000000000000001'] }), true],
    ['package/Messages/c300000000000000001/messages.json', '[{"Contents":"never read"}]', true],
    ['package/Messages/c300000000000000002/channel.json', JSON.stringify({ id: '300000000000000002', type: 'GROUP_DM', recipients: [ME] }), false],
    ['package/Messages/c300000000000000003/channel.json', JSON.stringify({ id: '300000000000000003', type: 0, guild: { id: '1' } }), false],
  ]);
  const entries = await listZipEntries(blob);
  assert.equal(entries.length, 5);
  const channels = await readPackageChannels(blob);
  assert.deepEqual(channels, [
    { channelId: '300000000000000001', kind: 'dm', recipientIds: [ME, '200000000000000001'], name: 'ada_lane' },
    { channelId: '300000000000000002', kind: 'group', recipientIds: [ME], name: 'Weekend plans' },
  ]);
  await assert.rejects(readPackageChannels(new Blob(['not a zip'])), /package-not-zip/);
  assert.deepEqual(parsePackageChannels(null, [{ id: 'x', type: 1 }]), []);
});

test('backups export both sides, escaped, oldest first', async () => {
  const env = setup();
  const messages = await collectConversation({ client: env.readClient, pacer: env.pacer, channelId: env.channels.ben });
  assert.equal(messages.length, env.fake.state.messages.get(env.channels.ben).length);
  assert.ok(BigInt(messages[0].id) < BigInt(messages.at(-1).id));
  const meta = { channelId: env.channels.ben, kind: 'dm', name: 'Ben <script>' };
  const json = JSON.parse(toBackupJson(meta, messages, 0));
  assert.equal(json.messageCount, messages.length);
  const html = toBackupHtml(meta, [{ ...messages[0], content: '<img src=x onerror=alert(1)>' }], 0);
  assert.doesNotMatch(html, /<img src=x/);
  assert.match(html, /&lt;img src=x/);
  assert.equal(backupFileName(meta, 'json', 0), 'discord-toolbox-backup-ben-script-1970-01-01.json');
});
