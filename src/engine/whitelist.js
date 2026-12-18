// Starred people and groups are never touched by any tool and can't be
// selected. The whitelist is kept per Discord account.

import { isSnowflake } from './snowflake.js';

const VERSION = 1;
const MAX_ENTRIES = 5000;

function emptyRecord() {
  return { version: VERSION, accounts: {} };
}

export function sanitizeWhitelistRecord(record) {
  if (!record || typeof record !== 'object' || record.version !== VERSION || typeof record.accounts !== 'object') {
    return emptyRecord();
  }
  const accounts = {};
  for (const [accountId, entry] of Object.entries(record.accounts)) {
    if (!isSnowflake(accountId) || !entry || typeof entry !== 'object') continue;
    const users = {};
    const channels = {};
    for (const [id, value] of Object.entries(entry.users ?? {}).slice(0, MAX_ENTRIES)) {
      if (isSnowflake(id)) users[id] = { label: String(value?.label ?? '').slice(0, 100), addedAt: Number(value?.addedAt) || 0 };
    }
    for (const [id, value] of Object.entries(entry.channels ?? {}).slice(0, MAX_ENTRIES)) {
      if (isSnowflake(id)) channels[id] = { label: String(value?.label ?? '').slice(0, 100), addedAt: Number(value?.addedAt) || 0 };
    }
    accounts[accountId] = { users, channels };
  }
  return { version: VERSION, accounts };
}

// storage: { read(): Promise<record|null>, write(record): Promise<void> }
export function createWhitelist({ storage, accountId, now = Date.now }) {
  if (!isSnowflake(accountId)) throw new TypeError('The whitelist needs the signed-in account ID.');
  let record = emptyRecord();
  let loaded = false;

  async function load() {
    record = sanitizeWhitelistRecord(await storage.read());
    loaded = true;
    return snapshot();
  }

  function account() {
    if (!record.accounts[accountId]) record.accounts[accountId] = { users: {}, channels: {} };
    return record.accounts[accountId];
  }

  async function save() {
    await storage.write(structuredClone(record));
  }

  function snapshot() {
    const entry = record.accounts[accountId] ?? { users: {}, channels: {} };
    return Object.freeze({
      users: Object.freeze({ ...entry.users }),
      channels: Object.freeze({ ...entry.channels }),
      size: Object.keys(entry.users).length + Object.keys(entry.channels).length,
    });
  }

  function isUserStarred(userId) {
    return Boolean(record.accounts[accountId]?.users?.[userId]);
  }

  function isChannelStarred(channelId) {
    return Boolean(record.accounts[accountId]?.channels?.[channelId]);
  }

  // A DM is protected when its person is starred; a group when the group is
  // starred or any starred person is in it.
  function protects(conversation) {
    if (!conversation) return false;
    if (isChannelStarred(conversation.id)) return true;
    if (conversation.kind === 'dm') return Boolean(conversation.userId && isUserStarred(conversation.userId));
    return conversation.recipients.some((user) => isUserStarred(user.id));
  }

  function requireLoaded() {
    if (!loaded) throw new Error('Load the whitelist first.');
  }

  async function starUsers(users) {
    requireLoaded();
    const entry = account();
    let added = 0;
    for (const user of users) {
      if (!isSnowflake(user?.id) || entry.users[user.id]) continue;
      if (Object.keys(entry.users).length >= MAX_ENTRIES) break;
      entry.users[user.id] = { label: String(user.label ?? user.username ?? '').slice(0, 100), addedAt: now() };
      added += 1;
    }
    if (added) await save();
    return added;
  }

  async function unstarUser(userId) {
    requireLoaded();
    const entry = account();
    if (!entry.users[userId]) return false;
    delete entry.users[userId];
    await save();
    return true;
  }

  async function starChannel(channelId, label = '') {
    requireLoaded();
    if (!isSnowflake(channelId)) return false;
    const entry = account();
    if (entry.channels[channelId]) return false;
    entry.channels[channelId] = { label: String(label).slice(0, 100), addedAt: now() };
    await save();
    return true;
  }

  async function unstarChannel(channelId) {
    requireLoaded();
    const entry = account();
    if (!entry.channels[channelId]) return false;
    delete entry.channels[channelId];
    await save();
    return true;
  }

  async function toggle(conversation) {
    if (conversation.kind === 'dm' && conversation.userId) {
      if (isUserStarred(conversation.userId)) {
        await unstarUser(conversation.userId);
        return false;
      }
      await starUsers([{ id: conversation.userId, label: conversation.name }]);
      return true;
    }
    if (isChannelStarred(conversation.id)) {
      await unstarChannel(conversation.id);
      return false;
    }
    await starChannel(conversation.id, conversation.name);
    return true;
  }

  return Object.freeze({
    load, snapshot, protects, isUserStarred, isChannelStarred,
    starUsers, unstarUser, starChannel, unstarChannel, toggle,
  });
}

// Pasted text: one entry per line or comma. IDs match directly; usernames
// match known people (friends and DM recipients), case-insensitively.
export function resolvePastedPeople(text, knownUsers) {
  const tokens = String(text ?? '')
    .split(/[\s,;]+/)
    .map((value) => value.trim().replace(/^@/, ''))
    .filter(Boolean)
    .slice(0, MAX_ENTRIES);
  const byName = new Map();
  const byId = new Map();
  for (const user of knownUsers) {
    if (!user?.id) continue;
    byId.set(user.id, user);
    if (user.username) byName.set(user.username.toLowerCase(), user);
  }
  const matched = [];
  const unknown = [];
  const seen = new Set();
  for (const token of tokens) {
    const user = isSnowflake(token) ? (byId.get(token) ?? { id: token, username: '' }) : byName.get(token.toLowerCase());
    if (!user) {
      unknown.push(token);
      continue;
    }
    if (seen.has(user.id)) continue;
    seen.add(user.id);
    matched.push({ id: user.id, label: user.globalName || user.username || token });
  }
  return { matched, unknown };
}
