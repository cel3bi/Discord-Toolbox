// Deterministic fixture accounts for tests and the panel QA. All names are
// made up; no real account data is used anywhere.

import { createFakeDiscord } from './fake-discord.js';

const DAY = 86_400_000;
export const FIXTURE_NOW = Date.parse('2026-12-01T12:00:00Z');

function rng(seed) {
  let state = seed >>> 0;
  return () => {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 2 ** 32;
  };
}

const WORDS = ['see you soon', 'haha', 'ok', 'sounds good', 'what time?', 'on my way', 'lol same', 'did you see this',
  'brb', 'night', 'thanks!', 'call later?', 'that game was wild', 'send the notes', 'I will check', 'nice'];

export const IDS = Object.freeze({
  me: '100000000000000001',
  ada: '200000000000000001',
  ben: '200000000000000002',
  cleo: '200000000000000003',
  dev: '200000000000000004',
  eli: '200000000000000005',
  fay: '200000000000000006',
  gus: '200000000000000007',
  hal: '200000000000000008',
  ivy: '200000000000000009',
  gone: '200000000000000010',
  noReply: '200000000000000011',
  big: '200000000000000012',
  pending: '200000000000000013',
});

export function buildStandardFixture({ now = () => FIXTURE_NOW, bigMessages = 3000, seed = 7 } = {}) {
  const fake = createFakeDiscord({ me: { id: IDS.me, username: 'test_me', global_name: 'Test Me' }, now });
  const random = rng(seed);
  const people = [
    [IDS.ada, 'ada_lane', 'Ada'], [IDS.ben, 'ben_ok', 'Ben'], [IDS.cleo, 'cleo.v', 'Cleo'], [IDS.dev, 'devdev', null],
    [IDS.eli, 'eli_m', 'Eli'], [IDS.fay, 'fay_r', 'Fay'], [IDS.gus, 'gus', 'Gus'], [IDS.hal, 'hal9', 'Hal'],
    [IDS.ivy, 'ivy_k', 'Ivy'], [IDS.noReply, 'quiet_one', 'Quiet One'], [IDS.big, 'bigchat', 'Big Chat'],
    [IDS.pending, 'pending_pal', 'Pending Pal'],
  ];
  for (const [id, username, globalName] of people) fake.addUser({ id, username, global_name: globalName });
  fake.addUser({ id: IDS.gone, username: 'deleted_user_7c1a2b', global_name: null });

  for (const id of [IDS.ada, IDS.ben, IDS.cleo, IDS.dev, IDS.eli, IDS.big]) fake.setRelationship(id, 1);
  fake.setRelationship(IDS.fay, 2);
  fake.setRelationship(IDS.pending, 4);
  fake.setRelationship(IDS.hal, 3);

  const base = now();
  const chat = (userId, { open = true, count = 20, mineShare = 0.5, startDaysAgo = 400, endDaysAgo = 1, extras } = {}) => {
    const channelId = fake.addChannel({ recipientIds: [IDS.me, userId], open });
    const span = (startDaysAgo - endDaysAgo) * DAY;
    for (let index = 0; index < count; index += 1) {
      const at = base - startDaysAgo * DAY + Math.floor((span * index) / Math.max(1, count - 1));
      const mine = random() < mineShare;
      fake.addMessage(channelId, { authorId: mine ? IDS.me : userId, content: WORDS[Math.floor(random() * WORDS.length)], at });
    }
    extras?.(channelId);
    return channelId;
  };

  const channels = {};
  channels.ada = chat(IDS.ada, {
    count: 40,
    extras: (channelId) => {
      fake.addMessage(channelId, { authorId: IDS.me, content: 'pinned plan', pinned: true, at: base - 30 * DAY });
      fake.addMessage(channelId, { authorId: IDS.me, content: 'look https://example.com/page', at: base - 20 * DAY });
      fake.addMessage(channelId, {
        authorId: IDS.me, content: '', at: base - 19 * DAY,
        attachments: [{ id: '1', filename: 'photo.png', content_type: 'image/png', size: 1200, url: 'https://cdn.example/photo.png' }],
      });
      fake.addMessage(channelId, {
        authorId: IDS.me, content: '', at: base - 18 * DAY, flags: 1 << 13,
        attachments: [{ id: '2', filename: 'voice-message.ogg', content_type: 'audio/ogg', size: 900, url: 'https://cdn.example/v.ogg' }],
      });
      fake.addMessage(channelId, { authorId: IDS.me, type: 3, content: '', at: base - 17 * DAY });
      fake.addMessage(channelId, {
        authorId: IDS.ada, content: 'react to this', at: base - 16 * DAY,
        reactions: [{ emoji: { id: null, name: '👍' }, count: 2, me: true, me_burst: false },
          { emoji: { id: '300000000000000001', name: 'party' }, count: 1, me: true, me_burst: true }],
      });
    },
  });
  channels.ben = chat(IDS.ben, { count: 30 });
  channels.cleo = chat(IDS.cleo, { open: false, count: 25, startDaysAgo: 900, endDaysAgo: 500 });
  channels.dev = chat(IDS.dev, { open: false, count: 12, startDaysAgo: 700, endDaysAgo: 600 });
  channels.fay = chat(IDS.fay, { count: 10, startDaysAgo: 300, endDaysAgo: 250 });
  channels.gone = chat(IDS.gone, { count: 8, startDaysAgo: 1000, endDaysAgo: 950 });
  channels.gus = chat(IDS.gus, { open: false, count: 15, startDaysAgo: 1200, endDaysAgo: 1100 });
  channels.noReply = chat(IDS.noReply, { count: 6, mineShare: 1, startDaysAgo: 60, endDaysAgo: 40 });
  channels.big = chat(IDS.big, { count: bigMessages, mineShare: 0.55, startDaysAgo: 1500, endDaysAgo: 2 });
  channels.ivy = chat(IDS.ivy, { count: 14, startDaysAgo: 100, endDaysAgo: 5 });
  // A friend never messaged: a DM channel with no messages.
  fake.addChannel({ recipientIds: [IDS.me, IDS.eli], open: false });

  channels.group = fake.addChannel({ type: 3, recipientIds: [IDS.me, IDS.ada, IDS.ben, IDS.ivy], name: 'Weekend plans', ownerId: IDS.ada });
  for (let index = 0; index < 24; index += 1) {
    const author = [IDS.me, IDS.ada, IDS.ben, IDS.ivy][index % 4];
    fake.addMessage(channels.group, { authorId: author, content: WORDS[index % WORDS.length], at: base - (200 - index * 3) * DAY });
  }
  fake.addMessage(channels.group, { authorId: IDS.ada, type: 1, content: '', at: base - 210 * DAY });
  channels.emptyGroup = fake.addChannel({ type: 3, recipientIds: [IDS.me, IDS.ben], name: null, ownerId: IDS.me });

  // A message request from a stranger, and an old outgoing friend request.
  fake.addUser({ id: '200000000000000014', username: 'promo_bot_77', global_name: 'Free Nitro' });
  channels.request = fake.addChannel({ recipientIds: [IDS.me, '200000000000000014'], open: true, messageRequest: true });
  fake.addMessage(channels.request, { authorId: '200000000000000014', content: 'claim your gift https://example.invalid', at: base - 3 * DAY });
  fake.state.relationships.get(IDS.pending).since = new Date(base - 400 * DAY).toISOString();
  fake.state.notes.set(IDS.ada, 'met at the meetup');
  fake.state.relationships.get(IDS.ben).nickname = 'Benny';
  return { fake, channels, ids: IDS };
}
