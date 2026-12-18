// Quick picks: one click sets the selection, what goes and what happens
// after. They only fill in the form: every pick still goes through the dry
// run, the frozen review and, for big runs, the typed confirmation. Starred
// people are never selected.

const DAY = 86_400_000;
const NOT_FRIENDS = new Set(['none', 'blocked', 'deleted', 'incoming', 'outgoing']);

// Each pick: { id, label, summary, group, select(c, ctx), scope?, after, extras?, needs? }
// needs: 'theirs' when the pick needs the other person's message count.
export const QUICK_PICKS = Object.freeze([
  {
    id: 'not-friends-block',
    group: 'People',
    label: 'Not my friends: wipe, then block',
    summary: 'Every DM with someone who isn’t your friend. Your messages go, then each person is blocked and the DM closed.',
    select: (c) => c.kind === 'dm' && NOT_FRIENDS.has(c.status) && c.status !== 'deleted',
    after: 'block-close',
  },
  {
    id: 'not-friends-close',
    group: 'People',
    label: 'Not my friends: wipe and close',
    summary: 'The same chats, closed afterwards without blocking anyone.',
    select: (c) => c.kind === 'dm' && NOT_FRIENDS.has(c.status),
    after: 'close',
  },
  {
    id: 'friends-unfriend',
    group: 'People',
    label: 'Only my friends: wipe, then unfriend',
    summary: 'The opposite pick: every DM with a friend. Your messages go, then the friend is removed and the DM closed.',
    select: (c) => c.kind === 'dm' && c.status === 'friend',
    after: 'unfriend-close',
  },
  {
    id: 'friends-keep',
    group: 'People',
    label: 'Only my friends: wipe, stay friends',
    summary: 'Every DM with a friend is wiped. Friendships and open DMs stay as they are.',
    select: (c) => c.kind === 'dm' && c.status === 'friend',
    after: 'keep',
  },
  {
    id: 'strangers-silent',
    group: 'People',
    label: 'Strangers who never replied',
    summary: 'Not friends, and they never wrote back. Your messages go and each one is blocked.',
    select: (c) => c.kind === 'dm' && NOT_FRIENDS.has(c.status) && c.counts?.theirs === 0,
    after: 'block-close',
    needs: 'theirs',
  },
  {
    id: 'friends-silent',
    group: 'People',
    label: 'Friends who never replied',
    summary: 'Friends who never wrote back to you. Your messages go, then they are unfriended.',
    select: (c) => c.kind === 'dm' && c.status === 'friend' && c.counts?.theirs === 0,
    after: 'unfriend-close',
    needs: 'theirs',
  },
  {
    id: 'blocked-wipe',
    group: 'People',
    label: 'People I blocked',
    summary: 'Wipe your side of every DM with someone you already blocked, then close it.',
    select: (c) => c.kind === 'dm' && c.status === 'blocked',
    after: 'close',
  },
  {
    id: 'requests-wipe',
    group: 'People',
    label: 'Pending requests',
    summary: 'DMs with people who sent you a request or got one from you. Wipe, then ignore them.',
    select: (c) => c.kind === 'dm' && (c.status === 'incoming' || c.status === 'outgoing'),
    after: 'ignore-close',
  },
  {
    id: 'deleted-accounts',
    group: 'Tidy',
    label: 'Deleted accounts',
    summary: 'DMs with accounts that no longer exist. Wipe your side and close them.',
    select: (c) => c.kind === 'dm' && c.status === 'deleted',
    after: 'close',
  },
  {
    id: 'groups-leave',
    group: 'Tidy',
    label: 'Every group: wipe and leave quietly',
    summary: 'Your messages in every group DM go, then you leave without the “left the group” notice.',
    select: (c) => c.kind === 'group',
    after: 'leave-silent',
  },
  {
    id: 'quiet-year',
    group: 'Tidy',
    label: 'Quiet for a year',
    summary: 'Chats with no messages for 12 months. Wipe your side and close them.',
    select: (c, ctx) => c.lastActivityAt !== null && c.lastActivityAt !== undefined && ctx.now - c.lastActivityAt > 365 * DAY,
    after: 'close',
  },
  {
    id: 'clean-slate',
    group: 'Whole inbox',
    label: 'Clean slate',
    summary: 'Wipe and close every chat except your whitelist. Friends stay friends.',
    select: () => true,
    after: 'close',
  },
  {
    id: 'keep-recent-50',
    group: 'Whole inbox',
    label: 'Keep only my last 50 everywhere',
    summary: 'In every chat, delete all but your 50 newest messages. Nothing else changes.',
    select: (c) => (c.counts?.mine ?? 1) > 50,
    scope: { range: { mode: 'keep-last', keepLast: 50 } },
    after: 'keep',
  },
  {
    id: 'older-than-year',
    group: 'Whole inbox',
    label: 'Older than a year, everywhere',
    summary: 'Delete your messages older than 365 days in every chat. Recent ones stay.',
    select: () => true,
    scope: { range: { mode: 'older-than', olderThanDays: 365 } },
    after: 'keep',
  },
  {
    id: 'privacy-sweep',
    group: 'Whole inbox',
    label: 'Photos, files and links only',
    summary: 'Remove what you shared (images, files, voice messages and links) from every chat. Your words stay.',
    select: () => true,
    scope: { kinds: { attachments: true, links: true, voice: true } },
    after: 'keep',
  },
  {
    id: 'reactions-only',
    group: 'Whole inbox',
    label: 'Take back my reactions',
    summary: 'Remove every reaction you left on their messages, and keep your own messages. Reads each chat’s history, so it is slower.',
    select: () => true,
    scope: { deleteMessages: false, reactions: true },
    after: 'keep',
  },
]);

export function quickPick(id) {
  return QUICK_PICKS.find((pick) => pick.id === id) ?? null;
}

// Returns the IDs a pick selects, never including protected (starred) chats.
export function applyQuickPick(pick, conversations, { isProtected = () => false, now = Date.now() } = {}) {
  const ctx = { now };
  const selected = [];
  let protectedCount = 0;
  let unknown = 0;
  for (const conversation of conversations) {
    const theirsUnknown = pick.needs === 'theirs' && (conversation.counts?.theirs === null || conversation.counts?.theirs === undefined);
    if (theirsUnknown) {
      // Would it match once counted? Then it needs counting first.
      if (pick.select({ ...conversation, counts: { ...conversation.counts, theirs: 0 } }, ctx) && !isProtected(conversation)) unknown += 1;
      continue;
    }
    if (!pick.select(conversation, ctx)) continue;
    if (isProtected(conversation)) {
      protectedCount += 1;
      continue;
    }
    selected.push(conversation.id);
  }
  return { selected, protectedCount, unknown };
}

// "Exit plan" for one person: wipe, clear the note, unfriend, block and close.
export function exitPlanFor(conversation) {
  return {
    selected: [conversation.id],
    after: 'block-close',
    extras: { clearNote: true, clearNickname: true },
  };
}
