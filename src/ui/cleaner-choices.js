// The DM Cleaner's everyday choices: which chats to show, how much of your
// side goes, and what happens to each chat afterwards. Pure, so they can be
// tested without a browser.

import { resolveAfterAction } from '../engine/review.js';

export const SHOW = Object.freeze([
  { id: 'all', label: 'All', statuses: [] },
  { id: 'friends', label: 'Friends', statuses: ['friend'] },
  { id: 'not-friends', label: 'Not friends', statuses: ['none', 'blocked', 'deleted', 'incoming', 'outgoing'] },
  { id: 'groups', label: 'Groups', statuses: ['group'] },
]);

const sameSet = (a, b) => a.length === b.length && a.every((value) => b.includes(value));

// The chip that matches the filter's statuses, or null for a custom mix.
export function showFor(statuses = []) {
  return SHOW.find((entry) => sameSet(entry.statuses, statuses))?.id ?? null;
}

export function showCount(entry, conversations) {
  if (!entry.statuses.length) return conversations.length;
  return conversations.filter((conversation) => entry.statuses.includes(conversation.status)).length;
}

export const DELETE_CHOICES = Object.freeze([
  { id: 'all', label: 'All my messages', range: { mode: 'all' } },
  { id: 'older-30', label: 'Older than 30 days', range: { mode: 'older-than', olderThanDays: 30 } },
  { id: 'older-365', label: 'Older than a year', range: { mode: 'older-than', olderThanDays: 365 } },
  { id: 'keep-50', label: 'All but my newest 50', range: { mode: 'keep-last', keepLast: 50 } },
]);

// Which everyday choice the scope matches; anything else is 'custom', set on
// the options page.
export function deleteChoice(scope) {
  if (scope.deleteMessages === false) return 'custom';
  if (Object.values(scope.kinds ?? {}).some(Boolean)) return 'custom';
  const range = scope.range ?? { mode: 'all' };
  const match = DELETE_CHOICES.find((choice) => choice.range.mode === range.mode
    && (choice.range.olderThanDays === undefined || choice.range.olderThanDays === range.olderThanDays)
    && (choice.range.keepLast === undefined || choice.range.keepLast === range.keepLast));
  return match?.id ?? 'custom';
}

export const THEN_CHOICES = Object.freeze([
  { id: 'keep', label: 'Nothing else' },
  { id: 'close', label: 'Close the chat' },
  { id: 'unfriend-close', label: 'Unfriend, then close' },
  { id: 'block-close', label: 'Block, then close' },
  { id: 'ignore-close', label: 'Ignore, then close' },
  { id: 'mute', label: 'Mute the chat' },
  { id: 'leave-silent', label: 'Close, and leave groups quietly' },
]);

const DONE = Object.freeze({
  keep: 'stay as they are',
  close: 'closed',
  'unfriend-close': 'unfriended and closed',
  'block-close': 'blocked and closed',
  'ignore-close': 'ignored and closed',
  mute: 'muted',
  leave: 'left',
  'leave-silent': 'left quietly',
});

// One plain line on what happens to the picked chats afterwards, per kind,
// e.g. "2 chats blocked and closed, 1 group left".
export function afterSummary(conversations, after) {
  const groups = new Map();
  for (const conversation of conversations) {
    const wanted = after.overrides?.[conversation.id] ?? after.default;
    const action = resolveAfterAction({ kind: conversation.kind, status: conversation.status, after: wanted }, after.default);
    const key = `${conversation.kind === 'group' ? 'group' : 'chat'}|${action}`;
    groups.set(key, (groups.get(key) ?? 0) + 1);
  }
  const parts = [];
  for (const [key, count] of groups) {
    const [kind, action] = key.split('|');
    const noun = kind === 'group' ? (count === 1 ? 'group' : 'groups') : (count === 1 ? 'chat' : 'chats');
    const verb = action === 'keep' ? (count === 1 ? 'stays as it is' : DONE.keep) : DONE[action] ?? action;
    parts.push(`${count} ${noun} ${verb}`);
  }
  return parts.join(', ');
}
