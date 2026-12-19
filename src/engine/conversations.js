import { isSnowflake, snowflakeTime } from './snowflake.js';

const RELATIONSHIP_NAMES = Object.freeze({
  1: 'friend', 2: 'blocked', 3: 'incoming', 4: 'outgoing',
});

function isDeletedUser(user) {
  if (!user) return false;
  const name = String(user.username ?? '');
  return /^deleted_user_/i.test(name) || (name === 'Deleted User' && String(user.discriminator ?? '') === '0000');
}

function displayName(user) {
  if (!user) return 'Unknown user';
  if (isDeletedUser(user)) return 'Deleted account';
  return String(user.global_name || user.globalName || user.username || 'Unknown user');
}

function normalizeUser(user) {
  if (!user || !isSnowflake(user.id)) return null;
  return Object.freeze({
    id: user.id,
    username: String(user.username ?? ''),
    globalName: user.global_name ?? user.globalName ?? null,
    avatar: user.avatar ?? null,
    bot: user.bot === true,
    deleted: isDeletedUser(user),
  });
}

export function indexRelationships(relationships) {
  const map = new Map();
  for (const entry of Array.isArray(relationships) ? relationships : []) {
    if (!isSnowflake(entry?.id)) continue;
    map.set(entry.id, {
      id: entry.id,
      type: Number(entry.type) || 0,
      user: normalizeUser(entry.user ?? { id: entry.id }),
      nickname: entry.nickname ?? null,
      ignored: entry.user_ignored === true,
      since: entry.since ?? null,
    });
  }
  return map;
}

function relationshipName(relationship) {
  return RELATIONSHIP_NAMES[relationship?.type] ?? 'none';
}

export function normalizeChannel(raw, { relationships = new Map(), open = false, source = 'open', meId = null } = {}) {
  if (!raw || !isSnowflake(raw.id)) return null;
  const type = Number(raw.type);
  if (type !== 1 && type !== 3) return null;
  const recipients = (Array.isArray(raw.recipients) ? raw.recipients : [])
    .map(normalizeUser)
    .filter((user) => user && user.id !== meId);
  const kind = type === 3 ? 'group' : 'dm';
  const other = kind === 'dm' ? recipients[0] ?? null : null;
  const relationship = other ? relationships.get(other.id) ?? null : null;
  let status;
  if (kind === 'group') status = 'group';
  else if (other?.deleted) status = 'deleted';
  else status = relationshipName(relationship);
  const name = kind === 'group'
    ? (raw.name || recipients.map(displayName).slice(0, 4).join(', ') || 'Empty group')
    : displayName(other);
  return {
    id: raw.id,
    kind,
    open,
    sources: [source],
    name,
    userId: other?.id ?? null,
    recipients,
    ownerId: raw.owner_id ?? null,
    status,
    ignored: relationship?.ignored === true,
    messageRequest: raw.is_message_request === true || raw.is_spam === true,
    friendNickname: relationship?.nickname ?? null,
    lastMessageId: isSnowflake(raw.last_message_id) ? raw.last_message_id : null,
    lastActivityAt: isSnowflake(raw.last_message_id) ? snowflakeTime(raw.last_message_id) : null,
    counts: { state: 'pending', mine: null, firstMineAt: null, lastMineAt: null, theirs: null },
  };
}

export function mergeConversation(existing, incoming) {
  if (!existing) return incoming;
  const sources = [...new Set([...existing.sources, ...incoming.sources])];
  return {
    ...existing,
    open: existing.open || incoming.open,
    sources,
    recipients: existing.recipients.length ? existing.recipients : incoming.recipients,
    lastMessageId: existing.lastMessageId ?? incoming.lastMessageId,
    lastActivityAt: existing.lastActivityAt ?? incoming.lastActivityAt,
  };
}

export const STATUS_LABELS = Object.freeze({
  friend: 'Friend',
  none: 'Not a friend',
  blocked: 'Blocked',
  incoming: 'Sent you a request',
  outgoing: 'Request sent',
  deleted: 'Deleted account',
  group: 'Group',
});
