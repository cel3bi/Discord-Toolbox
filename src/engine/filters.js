// Conversation filters (which chats show) and message scope (what goes).

import { snowflakeFromTime, snowflakeTime } from './snowflake.js';

const DAY = 86_400_000;
const MONTH = 30 * DAY;

export const STATUS_FILTERS = Object.freeze(['friend', 'none', 'blocked', 'group', 'deleted', 'incoming', 'outgoing']);

// filter: { statuses?: string[], quietMonths?: number, minMine?: number, maxMine?: number,
//           nameContains?: string, onlyITalked?: boolean }
export function matchesConversationFilter(conversation, filter = {}, now = Date.now()) {
  if (!conversation) return false;
  const statuses = Array.isArray(filter.statuses) ? filter.statuses.filter(Boolean) : [];
  if (statuses.length && !statuses.includes(conversation.status)) return false;
  if (Number(filter.quietMonths) > 0) {
    const last = conversation.lastActivityAt;
    if (last !== null && last !== undefined && now - last < Number(filter.quietMonths) * MONTH) return false;
  }
  const mine = conversation.counts?.mine;
  if (Number.isFinite(filter.minMine) && filter.minMine > 0) {
    if (!Number.isInteger(mine) || mine < filter.minMine) return false;
  }
  if (Number.isFinite(filter.maxMine) && filter.maxMine >= 0) {
    if (!Number.isInteger(mine) || mine > filter.maxMine) return false;
  }
  const needle = String(filter.nameContains ?? '').trim().toLowerCase();
  if (needle) {
    const haystack = [conversation.name, ...conversation.recipients.flatMap((user) => [user.username, user.globalName])]
      .filter(Boolean).join(' ').toLowerCase();
    if (!haystack.includes(needle)) return false;
  }
  if (filter.onlyITalked) {
    if (conversation.kind !== 'dm') return false;
    if (conversation.counts?.theirs !== 0) return false;
  }
  return true;
}

// ---------------------------------------------------------------------------
// Message scope

export const RANGE_MODES = Object.freeze(['all', 'before', 'after', 'between', 'keep-last', 'older-than']);
export const KIND_KEYS = Object.freeze(['text', 'regex', 'attachments', 'images', 'files', 'links', 'voice']);

export const DEFAULT_SCOPE = Object.freeze({
  range: Object.freeze({ mode: 'all' }),
  kinds: Object.freeze({}),
  skipPinned: true,
  reactions: false,
  unpin: false,
  backup: false,
  thorough: false,
});

const IMAGE_TYPES = /^(image)\//i;
const IMAGE_NAMES = /\.(png|jpe?g|gif|webp|bmp|avif|heic)$/i;
const LINK = /\bhttps?:\/\/\S+/i;
const VOICE_FLAG = 1 << 13;

export function normalizeScope(scope = {}) {
  const range = { mode: RANGE_MODES.includes(scope.range?.mode) ? scope.range.mode : 'all' };
  if (range.mode === 'before' || range.mode === 'between') range.before = finiteTime(scope.range.before, 'before');
  if (range.mode === 'after' || range.mode === 'between') range.after = finiteTime(scope.range.after, 'after');
  if (range.mode === 'between' && range.after >= range.before) throw new RangeError('The start date must be before the end date.');
  if (range.mode === 'keep-last') range.keepLast = positiveInteger(scope.range.keepLast, 'keep last');
  if (range.mode === 'older-than') range.olderThanDays = positiveInteger(scope.range.olderThanDays, 'older than');
  const kinds = {};
  for (const key of KIND_KEYS) {
    const value = scope.kinds?.[key];
    if (key === 'text' || key === 'regex') {
      const text = String(value ?? '').trim();
      if (text) kinds[key] = text.slice(0, 500);
    } else if (value === true) kinds[key] = true;
  }
  if (kinds.regex) compileRegex(kinds.regex);
  const deleteMessages = scope.deleteMessages !== false;
  if (!deleteMessages && scope.reactions !== true && scope.unpin !== true) {
    throw new RangeError('Choose something to remove: your messages, your reactions or pins.');
  }
  return Object.freeze({
    deleteMessages,
    range: Object.freeze(range),
    kinds: Object.freeze(kinds),
    skipPinned: scope.skipPinned !== false,
    reactions: scope.reactions === true,
    unpin: scope.unpin === true,
    backup: scope.backup === true,
    thorough: scope.thorough === true,
  });
}

function finiteTime(value, label) {
  const time = typeof value === 'string' ? Date.parse(value) : Number(value);
  if (!Number.isFinite(time)) throw new RangeError(`Pick a valid ${label} date.`);
  return time;
}

function positiveInteger(value, label) {
  const number = Number(value);
  if (!Number.isInteger(number) || number < 1 || number > 1_000_000) throw new RangeError(`Enter a whole number for ${label}.`);
  return number;
}

export function compileRegex(source) {
  try {
    return new RegExp(source, 'i');
  } catch {
    throw new RangeError('That pattern is not a valid regular expression.');
  }
}

// Server-side bounds for search: max_id/min_id snowflakes.
export function searchBounds(scope, now = Date.now()) {
  const range = scope.range;
  const bounds = {};
  if (range.mode === 'before' || range.mode === 'between') bounds.maxId = snowflakeFromTime(range.before);
  if (range.mode === 'after' || range.mode === 'between') bounds.minId = snowflakeFromTime(range.after);
  if (range.mode === 'older-than') bounds.maxId = snowflakeFromTime(now - range.olderThanDays * DAY);
  return bounds;
}

export function hasKindFilter(scope) {
  return Object.keys(scope.kinds).length > 0;
}

export function isVoiceMessage(message) {
  return (Number(message?.flags) & VOICE_FLAG) === VOICE_FLAG;
}

function attachments(message) {
  return Array.isArray(message?.attachments) ? message.attachments : [];
}

// True when the message matches the chosen kinds (any of them). No kinds = all.
export function matchesKinds(message, scope, regex = scope.kinds.regex ? compileRegex(scope.kinds.regex) : null) {
  const kinds = scope.kinds;
  if (!hasKindFilter(scope)) return true;
  const content = String(message?.content ?? '');
  const files = attachments(message);
  if (kinds.text && content.toLowerCase().includes(kinds.text.toLowerCase())) return true;
  if (regex && regex.test(content)) return true;
  if (kinds.attachments && files.length > 0) return true;
  if (kinds.images && files.some((file) => IMAGE_TYPES.test(file.content_type ?? '') || IMAGE_NAMES.test(file.filename ?? ''))) return true;
  if (kinds.files && files.some((file) => !IMAGE_TYPES.test(file.content_type ?? '') && !IMAGE_NAMES.test(file.filename ?? '') && !isVoiceMessage(message))) return true;
  if (kinds.links && LINK.test(content)) return true;
  if (kinds.voice && isVoiceMessage(message)) return true;
  return false;
}

// The date part of the scope, applied to one message (search bounds already
// do this server-side; this keeps history walks honest).
export function inDateRange(message, scope, now = Date.now()) {
  const at = Date.parse(message?.timestamp ?? '') || snowflakeTime(message?.id) || 0;
  const range = scope.range;
  if ((range.mode === 'before' || range.mode === 'between') && !(at < range.before)) return false;
  if ((range.mode === 'after' || range.mode === 'between') && !(at > range.after)) return false;
  if (range.mode === 'older-than' && !(at < now - range.olderThanDays * DAY)) return false;
  return true;
}

// One message: is it in scope, given it is the user's own?
export function messageInScope(message, scope, { regex, now = Date.now() } = {}) {
  if (scope.skipPinned && message?.pinned === true) return { inScope: false, reason: 'pinned' };
  if (!inDateRange(message, scope, now)) return { inScope: false, reason: 'out-of-range' };
  if (!matchesKinds(message, scope, regex)) return { inScope: false, reason: 'kind' };
  return { inScope: true, reason: null };
}

export function describeScope(scope) {
  if (scope.deleteMessages === false) {
    const parts = [];
    if (scope.reactions) parts.push('your reactions on their messages');
    if (scope.unpin) parts.push('every pin');
    return `Your messages stay. Removes ${parts.join(' and ')}.`;
  }
  const range = scope.range;
  const date = (ms) => new Date(ms).toISOString().slice(0, 10);
  let text;
  switch (range.mode) {
    case 'before': text = `My messages before ${date(range.before)}`; break;
    case 'after': text = `My messages after ${date(range.after)}`; break;
    case 'between': text = `My messages between ${date(range.after)} and ${date(range.before)}`; break;
    case 'keep-last': text = `All my messages except my last ${range.keepLast}`; break;
    case 'older-than': text = `My messages older than ${range.olderThanDays} days`; break;
    default: text = 'All my messages';
  }
  const kinds = [];
  if (scope.kinds.text) kinds.push(`containing “${scope.kinds.text}”`);
  if (scope.kinds.regex) kinds.push('matching a pattern');
  if (scope.kinds.attachments) kinds.push('with attachments');
  if (scope.kinds.images) kinds.push('with images');
  if (scope.kinds.files) kinds.push('with files');
  if (scope.kinds.links) kinds.push('with links');
  if (scope.kinds.voice) kinds.push('voice messages');
  if (kinds.length) text += `, only ${kinds.join(' or ')}`;
  if (scope.skipPinned) text += '. Pinned messages are kept';
  return `${text}.`;
}
