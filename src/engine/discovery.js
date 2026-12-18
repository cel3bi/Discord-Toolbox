// Finds conversations and counts the user's own messages in them. Every
// request here is a read: nothing is reopened, acked or changed.

import { indexRelationships, mergeConversation, normalizeChannel } from './conversations.js';
import { paced } from './requests.js';
import { compareSnowflakes, isSnowflake, snowflakeTime } from './snowflake.js';

const PEOPLE_TYPES = new Set([1, 2, 3, 4]);

export function createDiscovery({ client, pacer, meId, onUpdate = () => {}, onWait } = {}) {
  if (!isSnowflake(meId)) throw new TypeError('Discovery needs the signed-in account ID.');
  const conversations = new Map();
  let relationships = new Map();
  const progress = {
    open: 'idle', friends: 'idle', scan: 'idle', counting: 'idle',
    friendsDone: 0, friendsTotal: 0, scanPages: 0, scanTotal: null, counted: 0, countTotal: 0,
  };

  const emit = (reason) => onUpdate({ reason, progress: { ...progress } });
  const call = (kind, fn, signal) => paced(pacer, kind, fn, { signal, onWait });

  function add(conversation) {
    if (!conversation) return null;
    const merged = mergeConversation(conversations.get(conversation.id), conversation);
    conversations.set(conversation.id, merged);
    return merged;
  }

  function list() {
    return [...conversations.values()].sort((a, b) => (b.lastActivityAt ?? 0) - (a.lastActivityAt ?? 0));
  }

  function failure(stage, outcome) {
    const error = new Error(`${stage}-${outcome.kind}`);
    error.outcome = outcome.kind;
    return error;
  }

  async function loadOpen({ signal } = {}) {
    progress.open = 'running';
    emit('open');
    const rel = await call('read', () => client.relationships(), signal);
    if (rel.kind !== 'ok') throw failure('relationships', rel);
    relationships = indexRelationships(rel.data);
    const channels = await call('read', () => client.privateChannels(), signal);
    if (channels.kind !== 'ok') throw failure('channels', channels);
    for (const raw of Array.isArray(channels.data) ? channels.data : []) {
      add(normalizeChannel(raw, { relationships, open: true, source: 'open', meId }));
    }
    progress.open = 'done';
    emit('open');
    return list();
  }

  // Friends, blocked people and requests whose DM is closed. People already
  // checked are skipped, so a search cut short by a dry run or a run picks up
  // where it stopped instead of starting over.
  const checkedPeople = new Set();
  async function findClosedWithPeople({ signal } = {}) {
    const openWith = new Set([...conversations.values()].filter((c) => c.kind === 'dm' && !checkedPeople.has(c.userId)).map((c) => c.userId));
    const people = [...relationships.values()].filter((r) => PEOPLE_TYPES.has(r.type) && !openWith.has(r.id));
    progress.friends = 'running';
    progress.friendsTotal = people.length;
    progress.friendsDone = people.filter((person) => checkedPeople.has(person.id)).length;
    emit('friends');
    for (const person of people) {
      if (checkedPeople.has(person.id)) continue;
      const result = await call('read', () => client.dmChannelFor(person.id), signal);
      if (result.kind === 'signed-out' || result.kind === 'captcha' || result.kind === 'verification') {
        progress.friends = 'stopped';
        emit('friends');
        throw failure('friends', result);
      }
      checkedPeople.add(person.id);
      progress.friendsDone += 1;
      if (result.kind === 'ok' && result.data?.last_message_id) {
        add(normalizeChannel(result.data, { relationships, open: false, source: 'friends', meId }));
      }
      emit('friends');
    }
    progress.friends = 'done';
    emit('friends');
    return list();
  }

  // Every chat the user wrote in, open or closed, from the DM-wide search.
  async function scanAllMyChats({ signal, maxPages = Infinity } = {}) {
    progress.scan = 'running';
    progress.scanPages = 0;
    emit('scan');
    let cursor = null;
    let found = 0;
    for (;;) {
      if (progress.scanPages >= maxPages) break;
      const page = await call('search', () => client.searchAllDms({ authorId: meId, cursor }), signal);
      if (page.kind !== 'ok') {
        progress.scan = 'stopped';
        emit('scan');
        throw failure('scan', page);
      }
      progress.scanPages += 1;
      progress.scanTotal = page.total;
      for (const raw of page.channels) {
        if (conversations.has(raw.id)) continue;
        const conversation = normalizeChannel(raw, { relationships, open: false, source: 'search', meId });
        if (conversation) {
          add(conversation);
          found += 1;
        }
      }
      emit('scan');
      if (!page.cursor || page.messages.length === 0) break;
      cursor = page.cursor;
    }
    progress.scan = 'done';
    emit('scan');
    return { found, pages: progress.scanPages, total: progress.scanTotal };
  }

  // Channels from the data package index. Details are read during counting.
  function addFromPackage(entries) {
    let added = 0;
    for (const entry of entries) {
      if (!isSnowflake(entry.channelId) || conversations.has(entry.channelId)) continue;
      conversations.set(entry.channelId, {
        id: entry.channelId,
        kind: entry.kind,
        open: false,
        sources: ['package'],
        name: entry.name || 'Unknown chat',
        userId: entry.kind === 'dm' ? (entry.recipientIds.find((value) => value !== meId) ?? null) : null,
        recipients: [],
        ownerId: null,
        status: entry.kind === 'group' ? 'group' : 'none',
        ignored: false,
        friendNickname: null,
        lastMessageId: null,
        lastActivityAt: null,
        needsDetails: true,
        counts: { state: 'pending', mine: null, firstMineAt: null, lastMineAt: null, theirs: null },
      });
      added += 1;
    }
    emit('package');
    return added;
  }

  async function refreshDetails(conversation, signal) {
    const result = await call('read', () => client.channel(conversation.id), signal);
    if (result.kind !== 'ok') return result;
    const fresh = normalizeChannel(result.data, { relationships, open: conversation.open, source: conversation.sources[0], meId });
    if (fresh) {
      conversations.set(conversation.id, { ...fresh, sources: conversation.sources, counts: conversation.counts });
    }
    return result;
  }

  function setCounts(id, counts) {
    const current = conversations.get(id);
    if (!current) return;
    conversations.set(id, { ...current, counts: { ...current.counts, ...counts } });
  }

  const timeOf = (message) => Date.parse(message?.timestamp ?? '') || snowflakeTime(message?.id);

  // Two searches: newest first gives the total and the last date; oldest
  // first gives the first date.
  async function count(id, { signal } = {}) {
    let conversation = conversations.get(id);
    if (!conversation) return null;
    setCounts(id, { state: 'counting' });
    emit('count');
    if (conversation.needsDetails) {
      const details = await refreshDetails(conversation, signal);
      if (details.kind !== 'ok') {
        setCounts(id, { state: details.kind === 'forbidden' || details.kind === 'unknown-channel' ? 'no-access' : 'failed' });
        emit('count');
        return conversations.get(id);
      }
      conversation = conversations.get(id);
    }
    const newest = await call('search', () => client.searchChannel(id, { authorId: meId }), signal);
    if (newest.kind !== 'ok') {
      const state = newest.kind === 'indexing' ? 'indexing'
        : newest.kind === 'forbidden' || newest.kind === 'unknown-channel' ? 'no-access' : 'failed';
      setCounts(id, { state });
      emit('count');
      if (['signed-out', 'captcha', 'verification'].includes(newest.kind)) throw failure('count', newest);
      return conversations.get(id);
    }
    const total = newest.total ?? newest.messages.length;
    const lastMineAt = newest.messages.length ? timeOf(newest.messages[0]) : null;
    let firstMineAt = lastMineAt;
    if (total > 1) {
      const oldest = await call('search', () => client.searchChannel(id, { authorId: meId, sortOrder: 'asc' }), signal);
      if (oldest.kind === 'ok' && oldest.messages.length) firstMineAt = timeOf(oldest.messages[0]);
    }
    setCounts(id, { state: 'counted', mine: total, firstMineAt, lastMineAt });
    emit('count');
    return conversations.get(id);
  }

  // "Only I talked": count the other person's messages (DMs only).
  async function countTheirs(id, { signal } = {}) {
    const conversation = conversations.get(id);
    if (!conversation || conversation.kind !== 'dm' || !conversation.userId) return null;
    const result = await call('search', () => client.searchChannel(id, { authorId: conversation.userId }), signal);
    if (result.kind === 'ok') setCounts(id, { theirs: result.total ?? result.messages.length });
    emit('count');
    return conversations.get(id);
  }

  async function countAll(ids, { signal, theirs = false } = {}) {
    // A count cut short (state 'counting') is picked up again too.
    const queue = ids ?? list().filter((c) => ['pending', 'indexing', 'counting'].includes(c.counts.state)).map((c) => c.id);
    progress.counting = 'running';
    progress.countTotal = queue.length;
    progress.counted = 0;
    emit('count');
    for (const id of queue) {
      await count(id, { signal });
      if (theirs) await countTheirs(id, { signal });
      progress.counted += 1;
      emit('count');
    }
    progress.counting = 'done';
    emit('count');
  }

  return Object.freeze({
    loadOpen,
    findClosedWithPeople,
    scanAllMyChats,
    addFromPackage,
    count,
    countTheirs,
    countAll,
    list,
    get: (id) => conversations.get(id) ?? null,
    relationships: () => relationships,
    progress: () => ({ ...progress }),
    newestFirst: (a, b) => compareSnowflakes(b.lastMessageId ?? '0', a.lastMessageId ?? '0'),
  });
}
