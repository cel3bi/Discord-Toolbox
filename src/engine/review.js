// The review freezes a run: the account, the exact conversations, the scope and
// the after-actions. A run can only start from a review the user confirmed
// once, in the panel. Nothing here is ever stored as permission.

import { isSnowflake } from './snowflake.js';

export const AFTER_ACTIONS = Object.freeze({
  keep: { label: 'Keep the DM open', kinds: ['dm', 'group'] },
  close: { label: 'Close the DM', kinds: ['dm'] },
  'unfriend-close': { label: 'Unfriend, then close', kinds: ['dm'] },
  'block-close': { label: 'Block, then close', kinds: ['dm'] },
  'ignore-close': { label: 'Ignore, then close', kinds: ['dm'] },
  mute: { label: 'Mute instead of closing', kinds: ['dm', 'group'] },
  leave: { label: 'Leave the group', kinds: ['group'] },
  'leave-silent': { label: 'Leave the group silently', kinds: ['group'] },
});

export const REVIEW_TTL_MS = 30 * 60_000;

// The after-action that applies to one conversation, after the row override.
export function resolveAfterAction(item, fallback = 'keep') {
  const wanted = item.after ?? fallback;
  const spec = AFTER_ACTIONS[wanted];
  if (spec && spec.kinds.includes(item.kind)) {
    if (wanted === 'unfriend-close' && item.status !== 'friend') return 'close';
    return wanted;
  }
  // A DM default applied to a group (or the reverse) falls back safely.
  if (item.kind === 'group') return wanted === 'close' || wanted.endsWith('-close') ? 'leave' : 'keep';
  return wanted === 'leave' || wanted === 'leave-silent' ? 'close' : 'keep';
}

export function formatCount(value) {
  return Math.max(0, Math.round(Number(value) || 0)).toLocaleString('en-US');
}

function fnv1a(text) {
  let hash = 0x811c9dc5;
  for (let index = 0; index < text.length; index += 1) {
    hash ^= text.charCodeAt(index);
    hash = Math.imul(hash, 0x01000193) >>> 0;
  }
  return hash.toString(16).padStart(8, '0');
}

function deepFreeze(value) {
  if (value && typeof value === 'object' && !Object.isFrozen(value)) {
    Object.freeze(value);
    for (const entry of Object.values(value)) deepFreeze(entry);
  }
  return value;
}

export function reviewTotals(items) {
  const totals = {
    conversations: items.length, messages: 0, reactions: 0, closes: 0, unfriends: 0,
    blocks: 0, ignores: 0, mutes: 0, leaves: 0, notes: 0, nicknames: 0, people: 0,
  };
  for (const item of items) {
    totals.messages += Math.max(0, Number(item.expected?.messages) || 0);
    totals.reactions += Math.max(0, Number(item.expected?.reactions) || 0);
    const after = item.after ?? 'keep';
    const action = item.action ?? null;
    if (action) {
      const key = {
        unfriend: 'unfriends', block: 'blocks', ignore: 'ignores', close: 'closes', leave: 'leaves', 'leave-silent': 'leaves',
        mute: 'mutes', 'clear-note': 'notes', 'clear-nickname': 'nicknames',
      }[action];
      if (key) totals[key] += 1;
      else totals.other = (totals.other ?? 0) + 1;
      totals.people += item.userId ? 1 : 0;
      continue;
    }
    if (after === 'close' || after.endsWith('-close')) totals.closes += 1;
    if (after === 'unfriend-close') totals.unfriends += 1;
    if (after === 'block-close') totals.blocks += 1;
    if (after === 'ignore-close') totals.ignores += 1;
    if (after === 'mute') totals.mutes += 1;
    if (after === 'leave' || after === 'leave-silent') totals.leaves += 1;
    if (item.extras?.clearNote) totals.notes += 1;
    if (item.extras?.clearNickname) totals.nicknames += 1;
    if (item.kind === 'dm' && (after !== 'keep' || item.extras?.clearNote || item.extras?.clearNickname)) totals.people += 1;
  }
  return totals;
}

// One confirm in the panel is the confirmation, as in Insta Toolbox: no run
// needs a typed phrase. Kept as a field so saved checkpoints still read.
export function confirmationFor() {
  return { required: false, phrase: null };
}

// plan: { accountId, accountName, tool, scope, defaultAfter, allowPartialAfter, items: [...] }
export function createReview(plan, { now = Date.now(), ttlMs = REVIEW_TTL_MS, estimateMs = 0 } = {}) {
  if (!plan || !isSnowflake(plan.accountId)) throw new Error('review-account-required');
  if (!Array.isArray(plan.items) || plan.items.length === 0) throw new Error('review-empty');
  const seen = new Set();
  const items = plan.items.map((item) => {
    if (!isSnowflake(item.channelId) && !isSnowflake(item.userId)) throw new Error('review-item-invalid');
    const key = item.channelId ?? `user:${item.userId}`;
    if (seen.has(key)) throw new Error('review-duplicate');
    seen.add(key);
    const after = resolveAfterAction(item, plan.defaultAfter);
    return {
      channelId: item.channelId ?? null,
      userId: item.userId ?? null,
      kind: item.kind,
      name: String(item.name ?? '').slice(0, 120),
      status: item.status ?? 'none',
      expected: {
        messages: Math.max(0, Number(item.expected?.messages) || 0),
        exact: item.expected?.exact !== false,
        // False when the count is not known yet (a run started without a dry
        // run, on a chat that was not counted): the run counts as it goes.
        known: item.expected?.known !== false,
        kept: Math.max(0, Number(item.expected?.kept) || 0),
        reactions: Math.max(0, Number(item.expected?.reactions) || 0),
      },
      after,
      action: typeof item.action === 'string' ? item.action : null,
      lastMessageId: typeof item.lastMessageId === 'string' ? item.lastMessageId : null,
      extras: {
        clearNote: item.extras?.clearNote === true && item.kind === 'dm',
        clearNickname: item.extras?.clearNickname === true && item.kind === 'dm',
      },
      people: item.people === true,
    };
  });
  const totals = reviewTotals(items);
  totals.known = items.every((item) => item.expected.known);
  const body = {
    tool: plan.tool ?? 'dm-cleaner',
    accountId: plan.accountId,
    accountName: String(plan.accountName ?? '').slice(0, 120),
    scope: plan.scope ?? null,
    allowPartialAfter: plan.allowPartialAfter === true,
    items,
  };
  const review = {
    version: 1,
    id: fnv1a(JSON.stringify(body)),
    ...body,
    totals,
    confirmation: confirmationFor(),
    estimateMs: Math.max(0, Math.round(estimateMs)),
    reviewedAt: now,
    expiresAt: now + ttlMs,
  };
  return deepFreeze(review);
}

// Turns a confirmed review into a one-time grant to run it. Grants live in
// memory only.
export function authorizeRun(review, { accountId, now = Date.now() } = {}) {
  if (!review || review.version !== 1) throw new Error('review-required');
  if (now >= review.expiresAt) throw new Error('review-expired');
  if (accountId !== review.accountId) throw new Error('account-changed');
  return Object.freeze({ reviewId: review.id, accountId: review.accountId, grantedAt: now });
}

export function grantMatches(grant, review) {
  return Boolean(grant && review && grant.reviewId === review.id && grant.accountId === review.accountId);
}
