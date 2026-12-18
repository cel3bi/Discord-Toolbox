// The only module that talks to the network. Every request goes to Discord's
// own API on the same origin, with the signed-in session's Authorization and
// nothing else. See docs/DISCORD_API_NOTES.md for where each request comes from.

import { safeErrorText } from './redact.js';
import { isSnowflake } from './snowflake.js';

export const API_BASE = '/api/v9';

// Discord error codes the engine acts on (from the client's error table).
export const CODES = Object.freeze({
  UNKNOWN_CHANNEL: 10003,
  UNKNOWN_MESSAGE: 10008,
  UNKNOWN_USER: 10013,
  UNAUTHORIZED: 40001,
  EMAIL_VERIFICATION_REQUIRED: 40002,
  INVALID_ACCESS: 50001,
  INVALID_ACTION_DM: 50003,
  INVALID_PERMISSIONS: 50013,
  INVALID_ACTION_SYSTEM_MESSAGE: 50021,
  INVALID_FORM_BODY: 50035,
});

const VERIFICATION_CODES = new Set([40002, 40003]);
const FORBIDDEN_CODES = new Set([50001, 50003, 50013]);

export class ReadOnlyError extends Error {
  constructor() {
    super('This client is read-only. Writes need a reviewed run.');
    this.name = 'ReadOnlyError';
  }
}

function header(headers, name) {
  if (!headers) return null;
  if (typeof headers.get === 'function') return headers.get(name);
  const key = Object.keys(headers).find((entry) => entry.toLowerCase() === name);
  return key ? headers[key] : null;
}

function seconds(value) {
  const number = Number(value);
  return Number.isFinite(number) && number > 0 ? number : null;
}

// Turns a reply into one outcome kind the engine can act on.
export function classifyResponse(status, body, headers) {
  const code = body && typeof body === 'object' && Number.isInteger(body.code) ? body.code : null;
  if (status === 200 || status === 201 || status === 204) return { kind: 'ok', status, code };
  if (status === 202) {
    const wait = seconds(header(headers, 'retry-after')) ?? seconds(body?.retry_after) ?? 5;
    return { kind: 'indexing', status, code, retryAfterMs: Math.round(wait * 1000) };
  }
  if (status === 429) {
    const fromBody = seconds(body?.retry_after);
    const fromHeader = seconds(header(headers, 'retry-after'));
    const wait = Math.max(fromBody ?? 0, fromHeader ?? 0) || 5;
    return {
      kind: 'rate-limited', status, code,
      retryAfterMs: Math.ceil(wait * 1000),
      global: body?.global === true,
    };
  }
  if (body && typeof body === 'object' && (body.captcha_key || body.captcha_sitekey)) {
    return { kind: 'captcha', status, code };
  }
  if (status === 401) return { kind: 'signed-out', status, code };
  if (code !== null && VERIFICATION_CODES.has(code)) return { kind: 'verification', status, code };
  if (code === CODES.UNKNOWN_MESSAGE) return { kind: 'unknown-message', status, code };
  if (code === CODES.UNKNOWN_CHANNEL) return { kind: 'unknown-channel', status, code };
  if (code === CODES.UNKNOWN_USER) return { kind: 'unknown-user', status, code };
  if (code === CODES.INVALID_ACTION_SYSTEM_MESSAGE) return { kind: 'system-message', status, code };
  if (code !== null && FORBIDDEN_CODES.has(code)) return { kind: 'forbidden', status, code };
  if (status === 403) return { kind: 'forbidden', status, code };
  if (status === 404) return { kind: 'not-found', status, code };
  if (status >= 500) return { kind: 'server', status, code };
  return { kind: 'other', status, code };
}

function queryString(query) {
  if (!query) return '';
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(query)) {
    if (value === undefined || value === null || value === '') continue;
    for (const entry of Array.isArray(value) ? value : [value]) params.append(key, String(entry));
  }
  const text = params.toString();
  return text ? `?${text}` : '';
}

function id(value, label) {
  if (!isSnowflake(value)) throw new TypeError(`${label} must be a Discord ID.`);
  return value;
}

export function emojiPath(emoji) {
  if (!emoji || typeof emoji.name !== 'string' || !emoji.name) throw new TypeError('An emoji is required.');
  return encodeURIComponent(emoji.id ? `${emoji.name}:${emoji.id}` : emoji.name);
}

// Search hits come as arrays of one message; keep only the hits.
function flattenHits(messages) {
  if (!Array.isArray(messages)) return [];
  const out = [];
  for (const entry of messages) {
    const list = Array.isArray(entry) ? entry : [entry];
    const hit = list.find((message) => message?.hit) ?? list[0];
    if (hit) out.push(hit);
  }
  return out;
}

export function createDiscordClient({
  fetch: fetchImpl,
  getToken,
  apiBase = API_BASE,
  readOnly = false,
} = {}) {
  if (typeof fetchImpl !== 'function') throw new TypeError('A fetch function is required.');
  if (typeof getToken !== 'function') throw new TypeError('A token reader is required.');

  let requestCount = 0;

  async function request(method, path, { query, body, write = false } = {}) {
    if (write && readOnly) throw new ReadOnlyError();
    let token;
    try {
      token = await getToken();
    } catch {
      token = null;
    }
    if (typeof token !== 'string' || !token) return { kind: 'signed-out', status: 0, code: null, data: null };
    const headers = { Authorization: token };
    if (body !== undefined) headers['Content-Type'] = 'application/json';
    requestCount += 1;
    let response;
    try {
      response = await fetchImpl(`${apiBase}${path}${queryString(query)}`, {
        method,
        headers,
        body: body === undefined ? undefined : JSON.stringify(body),
        credentials: 'same-origin',
      });
    } catch (error) {
      return { kind: 'network', status: 0, code: null, data: null, error: safeErrorText(error, [token]) };
    }
    let data = null;
    try {
      const text = await response.text();
      data = text ? JSON.parse(text) : null;
    } catch {
      data = null;
    }
    const outcome = classifyResponse(response.status, data, response.headers);
    return { ...outcome, data };
  }

  const get = (path, query) => request('GET', path, { query });
  const write = (method, path, options = {}) => request(method, path, { ...options, write: true });

  return Object.freeze({
    get readOnly() { return readOnly; },
    get requestCount() { return requestCount; },

    // Reads ---------------------------------------------------------------
    async me() {
      const result = await get('/users/@me');
      if (result.kind !== 'ok' || !isSnowflake(result.data?.id)) return { ...result, user: null };
      const { id: userId, username, global_name: globalName, avatar } = result.data;
      return { ...result, user: { id: userId, username, globalName: globalName ?? null, avatar: avatar ?? null } };
    },
    privateChannels: () => get('/users/@me/channels'),
    relationships: () => get('/users/@me/relationships'),
    notes: () => get('/users/@me/notes'),
    channel: (channelId) => get(`/channels/${id(channelId, 'channelId')}`),
    dmChannelFor: (userId) => get(`/users/@me/dms/${id(userId, 'userId')}`),
    harvestStatus: () => get('/users/@me/harvest'),
    mutualServers: (userId) => get(`/users/${id(userId, 'userId')}/profile`, {
      with_mutual_guilds: 'true', with_mutual_friends: 'false', with_mutual_friends_count: 'false',
    }),

    history(channelId, { before, after, limit = 100 } = {}) {
      return get(`/channels/${id(channelId, 'channelId')}/messages`, {
        limit: Math.max(1, Math.min(100, limit)),
        before: before ? id(before, 'before') : undefined,
        after: after ? id(after, 'after') : undefined,
      });
    },

    pins(channelId, { before, limit = 50 } = {}) {
      return get(`/channels/${id(channelId, 'channelId')}/messages/pins`, { limit, before });
    },

    // One chat. Sorted newest first unless sortOrder is 'asc'.
    async searchChannel(channelId, {
      authorId, maxId, minId, has, pinned, content, sortOrder = 'desc', offset = 0,
    } = {}) {
      const result = await get(`/channels/${id(channelId, 'channelId')}/messages/search`, {
        author_id: authorId,
        max_id: maxId,
        min_id: minId,
        has,
        pinned: pinned === undefined ? undefined : String(Boolean(pinned)),
        content,
        sort_by: 'timestamp',
        sort_order: sortOrder === 'asc' ? 'asc' : 'desc',
        offset: Math.max(0, Math.min(9975, offset)),
      });
      if (result.kind !== 'ok') return { ...result, total: null, messages: [] };
      const total = Number.isInteger(result.data?.total_results) ? result.data.total_results : null;
      return { ...result, total, messages: flattenHits(result.data?.messages) };
    },

    // Every DM and group DM at once, paged by cursor.
    async searchAllDms({
      authorId, cursor, maxId, minId, has, channelIds, limit = 25,
    } = {}) {
      const tab = {
        sort_by: 'timestamp', sort_order: 'desc', limit: Math.max(1, Math.min(25, limit)),
      };
      if (authorId) tab.author_id = [authorId];
      if (maxId) tab.max_id = maxId;
      if (minId) tab.min_id = minId;
      if (has) tab.has = Array.isArray(has) ? has : [has];
      if (cursor) tab.cursor = cursor;
      const body = { tabs: { messages: tab }, track_exact_total_hits: true };
      if (Array.isArray(channelIds) && channelIds.length) body.channel_ids = channelIds;
      const result = await request('POST', '/users/@me/messages/search/tabs', { body });
      if (result.kind !== 'ok') return { ...result, total: null, messages: [], channels: [], cursor: null };
      const page = result.data?.tabs?.messages ?? {};
      const next = page.cursor && typeof page.cursor === 'object' && Object.keys(page.cursor).length ? page.cursor : null;
      return {
        ...result,
        total: Number.isInteger(page.total_results) ? page.total_results : null,
        messages: flattenHits(page.messages),
        channels: Array.isArray(page.channels) ? page.channels : [],
        cursor: next,
      };
    },

    // Writes (refused by a read-only client) ---------------------------------
    deleteMessage: (channelId, messageId) => write('DELETE',
      `/channels/${id(channelId, 'channelId')}/messages/${id(messageId, 'messageId')}`),

    removeOwnReaction: (channelId, messageId, emoji, { burst = false } = {}) => write('DELETE',
      `/channels/${id(channelId, 'channelId')}/messages/${id(messageId, 'messageId')}/reactions/${emojiPath(emoji)}/${burst ? 1 : 0}/@me`,
      { query: { location: 'Message', burst: String(Boolean(burst)) } }),

    unpin: (channelId, messageId) => write('DELETE',
      `/channels/${id(channelId, 'channelId')}/messages/pins/${id(messageId, 'messageId')}`),

    closeChannel: (channelId, { silent = false } = {}) => write('DELETE',
      `/channels/${id(channelId, 'channelId')}`, { query: { silent: String(Boolean(silent)) } }),

    leaveGroupsBulk: (channelIds) => write('POST', '/users/@me/channels/bulk-leave', {
      body: { channel_ids: channelIds.map((value) => id(value, 'channelId')) },
    }),

    openDm: (userId) => write('POST', '/users/@me/channels', { body: { recipients: [id(userId, 'userId')] } }),

    removeRelationship: (userId) => write('DELETE', `/users/@me/relationships/${id(userId, 'userId')}`),
    // Sends the person a friend request (only ever from a reviewed run).
    sendFriendRequest: (userId) => write('PUT', `/users/@me/relationships/${id(userId, 'userId')}`, { body: {} }),
    block: (userId) => write('PUT', `/users/@me/relationships/${id(userId, 'userId')}`, { body: { type: 2 } }),
    ignore: (userId) => write('PUT', `/users/@me/relationships/${id(userId, 'userId')}/ignore`),
    unignore: (userId) => write('DELETE', `/users/@me/relationships/${id(userId, 'userId')}/ignore`),
    clearFriendNickname: (userId) => write('PATCH', `/users/@me/relationships/${id(userId, 'userId')}`, {
      body: { nickname: null },
    }),
    clearNote: (userId) => write('PUT', `/users/@me/notes/${id(userId, 'userId')}`, { body: { note: '' } }),

    muteChannel: (channelId) => write('PATCH', '/users/@me/guilds/@me/settings', {
      body: {
        channel_overrides: {
          [id(channelId, 'channelId')]: { muted: true, mute_config: { selected_time_window: -1, end_time: null } },
        },
      },
    }),

    ackBulk: (entries) => write('POST', '/read-states/ack-bulk', {
      body: {
        read_states: entries.slice(0, 100).map((entry) => ({
          channel_id: id(entry.channelId, 'channelId'),
          message_id: id(entry.messageId, 'messageId'),
          read_state_type: 0,
        })),
      },
    }),

    rejectMessageRequests: (channelIds) => write('PUT', '/channels/recipients/@me/batch-reject', {
      body: { channel_ids: channelIds.map((value) => id(value, 'channelId')) },
    }),
  });
}
