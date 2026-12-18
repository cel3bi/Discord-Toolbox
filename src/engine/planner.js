// The dry run: counts what a run would do, using reads only.

import { hasKindFilter, messageInScope, compileRegex, searchBounds } from './filters.js';
import { paced } from './requests.js';
import { compareSnowflakes, isSnowflake } from './snowflake.js';

const HARD_STOPS = new Set(['signed-out', 'captcha', 'verification']);

function stopIfNeeded(outcome) {
  if (HARD_STOPS.has(outcome.kind)) {
    const error = new Error(`dry-run-${outcome.kind}`);
    error.outcome = outcome.kind;
    throw error;
  }
}

function previousId(id) {
  const value = BigInt(id) - 1n;
  return value > 0n ? value.toString() : null;
}

// The user's pinned messages in the chat that fall inside the date scope.
export async function countMyPinned({ client, pacer, channelId, meId, scope, now, signal, onWait }) {
  let before;
  let count = 0;
  for (let page = 0; page < 20; page += 1) {
    const result = await paced(pacer, 'read', () => client.pins(channelId, { before }), { signal, onWait });
    stopIfNeeded(result);
    if (result.kind !== 'ok') return { count, exact: false };
    const items = Array.isArray(result.data?.items) ? result.data.items : [];
    for (const item of items) {
      const message = item?.message;
      if (message?.author?.id !== meId) continue;
      const pinnedScope = { ...scope, skipPinned: false };
      if (messageInScope(message, pinnedScope, { now }).inScope) count += 1;
    }
    if (!result.data?.has_more || items.length === 0) return { count, exact: true };
    before = items[items.length - 1].pinned_at;
  }
  return { count, exact: false };
}

// Walks the history and counts the user's reactions on other people's messages.
export async function countMyReactions({ client, pacer, channelId, meId, cap = 2000, signal, onWait }) {
  let before;
  let walked = 0;
  let reactions = 0;
  while (walked < cap) {
    const result = await paced(pacer, 'read', () => client.history(channelId, { before, limit: 100 }), { signal, onWait });
    stopIfNeeded(result);
    if (result.kind !== 'ok') return { reactions, exact: false };
    const messages = Array.isArray(result.data) ? result.data : [];
    if (messages.length === 0) return { reactions, exact: true };
    for (const message of messages) {
      walked += 1;
      if (message.author?.id === meId) continue;
      for (const reaction of Array.isArray(message.reactions) ? message.reactions : []) {
        if (reaction.me) reactions += 1;
        if (reaction.me_burst) reactions += 1;
      }
    }
    before = messages[messages.length - 1].id;
    if (messages.length < 100) return { reactions, exact: true };
  }
  return { reactions, exact: false };
}

// Counts the user's messages a run would delete in one chat.
export async function planConversation({
  client, pacer, meId, conversation, scope, now = Date.now(), signal, onWait, enumerateCap = 2000, reactionCap = 2000,
}) {
  if (!isSnowflake(conversation?.id)) throw new TypeError('A conversation is required.');
  const channelId = conversation.id;
  const bounds = searchBounds(scope, now);
  const search = (options) => paced(pacer, 'search', () => client.searchChannel(channelId, { authorId: meId, ...options }), { signal, onWait });
  const result = { messages: 0, exact: true, kept: 0, reactions: 0, reactionsExact: true, state: 'planned' };

  if (scope.deleteMessages === false) {
    // Messages stay; only reactions or pins are counted below.
  } else if (!hasKindFilter(scope)) {
    const rangeBounds = scope.range.mode === 'keep-last' ? {} : bounds;
    const first = await search(rangeBounds);
    stopIfNeeded(first);
    if (first.kind !== 'ok') return { ...result, exact: false, state: first.kind === 'indexing' ? 'indexing' : 'unavailable' };
    const total = first.total ?? first.messages.length;
    let pinned = 0;
    if (scope.skipPinned && total > 0) {
      const pins = await countMyPinned({ client, pacer, channelId, meId, scope, now, signal, onWait });
      pinned = pins.count;
      if (!pins.exact) result.exact = false;
    }
    if (scope.range.mode === 'keep-last') {
      result.messages = Math.max(0, total - scope.range.keepLast - pinned);
      if (pinned > 0) result.exact = false;
    } else {
      result.messages = Math.max(0, total - pinned);
    }
    result.kept = total - result.messages;
  } else {
    // Content filters: page through the user's messages and test each one.
    const regex = scope.kinds.regex ? compileRegex(scope.kinds.regex) : null;
    let maxId = bounds.maxId;
    let seen = 0;
    let matched = 0;
    let total = null;
    let recent = 0;
    for (;;) {
      const page = await search({ maxId, minId: bounds.minId });
      stopIfNeeded(page);
      if (page.kind !== 'ok') {
        result.exact = false;
        result.state = page.kind === 'indexing' ? 'indexing' : 'unavailable';
        break;
      }
      total ??= page.total;
      const hits = page.messages.filter((message) => message.author?.id === meId);
      if (hits.length === 0) break;
      for (const message of hits) {
        seen += 1;
        if (scope.range.mode === 'keep-last' && recent < scope.range.keepLast) {
          recent += 1;
          continue;
        }
        if (messageInScope(message, scope, { regex, now }).inScope) matched += 1;
      }
      const oldest = hits.reduce((low, message) => (compareSnowflakes(message.id, low) < 0 ? message.id : low), hits[0].id);
      maxId = previousId(oldest);
      if (!maxId || seen >= enumerateCap) break;
    }
    if (total !== null && seen < total && seen > 0) {
      result.messages = Math.round((matched / seen) * total);
      result.exact = false;
    } else {
      result.messages = matched;
    }
    result.kept = Math.max(0, (total ?? seen) - result.messages);
  }

  if (scope.reactions) {
    const counted = await countMyReactions({ client, pacer, channelId, meId, cap: reactionCap, signal, onWait });
    result.reactions = counted.reactions;
    result.reactionsExact = counted.exact;
  }
  return result;
}

export function estimateRunMs(pacer, items, scope) {
  let write = 0;
  let search = 0;
  let read = 0;
  let relationship = 0;
  for (const item of items) {
    const messages = Number(item.expected?.messages) || 0;
    write += messages + (Number(item.expected?.reactions) || 0);
    search += Math.ceil(messages / 25) + 2;
    if (scope?.reactions || scope?.thorough) read += Math.ceil(Math.max(messages, 100) / 100) + 1;
    if (scope?.backup) read += Math.ceil(Math.max(messages * 2, 100) / 100);
    if (item.after && item.after !== 'keep') relationship += item.after.endsWith('-close') ? 2 : 1;
    if (item.extras?.clearNote) relationship += 1;
    if (item.extras?.clearNickname) relationship += 1;
  }
  return pacer.estimateMs({ write, search, read, relationship });
}
