// A fake Discord API for tests and UI QA. It models the requests listed in
// docs/DISCORD_API_NOTES.md over an in-memory account, with knobs for rate
// limits, unindexed search, captchas, sign-out and search misses. It is never
// part of the userscript build.

import { DISCORD_EPOCH } from '../engine/snowflake.js';

const DELETABLE_TYPES = new Set([0, 19, 20, 23, 46]);
const SYSTEM_TYPES = new Set([1, 2, 3, 4, 5, 6, 7]);

function snowflakeAt(ms, sequence = 0) {
  return (((BigInt(Math.floor(ms)) - DISCORD_EPOCH) << 22n) + BigInt(sequence & 0x3fffff)).toString();
}

const big = (id) => BigInt(id);
const byIdAsc = (a, b) => (big(a.id) < big(b.id) ? -1 : big(a.id) > big(b.id) ? 1 : 0);

class FakeHeaders {
  constructor(entries = {}) {
    this.map = new Map(Object.entries(entries).map(([key, value]) => [key.toLowerCase(), String(value)]));
  }

  get(name) {
    return this.map.get(String(name).toLowerCase()) ?? null;
  }

  keys() {
    return this.map.keys();
  }
}

function reply(status, body, headers = {}) {
  const text = body === undefined || body === null ? '' : JSON.stringify(body);
  return {
    status,
    ok: status >= 200 && status < 300,
    headers: new FakeHeaders({ 'content-type': 'application/json', ...headers }),
    async text() { return text; },
    async json() { return text ? JSON.parse(text) : null; },
  };
}

const error = (status, code, message) => reply(status, { code, message });

export function createFakeDiscord({
  me = { id: '100000000000000001', username: 'me_account', global_name: 'Me' },
  token = 'fake-session-for-tests-and-panel-qa',
  now = Date.now,
} = {}) {
  const users = new Map([[me.id, { ...me }]]);
  const relationships = new Map();
  const channels = new Map();
  const messages = new Map();
  const notes = new Map();
  const mutes = new Set();
  const acked = [];
  const rejected = [];
  const log = [];
  let sequence = 1;
  let requestCount = 0;

  const knobs = {
    signedOut: false,
    signedOutAfter: Infinity,
    captchaEveryWrites: 0,
    captchaPending: false,
    writesSinceCaptcha: 0,
    verificationPending: false,
    notIndexed: new Map(),
    searchMisses: new Set(),
    staleSearches: 0,
    rateLimits: {
      write: { limit: 5, windowMs: 5000 },
      search: { limit: 10, windowMs: 10000 },
      read: { limit: 50, windowMs: 1000 },
      relationship: { limit: 5, windowMs: 10000 },
    },
    globalLimitNext: false,
    deletedInSearch: new Map(),
    forbidDeletes: new Set(),
    serverErrorDeletes: new Set(),
  };
  const buckets = new Map();

  function nextId(at = now()) {
    sequence += 1;
    return snowflakeAt(at, sequence);
  }

  // ---- builders -------------------------------------------------------------
  function addUser(user) {
    users.set(user.id, { discriminator: '0', avatar: null, bot: false, global_name: null, ...user });
    return users.get(user.id);
  }

  function setRelationship(userId, type, extra = {}) {
    if (!users.has(userId)) throw new Error(`unknown user ${userId}`);
    relationships.set(userId, { type, nickname: null, user_ignored: false, since: new Date(now()).toISOString(), ...extra });
  }

  function addChannel({ id, type = 1, recipientIds, name = null, open = true, ownerId = null, messageRequest = false }) {
    const channelId = id ?? nextId();
    channels.set(channelId, {
      id: channelId, type, recipientIds: [...recipientIds], name, open, ownerId, left: false, lastMessageId: null, messageRequest,
    });
    messages.set(channelId, []);
    return channelId;
  }

  function addMessage(channelId, {
    authorId, content = '', at = now(), type = 0, pinned = false, attachments = [], flags = 0, reactions = [], id,
  }) {
    const list = messages.get(channelId);
    if (!list) throw new Error(`unknown channel ${channelId}`);
    const message = {
      id: id ?? nextId(at), channel_id: channelId, author_id: authorId, type, content, timestamp: new Date(at).toISOString(),
      pinned, pinned_at: pinned ? new Date(at + 1000).toISOString() : null, attachments, flags, reactions, deleted: false,
    };
    list.push(message);
    list.sort(byIdAsc);
    const channel = channels.get(channelId);
    if (!channel.lastMessageId || big(message.id) > big(channel.lastMessageId)) channel.lastMessageId = message.id;
    return message;
  }

  // ---- views ----------------------------------------------------------------
  function userView(id) {
    const user = users.get(id) ?? { id, username: `deleted_user_${id.slice(-6)}`, discriminator: '0', global_name: null };
    return {
      id: user.id, username: user.username, global_name: user.global_name ?? null, avatar: user.avatar ?? null,
      discriminator: user.discriminator ?? '0', public_flags: 0, bot: user.bot === true,
    };
  }

  function channelView(channel) {
    return {
      id: channel.id,
      type: channel.type,
      last_message_id: channel.lastMessageId,
      flags: 0,
      recipients: channel.recipientIds.filter((id) => id !== me.id).map(userView),
      ...(channel.messageRequest ? { is_message_request: true } : {}),
      ...(channel.type === 3 ? { name: channel.name, owner_id: channel.ownerId, icon: null } : {}),
    };
  }

  function messageView(message) {
    return {
      id: message.id,
      channel_id: message.channel_id,
      type: message.type,
      content: message.content,
      author: userView(message.author_id),
      attachments: message.attachments,
      embeds: [],
      mentions: [],
      mention_roles: [],
      mention_everyone: false,
      pinned: message.pinned,
      tts: false,
      timestamp: message.timestamp,
      edited_timestamp: null,
      flags: message.flags,
      components: [],
      ...(message.reactions.length ? {
        reactions: message.reactions.map((reaction) => ({
          emoji: reaction.emoji, count: reaction.count, me: reaction.me, me_burst: reaction.me_burst === true,
          burst_count: reaction.me_burst ? 1 : 0, count_details: { normal: reaction.count, burst: reaction.me_burst ? 1 : 0 },
        })),
      } : {}),
    };
  }

  const visible = (channelId) => (messages.get(channelId) ?? []).filter((message) => !message.deleted);
  const accessible = (channel) => channel && !channel.left && channel.recipientIds.includes(me.id);

  // ---- limits ---------------------------------------------------------------
  function limited(bucketKey, kind) {
    if (knobs.globalLimitNext) {
      knobs.globalLimitNext = false;
      return reply(429, { message: 'You are being rate limited.', retry_after: 1.5, global: true }, { 'retry-after': '2' });
    }
    const rule = knobs.rateLimits[kind];
    if (!rule || !Number.isFinite(rule.limit)) return null;
    const at = now();
    const hits = (buckets.get(bucketKey) ?? []).filter((time) => time > at - rule.windowMs);
    if (hits.length >= rule.limit) {
      buckets.set(bucketKey, hits);
      const retry = Math.max(0.05, (hits[0] + rule.windowMs - at) / 1000);
      return reply(429, { message: 'You are being rate limited.', retry_after: Number(retry.toFixed(3)), global: false },
        { 'retry-after': String(Math.ceil(retry)) });
    }
    hits.push(at);
    buckets.set(bucketKey, hits);
    return null;
  }

  function writeGate() {
    if (knobs.verificationPending) return error(403, 40002, 'You need to verify your account in order to perform this action.');
    if (knobs.captchaPending) {
      return reply(400, {
        captcha_key: ['captcha-required'], captcha_sitekey: 'fake-sitekey', captcha_service: 'hcaptcha',
        captcha_rqdata: 'fake', captcha_rqtoken: 'fake', captcha_session_id: 'fake',
      });
    }
    if (knobs.captchaEveryWrites > 0) {
      knobs.writesSinceCaptcha += 1;
      if (knobs.writesSinceCaptcha >= knobs.captchaEveryWrites) {
        knobs.writesSinceCaptcha = 0;
        knobs.captchaPending = true;
        return writeGate();
      }
    }
    return null;
  }

  // ---- search ---------------------------------------------------------------
  function matchSearch(message, query) {
    if (query.authorIds.length && !query.authorIds.includes(message.author_id)) return false;
    if (query.maxId && !(big(message.id) < big(query.maxId))) return false;
    if (query.minId && !(big(message.id) > big(query.minId))) return false;
    if (query.pinned !== null && message.pinned !== query.pinned) return false;
    if (query.content && !message.content.toLowerCase().includes(query.content.toLowerCase())) return false;
    for (const has of query.has) {
      if (has === 'link' && !/https?:\/\//.test(message.content)) return false;
      if (has === 'file' && message.attachments.length === 0) return false;
      if (has === 'image' && !message.attachments.some((file) => /^image\//.test(file.content_type ?? ''))) return false;
    }
    if (knobs.searchMisses.has(message.id)) return false;
    return true;
  }

  function searchable(channelId) {
    const list = messages.get(channelId) ?? [];
    return list.filter((message) => !message.deleted || (knobs.deletedInSearch.get(message.id) ?? 0) > 0);
  }

  function consumeStale(found) {
    for (const message of found) {
      if (message.deleted && knobs.deletedInSearch.has(message.id)) {
        knobs.deletedInSearch.set(message.id, knobs.deletedInSearch.get(message.id) - 1);
      }
    }
  }

  function channelSearch(channelId, params) {
    const pending = knobs.notIndexed.get(channelId) ?? 0;
    if (pending > 0) {
      knobs.notIndexed.set(channelId, pending - 1);
      return reply(202, { message: 'Index not yet available. Try again later', code: 110000, documents_indexed: 0, retry_after: 2 }, { 'retry-after': '2' });
    }
    const limit = Number(params.get('limit') ?? 25);
    const offset = Number(params.get('offset') ?? 0);
    if (!(limit >= 1 && limit <= 25)) return reply(400, { code: 50035, message: 'Invalid Form Body', errors: { limit: { _errors: [{ code: 'NUMBER_TYPE_MAX' }] } } });
    if (!(offset >= 0 && offset <= 9975)) return reply(400, { code: 50035, message: 'Invalid Form Body', errors: { offset: { _errors: [{ code: 'NUMBER_TYPE_MAX' }] } } });
    const query = {
      authorIds: params.getAll('author_id'),
      maxId: params.get('max_id'),
      minId: params.get('min_id'),
      pinned: params.has('pinned') ? params.get('pinned') === 'true' : null,
      content: params.get('content'),
      has: params.getAll('has'),
    };
    const asc = params.get('sort_order') === 'asc';
    const all = searchable(channelId).filter((message) => matchSearch(message, query));
    all.sort((a, b) => (asc ? byIdAsc(a, b) : byIdAsc(b, a)));
    const page = all.slice(offset, offset + limit);
    consumeStale(page);
    return reply(200, {
      analytics_id: 'fake',
      doing_deep_historical_index: false,
      total_results: all.length,
      messages: page.map((message) => [{ ...messageView(message), hit: true }]),
      channels: [],
    });
  }

  function dmWideSearch(body) {
    const tab = body?.tabs?.messages;
    if (!tab) return error(400, 50035, 'Invalid Form Body');
    const limit = Number(tab.limit ?? 25);
    if (!(limit >= 1 && limit <= 25)) return reply(400, { code: 50035, message: 'Invalid Form Body', errors: { tabs: { messages: { limit: { _errors: [{ code: 'NUMBER_TYPE_MAX' }] } } } } });
    // Like the live API: the channel filter applies to open chats only.
    const openIds = new Set([...channels.values()].filter((channel) => channel.open && accessible(channel)).map((channel) => channel.id));
    const filter = Array.isArray(body.channel_ids) ? body.channel_ids.filter((id) => openIds.has(id)) : [];
    const query = {
      authorIds: Array.isArray(tab.author_id) ? tab.author_id : [],
      maxId: tab.max_id ?? null, minId: tab.min_id ?? null, pinned: tab.pinned ?? null, content: tab.content ?? null,
      has: Array.isArray(tab.has) ? tab.has : [],
    };
    let all = [];
    for (const channel of channels.values()) {
      if (!accessible(channel)) continue;
      if (filter.length && !filter.includes(channel.id)) continue;
      all.push(...searchable(channel.id).filter((message) => matchSearch(message, query)));
    }
    all.sort((a, b) => byIdAsc(b, a));
    if (tab.cursor?.timestamp) all = all.filter((message) => big(message.id) < big(tab.cursor.timestamp));
    const total = all.length;
    const page = all.slice(0, limit);
    consumeStale(page);
    const channelIds = [...new Set(page.map((message) => message.channel_id))];
    return reply(200, {
      analytics_id: 'fake',
      doing_deep_historical_index: false,
      tabs: {
        messages: {
          total_results: total,
          messages: page.map((message) => [{ ...messageView(message), hit: true }]),
          channels: channelIds.map((id) => channelView(channels.get(id))),
          cursor: page.length === limit && total > limit ? { timestamp: page[page.length - 1].id, type: 'timestamp' } : null,
          time_spent_ms: 3,
        },
      },
    });
  }

  // ---- routing --------------------------------------------------------------
  async function handle(method, path, params, body) {
    let match;
    if (method === 'GET' && path === '/users/@me') return reply(200, { ...userView(me.id), email: null, verified: true, mfa_enabled: false });
    if (method === 'GET' && path === '/users/@me/channels') {
      return reply(200, [...channels.values()].filter((channel) => channel.open && accessible(channel)).map(channelView));
    }
    if (method === 'GET' && path === '/users/@me/relationships') {
      return reply(200, [...relationships.entries()].map(([id, entry]) => ({
        id, type: entry.type, user: userView(id), nickname: entry.nickname, since: entry.since,
        is_spam_request: false, user_ignored: entry.user_ignored,
      })));
    }
    if (method === 'GET' && path === '/users/@me/notes') return reply(200, Object.fromEntries(notes));
    if (method === 'GET' && path === '/users/@me/harvest') return reply(204, null);
    if ((match = path.match(/^\/users\/@me\/notes\/(\d+)$/))) {
      if (method === 'GET') return notes.has(match[1]) ? reply(200, { note: notes.get(match[1]), note_user_id: match[1], user_id: me.id }) : error(404, 10013, 'Unknown User');
      if (method === 'PUT') {
        const gate = writeGate() ?? limited('relationship', 'relationship');
        if (gate) return gate;
        if (body?.note) notes.set(match[1], String(body.note)); else notes.delete(match[1]);
        return reply(204, null);
      }
    }
    if ((match = path.match(/^\/users\/@me\/dms\/(\d+)$/)) && method === 'GET') {
      if (!users.has(match[1])) return error(404, 10013, 'Unknown User');
      let channel = [...channels.values()].find((entry) => entry.type === 1 && entry.recipientIds.includes(match[1]));
      if (!channel) channel = channels.get(addChannel({ recipientIds: [me.id, match[1]], open: false }));
      return reply(200, channelView(channel));
    }
    if (method === 'POST' && path === '/users/@me/channels') {
      const gate = writeGate();
      if (gate) return gate;
      const userId = body?.recipients?.[0];
      if (!users.has(userId)) return error(400, 50035, 'Invalid Form Body');
      let channel = [...channels.values()].find((entry) => entry.type === 1 && entry.recipientIds.includes(userId));
      if (!channel) channel = channels.get(addChannel({ recipientIds: [me.id, userId], open: true }));
      channel.open = true;
      return reply(200, channelView(channel));
    }
    if (method === 'POST' && path === '/users/@me/channels/bulk-leave') {
      for (const id of body?.channel_ids ?? []) {
        const channel = channels.get(id);
        if (channel?.type === 3) channel.left = true;
      }
      return reply(204, null);
    }
    if (method === 'POST' && path === '/users/@me/messages/search/tabs') {
      return limited('search', 'search') ?? dmWideSearch(body);
    }
    if ((match = path.match(/^\/users\/@me\/relationships\/(\d+)\/ignore$/))) {
      const gate = writeGate() ?? limited('relationship', 'relationship');
      if (gate) return gate;
      const entry = relationships.get(match[1]);
      if (method === 'PUT') {
        if (entry) entry.user_ignored = true;
        else relationships.set(match[1], { type: 0, nickname: null, user_ignored: true, since: null });
        return reply(204, null);
      }
      if (method === 'DELETE') {
        if (entry) entry.user_ignored = false;
        return reply(204, null);
      }
    }
    if ((match = path.match(/^\/users\/@me\/relationships\/(\d+)$/))) {
      const gate = writeGate() ?? limited('relationship', 'relationship');
      if (gate) return gate;
      const userId = match[1];
      if (method === 'DELETE') {
        if (!relationships.has(userId)) return error(404, 10013, 'Unknown User');
        relationships.delete(userId);
        return reply(204, null);
      }
      if (method === 'PUT') {
        if (body?.type === 2) relationships.set(userId, { type: 2, nickname: null, user_ignored: false, since: new Date(now()).toISOString() });
        else if (!relationships.has(userId) || relationships.get(userId).type === 0) {
          relationships.set(userId, { type: 4, nickname: null, user_ignored: false, since: new Date(now()).toISOString() });
        }
        return reply(204, null);
      }
      if (method === 'PATCH') {
        const entry = relationships.get(userId);
        if (!entry) return error(404, 10013, 'Unknown User');
        entry.nickname = body?.nickname ?? null;
        return reply(204, null);
      }
    }
    if (method === 'PATCH' && path === '/users/@me/guilds/@me/settings') {
      for (const [id, override] of Object.entries(body?.channel_overrides ?? {})) if (override?.muted) mutes.add(id);
      return reply(200, { channel_overrides: [...mutes].map((id) => ({ channel_id: id, muted: true })) });
    }
    if (method === 'POST' && path === '/read-states/ack-bulk') {
      acked.push(...(body?.read_states ?? []));
      return reply(204, null);
    }
    if (method === 'PUT' && path === '/channels/recipients/@me/batch-reject') {
      rejected.push(...(body?.channel_ids ?? []));
      for (const id of body?.channel_ids ?? []) {
        const channel = channels.get(id);
        if (channel) {
          channel.messageRequest = false;
          channel.open = false;
        }
      }
      return reply(204, null);
    }
    if ((match = path.match(/^\/users\/(\d+)\/profile$/)) && method === 'GET') {
      return reply(200, { user: userView(match[1]), mutual_guilds: [{ id: '900000000000000001', nick: null }] });
    }

    if ((match = path.match(/^\/channels\/(\d+)(\/.*)?$/))) {
      const channel = channels.get(match[1]);
      const rest = match[2] ?? '';
      if (!channel) return error(404, 10003, 'Unknown Channel');
      if (!accessible(channel)) return error(403, 50001, 'Missing Access');
      if (rest === '' && method === 'GET') return reply(200, channelView(channel));
      if (rest === '' && method === 'DELETE') {
        const gate = writeGate() ?? limited('relationship', 'relationship');
        if (gate) return gate;
        if (channel.type === 3) {
          channel.left = true;
          channel.leftSilently = params.get('silent') === 'true';
        } else channel.open = false;
        return reply(200, channelView(channel));
      }
      if (rest === '/messages/search' && method === 'GET') return limited('search', 'search') ?? channelSearch(channel.id, params);
      if (rest === '/messages' && method === 'GET') {
        const ratedOut = limited(`read:${channel.id}`, 'read');
        if (ratedOut) return ratedOut;
        const limit = Math.min(100, Number(params.get('limit') ?? 50));
        let list = visible(channel.id).sort((a, b) => byIdAsc(b, a));
        if (params.get('before')) list = list.filter((message) => big(message.id) < big(params.get('before')));
        if (params.get('after')) list = list.filter((message) => big(message.id) > big(params.get('after')));
        return reply(200, list.slice(0, limit).map(messageView));
      }
      if (rest === '/messages/pins' && method === 'GET') {
        const pins = visible(channel.id).filter((message) => message.pinned).sort((a, b) => byIdAsc(b, a));
        return reply(200, { items: pins.map((message) => ({ pinned_at: message.pinned_at, message: messageView(message) })), has_more: false });
      }
      let inner;
      if ((inner = rest.match(/^\/messages\/pins\/(\d+)$/)) && method === 'DELETE') {
        const gate = writeGate() ?? limited(`write:${channel.id}`, 'write');
        if (gate) return gate;
        const message = visible(channel.id).find((entry) => entry.id === inner[1]);
        if (!message) return error(404, 10008, 'Unknown Message');
        message.pinned = false;
        return reply(204, null);
      }
      if ((inner = rest.match(/^\/messages\/(\d+)$/)) && method === 'DELETE') {
        const gate = writeGate() ?? limited(`write:${channel.id}`, 'write');
        if (gate) return gate;
        const message = (messages.get(channel.id) ?? []).find((entry) => entry.id === inner[1]);
        if (!message || message.deleted) return error(404, 10008, 'Unknown Message');
        if (message.author_id !== me.id) return error(403, 50003, 'Cannot execute action on a DM channel');
        if (knobs.forbidDeletes.has(message.id)) return error(403, 50013, 'Missing Permissions');
        if (knobs.serverErrorDeletes.has(message.id)) return reply(502, { message: 'Bad gateway' });
        if (SYSTEM_TYPES.has(message.type) || !DELETABLE_TYPES.has(message.type)) return error(400, 50021, 'Cannot execute action on a system message');
        message.deleted = true;
        if (knobs.staleSearches > 0) knobs.deletedInSearch.set(message.id, knobs.staleSearches);
        return reply(204, null);
      }
      if ((inner = rest.match(/^\/messages\/(\d+)\/reactions\/([^/]+)\/([01])\/@me$/)) && method === 'DELETE') {
        const gate = writeGate() ?? limited(`write:${channel.id}`, 'write');
        if (gate) return gate;
        const message = visible(channel.id).find((entry) => entry.id === inner[1]);
        if (!message) return error(404, 10008, 'Unknown Message');
        const emoji = decodeURIComponent(inner[2]);
        const reaction = message.reactions.find((entry) => (entry.emoji.id ? `${entry.emoji.name}:${entry.emoji.id}` : entry.emoji.name) === emoji);
        if (!reaction) return error(404, 10014, 'Unknown Emoji');
        if (inner[3] === '1') reaction.me_burst = false; else reaction.me = false;
        reaction.count = Math.max(0, reaction.count - 1);
        return reply(204, null);
      }
    }
    return error(404, 0, '404: Not Found');
  }

  async function fakeFetch(url, init = {}) {
    requestCount += 1;
    const parsed = new URL(url, 'https://discord.com');
    const path = parsed.pathname.replace(/^\/api\/v\d+/, '');
    const method = String(init.method ?? 'GET').toUpperCase();
    const headers = init.headers ?? {};
    const auth = headers.Authorization ?? headers.authorization;
    let body = null;
    if (typeof init.body === 'string' && init.body) body = JSON.parse(init.body);
    log.push({ method, path, query: parsed.search, headerNames: Object.keys(headers).sort() });
    if (requestCount > knobs.signedOutAfter) knobs.signedOut = true;
    if (knobs.signedOut || auth !== token) return error(401, 0, '401: Unauthorized');
    return handle(method, path, parsed.searchParams, body);
  }

  return {
    me,
    token,
    fetch: fakeFetch,
    knobs,
    log,
    addUser,
    setRelationship,
    addChannel,
    addMessage,
    snowflakeAt,
    state: { users, relationships, channels, messages, notes, mutes, acked, rejected },
    // Test helpers
    myMessages: (channelId) => visible(channelId).filter((message) => message.author_id === me.id),
    theirMessages: (channelId) => visible(channelId).filter((message) => message.author_id !== me.id),
    solveCaptcha() { knobs.captchaPending = false; },
    get requestCount() { return requestCount; },
  };
}
