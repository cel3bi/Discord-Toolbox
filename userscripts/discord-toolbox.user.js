// ==UserScript==
// @name         Discord Toolbox
// @namespace    https://github.com/cel3bi/Discord-Toolbox
// @version      1.0.0
// @description  Clean up your own Discord DMs: delete your messages in the chats you pick, then close, unfriend, block, ignore or leave. Every run starts as a dry run.
// @author       @cel3bi
// @homepageURL  https://github.com/cel3bi/Discord-Toolbox
// @supportURL   https://github.com/cel3bi/Discord-Toolbox/issues
// @downloadURL  https://github.com/cel3bi/Discord-Toolbox/releases/latest/download/discord-toolbox.user.js
// @updateURL    https://github.com/cel3bi/Discord-Toolbox/releases/latest/download/discord-toolbox.user.js
// @icon         data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2016%2016%22%20shape-rendering%3D%22crispEdges%22%3E%3Crect%20width%3D%2216%22%20height%3D%2216%22%20rx%3D%223%22%20fill%3D%22%2317191c%22%2F%3E%3Crect%20x%3D%222%22%20y%3D%225%22%20width%3D%221%22%20height%3D%221%22%20fill%3D%22%2352c2cb%22%2F%3E%3Crect%20x%3D%223%22%20y%3D%225%22%20width%3D%221%22%20height%3D%221%22%20fill%3D%22%2352c2cb%22%2F%3E%3Crect%20x%3D%224%22%20y%3D%225%22%20width%3D%221%22%20height%3D%221%22%20fill%3D%22%2352c2cb%22%2F%3E%3Crect%20x%3D%225%22%20y%3D%225%22%20width%3D%221%22%20height%3D%221%22%20fill%3D%22%2352c2cb%22%2F%3E%3Crect%20x%3D%222%22%20y%3D%226%22%20width%3D%221%22%20height%3D%221%22%20fill%3D%22%2352c2cb%22%2F%3E%3Crect%20x%3D%226%22%20y%3D%226%22%20width%3D%221%22%20height%3D%221%22%20fill%3D%22%2352c2cb%22%2F%3E%3Crect%20x%3D%222%22%20y%3D%227%22%20width%3D%221%22%20height%3D%221%22%20fill%3D%22%2352c2cb%22%2F%3E%3Crect%20x%3D%227%22%20y%3D%227%22%20width%3D%221%22%20height%3D%221%22%20fill%3D%22%2352c2cb%22%2F%3E%3Crect%20x%3D%222%22%20y%3D%228%22%20width%3D%221%22%20height%3D%221%22%20fill%3D%22%2352c2cb%22%2F%3E%3Crect%20x%3D%227%22%20y%3D%228%22%20width%3D%221%22%20height%3D%221%22%20fill%3D%22%2352c2cb%22%2F%3E%3Crect%20x%3D%222%22%20y%3D%229%22%20width%3D%221%22%20height%3D%221%22%20fill%3D%22%2352c2cb%22%2F%3E%3Crect%20x%3D%227%22%20y%3D%229%22%20width%3D%221%22%20height%3D%221%22%20fill%3D%22%2352c2cb%22%2F%3E%3Crect%20x%3D%222%22%20y%3D%2210%22%20width%3D%221%22%20height%3D%221%22%20fill%3D%22%2352c2cb%22%2F%3E%3Crect%20x%3D%226%22%20y%3D%2210%22%20width%3D%221%22%20height%3D%221%22%20fill%3D%22%2352c2cb%22%2F%3E%3Crect%20x%3D%222%22%20y%3D%2211%22%20width%3D%221%22%20height%3D%221%22%20fill%3D%22%2352c2cb%22%2F%3E%3Crect%20x%3D%223%22%20y%3D%2211%22%20width%3D%221%22%20height%3D%221%22%20fill%3D%22%2352c2cb%22%2F%3E%3Crect%20x%3D%224%22%20y%3D%2211%22%20width%3D%221%22%20height%3D%221%22%20fill%3D%22%2352c2cb%22%2F%3E%3Crect%20x%3D%225%22%20y%3D%2211%22%20width%3D%221%22%20height%3D%221%22%20fill%3D%22%2352c2cb%22%2F%3E%3Crect%20x%3D%229%22%20y%3D%225%22%20width%3D%221%22%20height%3D%221%22%20fill%3D%22%23eceef0%22%2F%3E%3Crect%20x%3D%2210%22%20y%3D%225%22%20width%3D%221%22%20height%3D%221%22%20fill%3D%22%23eceef0%22%2F%3E%3Crect%20x%3D%2211%22%20y%3D%225%22%20width%3D%221%22%20height%3D%221%22%20fill%3D%22%23eceef0%22%2F%3E%3Crect%20x%3D%2212%22%20y%3D%225%22%20width%3D%221%22%20height%3D%221%22%20fill%3D%22%23eceef0%22%2F%3E%3Crect%20x%3D%2213%22%20y%3D%225%22%20width%3D%221%22%20height%3D%221%22%20fill%3D%22%23eceef0%22%2F%3E%3Crect%20x%3D%2211%22%20y%3D%226%22%20width%3D%221%22%20height%3D%221%22%20fill%3D%22%23eceef0%22%2F%3E%3Crect%20x%3D%2211%22%20y%3D%227%22%20width%3D%221%22%20height%3D%221%22%20fill%3D%22%23eceef0%22%2F%3E%3Crect%20x%3D%2211%22%20y%3D%228%22%20width%3D%221%22%20height%3D%221%22%20fill%3D%22%23eceef0%22%2F%3E%3Crect%20x%3D%2211%22%20y%3D%229%22%20width%3D%221%22%20height%3D%221%22%20fill%3D%22%23eceef0%22%2F%3E%3Crect%20x%3D%2211%22%20y%3D%2210%22%20width%3D%221%22%20height%3D%221%22%20fill%3D%22%23eceef0%22%2F%3E%3Crect%20x%3D%2211%22%20y%3D%2211%22%20width%3D%221%22%20height%3D%221%22%20fill%3D%22%23eceef0%22%2F%3E%3C%2Fsvg%3E
// @license      MIT
// @match        https://discord.com/*
// @match        https://ptb.discord.com/*
// @match        https://canary.discord.com/*
// @grant        GM.getValue
// @grant        GM.setValue
// @grant        GM.deleteValue
// @grant        GM.notification
// @grant        unsafeWindow
// @sandbox      JavaScript
// @run-at       document-idle
// @noframes
// ==/UserScript==

// Generated file. Do not edit: run `npm run build` after changing src/.
/*
 * MIT License
 *
 * Copyright (c) 2026 cel3bi (https://github.com/cel3bi)
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in all
 * copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 */
(() => {
'use strict';
const localModules = Object.create(null);
localModules["src/engine/pacer.js"] = (() => {

// Paces requests. Discord's web replies carry no rate-limit budget headers,
// so the pacer keeps its own spacing and slows down when Discord answers 429.

const PROFILES = Object.freeze({
  careful: Object.freeze({ read: 800, search: 2000, write: 1500, relationship: 3000 }),
  normal: Object.freeze({ read: 450, search: 1300, write: 1000, relationship: 2000 }),
});

const KINDS = Object.freeze(['read', 'search', 'write', 'relationship']);
const MAX_MULTIPLIER = 4;
const RECOVER_AFTER = 20;

class AbortedError extends Error {
  constructor(reason = 'aborted') {
    super(reason);
    this.name = 'AbortedError';
  }
}

function abortableSleep(ms, signal) {
  return new Promise((resolve, reject) => {
    if (signal?.aborted) {
      reject(new AbortedError(String(signal.reason ?? 'aborted')));
      return;
    }
    const timer = setTimeout(done, Math.max(0, ms));
    function done() {
      signal?.removeEventListener?.('abort', onAbort);
      resolve();
    }
    function onAbort() {
      clearTimeout(timer);
      reject(new AbortedError(String(signal.reason ?? 'aborted')));
    }
    signal?.addEventListener?.('abort', onAbort, { once: true });
  });
}

function createPacer({ profile = 'careful', now = Date.now, sleep = abortableSleep } = {}) {
  if (!PROFILES[profile]) throw new RangeError(`Unknown speed: ${profile}`);
  const base = PROFILES[profile];
  const nextAt = Object.fromEntries(KINDS.map((kind) => [kind, 0]));
  let globalUntil = 0;
  let multiplier = 1;
  let okStreak = 0;
  let rateLimits = 0;
  const writeTimes = [];

  const interval = (kind) => Math.round((base[kind] ?? base.read) * multiplier);

  async function wait(kind, signal) {
    if (!KINDS.includes(kind)) throw new RangeError(`Unknown request kind: ${kind}`);
    const target = Math.max(nextAt[kind], globalUntil);
    const delay = target - now();
    if (delay > 0) await sleep(delay, signal);
    nextAt[kind] = now() + interval(kind);
  }

  // Returns how long the caller should wait before retrying, if at all.
  function record(kind, outcome) {
    const at = now();
    if (outcome?.kind === 'rate-limited') {
      rateLimits += 1;
      okStreak = 0;
      multiplier = Math.min(MAX_MULTIPLIER, multiplier * 1.5);
      const waitMs = Math.max(0, Number(outcome.retryAfterMs) || 5000) + 250 + Math.round((Number(outcome.retryAfterMs) || 0) * 0.1);
      const until = at + waitMs;
      if (outcome.global) globalUntil = Math.max(globalUntil, until);
      else nextAt[kind] = Math.max(nextAt[kind], until);
      return { retry: true, waitMs };
    }
    if (outcome?.kind === 'ok' || outcome?.kind === 'unknown-message') {
      okStreak += 1;
      if (okStreak >= RECOVER_AFTER && multiplier > 1) {
        multiplier = Math.max(1, multiplier * 0.9);
        okStreak = 0;
      }
      if (kind === 'write') {
        writeTimes.push(at);
        while (writeTimes.length && writeTimes[0] < at - 60_000) writeTimes.shift();
      }
    }
    return { retry: false, waitMs: 0 };
  }

  function estimateMs(counts = {}) {
    let total = 0;
    for (const kind of KINDS) total += Math.max(0, Number(counts[kind]) || 0) * interval(kind);
    return total;
  }

  return Object.freeze({
    profile,
    sleep,
    wait,
    record,
    estimateMs,
    interval,
    get multiplier() { return multiplier; },
    get rateLimits() { return rateLimits; },
    // Deletes in the last minute.
    pacePerMinute() {
      const at = now();
      while (writeTimes.length && writeTimes[0] < at - 60_000) writeTimes.shift();
      return writeTimes.length;
    },
  });
}

function formatDuration(ms) {
  const totalSeconds = Math.max(0, Math.round(ms / 1000));
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const secs = totalSeconds % 60;
  if (hours) return `${hours} h ${minutes} min`;
  if (minutes) return `${minutes} min${secs && minutes < 10 ? ` ${secs} s` : ''}`;
  return `${secs} s`;
}

return Object.freeze({ PROFILES, KINDS, AbortedError, abortableSleep, createPacer, formatDuration });
})();
localModules["src/platform/tampermonkey.js"] = (() => {

// Everything that touches the browser or Tampermonkey. The engine never does.

const STORAGE_KEYS = Object.freeze({
  settings: 'discordToolbox.settings.v1',
  whitelist: 'discordToolbox.whitelist.v1',
  checkpoints: 'discordToolbox.checkpoints.v1',
  history: 'discordToolbox.history.v1',
  firstRun: 'discordToolbox.firstRun.v1',
  autoClean: 'discordToolbox.autoClean.v1',
  layout: 'discordToolbox.layout.v1',
});

function gm(global) {
  const api = global.GM;
  return {
    async get(key, fallback = null) {
      if (api?.getValue) return api.getValue(key, fallback);
      if (typeof global.GM_getValue === 'function') return global.GM_getValue(key, fallback);
      return fallback;
    },
    async set(key, value) {
      if (api?.setValue) return api.setValue(key, value);
      if (typeof global.GM_setValue === 'function') return global.GM_setValue(key, value);
      return undefined;
    },
    async remove(key) {
      if (api?.deleteValue) return api.deleteValue(key);
      if (typeof global.GM_deleteValue === 'function') return global.GM_deleteValue(key);
      return undefined;
    },
  };
}

// The signed-in session's authorization. Discord keeps it in its token
// module and deliberately removes it from localStorage while the tab is
// visible (hideToken/showToken), so the module is the primary source:
// every webpack runtime sharing Discord's chunk array is asked once, and the
// already-loaded module whose exports have getToken, hideToken and showToken
// is read from the cache (nothing is re-instantiated). localStorage, read
// through a hidden same-origin frame, is the fallback. The value stays in
// this closure: never stored, logged or sent anywhere but Discord.
function findTokenModule(page) {
  const chunks = page?.webpackChunkdiscord_app;
  if (!chunks || typeof chunks.push !== 'function') return null;
  const requires = [];
  try {
    chunks.push([[Symbol('discord-toolbox')], {}, (require) => { requires.push(require); }]);
    chunks.pop();
  } catch {
    return null;
  }
  const isTokenModule = (value) => value && typeof value.getToken === 'function'
    && typeof value.hideToken === 'function' && typeof value.showToken === 'function';
  for (const require of requires) {
    const cache = require?.c;
    if (!cache || typeof cache !== 'object') continue;
    for (const entry of Object.values(cache)) {
      const exports = entry?.exports;
      if (!exports || typeof exports !== 'object') continue;
      try {
        if (isTokenModule(exports)) return exports;
        if (isTokenModule(exports.default)) return exports.default;
      } catch {
        // A getter that throws is not the token module.
      }
    }
  }
  return null;
}

function createTokenReader(doc, page = doc?.defaultView) {
  let cached = null;
  let tokenModule = null;
  const valid = (value) => (typeof value === 'string' && value.length > 20 ? value : null);
  function fromModule() {
    try {
      tokenModule ??= findTokenModule(page);
      return tokenModule ? valid(tokenModule.getToken()) : null;
    } catch {
      tokenModule = null;
      return null;
    }
  }
  function fromStorage() {
    const frame = doc.createElement('iframe');
    frame.setAttribute('aria-hidden', 'true');
    frame.tabIndex = -1;
    frame.style.cssText = 'position:fixed;width:0;height:0;border:0;opacity:0;pointer-events:none';
    (doc.body ?? doc.documentElement).append(frame);
    try {
      const raw = frame.contentWindow?.localStorage?.getItem('token');
      return raw ? valid(JSON.parse(raw)) : null;
    } catch {
      return null;
    } finally {
      frame.remove();
    }
  }
  return {
    async get() {
      const fresh = fromModule() ?? fromStorage();
      if (fresh) cached = fresh;
      return fresh ?? cached;
    },
    forget() {
      cached = null;
      tokenModule = null;
    },
  };
}

function discordTheme(doc) {
  const classes = doc.documentElement.classList;
  if (classes.contains('theme-light')) return 'light';
  if (classes.contains('theme-dark') || classes.contains('theme-darker') || classes.contains('theme-midnight')) return 'dark';
  return doc.defaultView?.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function createPlatform({ global = globalThis, doc = global.document } = {}) {
  const store = gm(global);
  const storage = (key) => ({
    read: () => store.get(key, null),
    write: (value) => store.set(key, value),
  });
  const token = createTokenReader(doc, global.unsafeWindow ?? global);
  return {
    doc,
    fetch: (...args) => global.fetch(...args),
    getToken: () => token.get(),
    storage,
    get: store.get,
    set: store.set,
    remove: store.remove,
    theme: () => discordTheme(doc),
    watchTheme(callback) {
      const observer = new global.MutationObserver(() => callback(discordTheme(doc)));
      observer.observe(doc.documentElement, { attributes: true, attributeFilter: ['class'] });
      return () => observer.disconnect();
    },
    notify(title, text) {
      try {
        if (global.GM?.notification) global.GM.notification({ title, text, silent: false });
        else if (typeof global.GM_notification === 'function') global.GM_notification({ title, text });
      } catch {
        // A blocked notification is not an error worth showing.
      }
    },
    download(name, text, type = 'application/json') {
      const blob = new global.Blob([text], { type: `${type};charset=utf-8` });
      const url = global.URL.createObjectURL(blob);
      const link = doc.createElement('a');
      link.href = url;
      link.download = name;
      link.style.display = 'none';
      (doc.body ?? doc.documentElement).append(link);
      link.click();
      link.remove();
      global.setTimeout(() => global.URL.revokeObjectURL(url), 30_000);
    },
    // Progress in the tab title, restored afterwards. Discord rewrites the
    // title on navigation, so the prefix is re-applied when that happens.
    titleProgress() {
      let prefix = '';
      let observer = null;
      const strip = (title) => title.replace(/^\[DT [^\]]*\] /, '');
      const apply = () => {
        const base = strip(doc.title);
        const next = prefix ? `${prefix} ${base}` : base;
        if (doc.title !== next) doc.title = next;
      };
      return {
        set(text) {
          prefix = text ? `[DT ${text}]` : '';
          apply();
          if (!observer && prefix && doc.querySelector('title')) {
            observer = new global.MutationObserver(apply);
            observer.observe(doc.querySelector('title'), { childList: true, characterData: true, subtree: true });
          }
          if (!prefix && observer) {
            observer.disconnect();
            observer = null;
          }
        },
      };
    },
  };
}

return Object.freeze({ STORAGE_KEYS, findTokenModule, createTokenReader, discordTheme, createPlatform });
})();
localModules["src/engine/snowflake.js"] = (() => {

// Discord IDs are snowflakes: a millisecond timestamp in the top bits.
const DISCORD_EPOCH = 1420070400000n;

const SNOWFLAKE = /^\d{1,20}$/;

function isSnowflake(value) {
  return typeof value === 'string' && SNOWFLAKE.test(value) && value !== '0';
}

function snowflakeTime(id) {
  if (!isSnowflake(id)) return null;
  return Number((BigInt(id) >> 22n) + DISCORD_EPOCH);
}

function snowflakeFromTime(ms) {
  if (!Number.isFinite(ms)) throw new TypeError('A time in milliseconds is required.');
  const offset = BigInt(Math.max(0, Math.floor(ms))) - DISCORD_EPOCH;
  return offset <= 0n ? '0' : (offset << 22n).toString();
}

function compareSnowflakes(a, b) {
  const left = BigInt(a);
  const right = BigInt(b);
  return left < right ? -1 : left > right ? 1 : 0;
}

function minSnowflake(ids) {
  let best = null;
  for (const id of ids) if (best === null || compareSnowflakes(id, best) < 0) best = id;
  return best;
}

function maxSnowflake(ids) {
  let best = null;
  for (const id of ids) if (best === null || compareSnowflakes(id, best) > 0) best = id;
  return best;
}

return Object.freeze({ DISCORD_EPOCH, isSnowflake, snowflakeTime, snowflakeFromTime, compareSnowflakes, minSnowflake, maxSnowflake });
})();
localModules["src/engine/checkpoint-store.js"] = (() => {
const { isSnowflake } = localModules["src/engine/snowflake.js"];
// Saves run progress after each verified batch so a reload loses nothing.
// A restored run always comes back paused and must be reviewed again: stored
// state never restores permission. It keeps counts and IDs, never message text
// or the sign-in token.


const CHECKPOINT_VERSION = 1;
const MAX_JOBS = 20;

const JOB_STATUSES = new Set(['running', 'paused', 'stopped', 'completed', 'partial']);
const TASK_STATUSES = new Set(['pending', 'running', 'verified', 'partial', 'skipped', 'failed', 'uncertain']);
const AFTER_STATUSES = new Set(['pending', 'done', 'skipped', 'failed', 'held']);
const REASONS = new Set([
  'paused', 'user-pause', 'user-stop', 'user-skip', 'completed', 'account-changed', 'signed-out',
  'captcha', 'verification', 'rate-limited', 'network', 'expired', 'interrupted',
  'review-required-after-restart', 'backup-failed', 'no-access', 'indexing', 'partial-wipe',
  'not-friend', 'storage-failed', 'limit-reached', 'other',
]);
const COUNTERS = ['deleted', 'alreadyGone', 'skipped', 'failed', 'uncertain', 'reactions', 'unpinned', 'kept'];

const plain = (value) => value && typeof value === 'object' && [Object.prototype, null].includes(Object.getPrototypeOf(value));
const reason = (value) => (value == null ? null : REASONS.has(value) ? value : 'other');
const count = (value) => (Number.isSafeInteger(value) && value >= 0 ? value : 0);
const fail = () => { throw new Error('checkpoint-invalid'); };

function sanitizeReview(review) {
  if (!plain(review) || review.version !== 1 || typeof review.id !== 'string' || !isSnowflake(review.accountId)) fail();
  if (!Array.isArray(review.items) || review.items.length === 0 || review.items.length > 5000) fail();
  return structuredClone({
    version: 1,
    id: review.id.slice(0, 32),
    tool: String(review.tool ?? 'dm-cleaner').slice(0, 32),
    accountId: review.accountId,
    accountName: String(review.accountName ?? '').slice(0, 120),
    scope: plain(review.scope) ? review.scope : null,
    allowPartialAfter: review.allowPartialAfter === true,
    items: review.items.map((item) => ({
      channelId: isSnowflake(item.channelId) ? item.channelId : null,
      userId: isSnowflake(item.userId) ? item.userId : null,
      kind: item.kind === 'group' ? 'group' : 'dm',
      name: String(item.name ?? '').slice(0, 120),
      status: String(item.status ?? 'none').slice(0, 16),
      expected: {
        messages: count(item.expected?.messages),
        exact: item.expected?.exact !== false,
        kept: count(item.expected?.kept),
        reactions: count(item.expected?.reactions),
      },
      after: String(item.after ?? 'keep').slice(0, 24),
      action: item.action ? String(item.action).slice(0, 24) : undefined,
      lastMessageId: isSnowflake(item.lastMessageId) ? item.lastMessageId : undefined,
      extras: { clearNote: item.extras?.clearNote === true, clearNickname: item.extras?.clearNickname === true },
    })),
    totals: plain(review.totals) ? review.totals : {},
    reviewedAt: Number(review.reviewedAt) || 0,
  });
}

function sanitizeJob(job) {
  if (!plain(job) || job.version !== CHECKPOINT_VERSION || !JOB_STATUSES.has(job.status)) fail();
  const review = sanitizeReview(job.review);
  if (!Array.isArray(job.tasks) || job.tasks.length !== review.items.length) fail();
  const tasks = job.tasks.map((task, index) => {
    const item = review.items[index];
    if (!plain(task) || !TASK_STATUSES.has(task.status)) fail();
    if ((task.channelId ?? null) !== item.channelId) fail();
    const out = { channelId: item.channelId, userId: item.userId, status: task.status, reason: reason(task.reason) };
    for (const key of COUNTERS) out[key] = count(task[key]);
    out.after = {
      status: AFTER_STATUSES.has(task.after?.status) ? task.after.status : 'pending',
      done: Array.isArray(task.after?.done) ? task.after.done.filter((step) => typeof step === 'string').slice(0, 8) : [],
    };
    return out;
  });
  let pendingWrite = null;
  if (job.pendingWrite != null) {
    const pending = job.pendingWrite;
    if (!plain(pending) || !Number.isInteger(pending.taskIndex) || pending.taskIndex < 0 || pending.taskIndex >= tasks.length
      || !['message', 'reaction', 'unpin', 'after'].includes(pending.kind)) fail();
    pendingWrite = { taskIndex: pending.taskIndex, kind: pending.kind };
  }
  return {
    version: CHECKPOINT_VERSION,
    review,
    status: job.status,
    reason: reason(job.reason),
    currentIndex: Math.min(Math.max(0, Number.isInteger(job.currentIndex) ? job.currentIndex : 0), tasks.length),
    tasks,
    pendingWrite,
    savedAt: Number(job.savedAt) || 0,
  };
}

function withTimeout(promise, ms, label) {
  let timer;
  return Promise.race([
    promise,
    new Promise((_, reject) => { timer = setTimeout(() => reject(new Error(label)), ms); }),
  ]).finally(() => clearTimeout(timer));
}

// storage: { read(): Promise<record|null>, write(record): Promise<void> }
function createCheckpointStore({ storage, now = Date.now, timeoutMs = 10_000 }) {
  let fenced = false;
  let queue = Promise.resolve();

  async function readRecord() {
    const raw = await withTimeout(Promise.resolve(storage.read()), timeoutMs, 'storage-timeout');
    if (!plain(raw) || raw.version !== CHECKPOINT_VERSION || !Array.isArray(raw.jobs)) return { version: CHECKPOINT_VERSION, jobs: [] };
    const jobs = [];
    for (const job of raw.jobs) {
      try {
        jobs.push(sanitizeJob(job));
      } catch {
        // A damaged entry is dropped, never repaired into permission.
      }
    }
    return { version: CHECKPOINT_VERSION, jobs };
  }

  function save(snapshot) {
    const run = async () => {
      if (fenced) throw new Error('storage-failed');
      const job = sanitizeJob({ ...snapshot, savedAt: now() });
      const record = await readRecord();
      const others = record.jobs.filter((entry) => entry.review.id !== job.review.id);
      const next = { version: CHECKPOINT_VERSION, jobs: [job, ...others].slice(0, MAX_JOBS) };
      try {
        await withTimeout(Promise.resolve(storage.write(next)), timeoutMs, 'storage-timeout');
      } catch (error) {
        fenced = true;
        throw error;
      }
      return job;
    };
    queue = queue.then(run, run);
    return queue;
  }

  // The newest unfinished run for this account, made safe: paused, review
  // required, and any write that may have been sent marked uncertain.
  async function loadInterrupted(accountId) {
    const record = await readRecord();
    const job = record.jobs.find((entry) => entry.review.accountId === accountId
      && (entry.status === 'running' || entry.status === 'paused'));
    if (!job) return null;
    const restored = structuredClone(job);
    restored.status = 'paused';
    restored.reason = 'review-required-after-restart';
    for (const task of restored.tasks) if (task.status === 'running') task.status = 'partial';
    if (restored.pendingWrite) {
      const task = restored.tasks[restored.pendingWrite.taskIndex];
      task.uncertain += 1;
      if (task.status === 'verified') task.status = 'partial';
      restored.pendingWrite = null;
    }
    return Object.freeze(restored);
  }

  async function history(accountId) {
    const record = await readRecord();
    return record.jobs.filter((entry) => entry.review.accountId === accountId);
  }

  async function discard(reviewId) {
    if (fenced) throw new Error('storage-failed');
    const record = await readRecord();
    const next = { version: CHECKPOINT_VERSION, jobs: record.jobs.filter((entry) => entry.review.id !== reviewId) };
    await withTimeout(Promise.resolve(storage.write(next)), timeoutMs, 'storage-timeout');
  }

  return Object.freeze({ save, loadInterrupted, history, discard, get fenced() { return fenced; } });
}

return Object.freeze({ CHECKPOINT_VERSION, MAX_JOBS, REASONS, sanitizeJob, createCheckpointStore });
})();
localModules["src/engine/redact.js"] = (() => {

// Keeps the sign-in token and other secrets out of errors, logs and reports.

const TOKEN_SHAPES = [
  /\b(?:mfa\.)?[\w-]{24,28}\.[\w-]{6}\.[\w-]{27,40}\b/g,
  /\b[A-Za-z0-9_-]{20,}\.[A-Za-z0-9_-]{4,}\.[A-Za-z0-9_-]{20,}\b/g,
];

function redact(value, secrets = []) {
  let text = typeof value === 'string' ? value : String(value ?? '');
  for (const secret of secrets) {
    if (typeof secret === 'string' && secret.length >= 8) text = text.split(secret).join('[redacted]');
  }
  for (const shape of TOKEN_SHAPES) text = text.replace(shape, '[redacted]');
  return text;
}

// A plain, safe description of an error for the UI or the History log.
function safeErrorText(error, secrets = []) {
  const raw = error instanceof Error ? `${error.name}: ${error.message}` : String(error ?? 'Unknown error');
  return redact(raw, secrets).slice(0, 300);
}

return Object.freeze({ redact, safeErrorText });
})();
localModules["src/engine/discord-client.js"] = (() => {
const { safeErrorText } = localModules["src/engine/redact.js"];
const { isSnowflake } = localModules["src/engine/snowflake.js"];
// The only module that talks to the network. Every request goes to Discord's
// own API on the same origin, with the signed-in session's Authorization and
// nothing else. See docs/DISCORD_API_NOTES.md for where each request comes from.



const API_BASE = '/api/v9';

// Discord error codes the engine acts on (from the client's error table).
const CODES = Object.freeze({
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

class ReadOnlyError extends Error {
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
function classifyResponse(status, body, headers) {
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

function emojiPath(emoji) {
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

function createDiscordClient({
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

return Object.freeze({ API_BASE, CODES, ReadOnlyError, classifyResponse, emojiPath, createDiscordClient });
})();
localModules["src/engine/conversations.js"] = (() => {
const { isSnowflake, snowflakeTime } = localModules["src/engine/snowflake.js"];
// Turns Discord's channel and relationship objects into the rows the tool shows.


const RELATIONSHIP = Object.freeze({
  NONE: 0, FRIEND: 1, BLOCKED: 2, INCOMING: 3, OUTGOING: 4, IMPLICIT: 5, SUGGESTION: 6,
});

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

function indexRelationships(relationships) {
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

// kind: 'dm' (type 1) or 'group' (type 3). Anything else is not a DM.
function normalizeChannel(raw, { relationships = new Map(), open = false, source = 'open', meId = null } = {}) {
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

// Merges a newly found channel into the list without losing what is known.
function mergeConversation(existing, incoming) {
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

function conversationLabel(conversation) {
  if (!conversation) return '';
  if (conversation.kind === 'group') return `Group: ${conversation.name}`;
  return conversation.name;
}

const STATUS_LABELS = Object.freeze({
  friend: 'Friend',
  none: 'Not a friend',
  blocked: 'Blocked',
  incoming: 'Sent you a request',
  outgoing: 'Request sent',
  deleted: 'Deleted account',
  group: 'Group',
});

return Object.freeze({ RELATIONSHIP, isDeletedUser, displayName, normalizeUser, indexRelationships, relationshipName, normalizeChannel, mergeConversation, conversationLabel, STATUS_LABELS });
})();
localModules["src/engine/requests.js"] = (() => {
const { AbortedError, abortableSleep } = localModules["src/engine/pacer.js"];
// Runs one Discord request under the pacer: waits its turn, honours 429
// retry_after, and waits for the search index when Discord asks.


const STOP_KINDS = Object.freeze(['signed-out']);
const PAUSE_KINDS = Object.freeze(['captcha', 'verification']);

// call: () => Promise<outcome>. Returns the final outcome (never throws for
// Discord replies; throws AbortedError when the signal aborts).
async function paced(pacer, kind, call, {
  signal,
  maxRateRetries = 6,
  maxIndexRetries = 5,
  maxNetworkRetries = 2,
  sleep,
  onWait,
} = {}) {
  let rateRetries = 0;
  let indexRetries = 0;
  let networkRetries = 0;
  const pause = sleep ?? pacer.sleep ?? abortableSleep;
  for (;;) {
    if (signal?.aborted) throw new AbortedError();
    await pacer.wait(kind, signal);
    const outcome = await call();
    const verdict = pacer.record(kind, outcome);
    if (outcome.kind === 'rate-limited') {
      if (rateRetries >= maxRateRetries) return outcome;
      rateRetries += 1;
      onWait?.({ reason: outcome.global ? 'rate-limited-global' : 'rate-limited', ms: verdict.waitMs });
      // pacer.wait already holds this kind until the retry time.
      continue;
    }
    if (outcome.kind === 'indexing') {
      if (indexRetries >= maxIndexRetries) return outcome;
      indexRetries += 1;
      onWait?.({ reason: 'indexing', ms: outcome.retryAfterMs });
      await pause(outcome.retryAfterMs, signal);
      continue;
    }
    if (outcome.kind === 'network' || outcome.kind === 'server') {
      if (networkRetries >= maxNetworkRetries) return outcome;
      networkRetries += 1;
      onWait?.({ reason: outcome.kind, ms: 3000 * networkRetries });
      await pause(3000 * networkRetries, signal);
      continue;
    }
    return outcome;
  }
}

return Object.freeze({ STOP_KINDS, PAUSE_KINDS, paced });
})();
localModules["src/engine/discovery.js"] = (() => {
const { indexRelationships, mergeConversation, normalizeChannel } = localModules["src/engine/conversations.js"];
const { paced } = localModules["src/engine/requests.js"];
const { compareSnowflakes, isSnowflake, snowflakeTime } = localModules["src/engine/snowflake.js"];
// Finds conversations and counts the user's own messages in them. Every
// request here is a read: nothing is reopened, acked or changed.




const PEOPLE_TYPES = new Set([1, 2, 3, 4]);

function createDiscovery({ client, pacer, meId, onUpdate = () => {}, onWait } = {}) {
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

return Object.freeze({ createDiscovery });
})();
localModules["src/engine/data-package.js"] = (() => {
const { isSnowflake } = localModules["src/engine/snowflake.js"];
// Reads the channel index from a Discord data package, locally. Only
// messages/index.json and each chat's channel.json are read; message files
// are never opened, and nothing is uploaded anywhere.


const EOCD = 0x06054b50;
const ZIP64_LOCATOR = 0x07064b50;
const ZIP64_EOCD = 0x06064b50;
const CENTRAL = 0x02014b50;
const LOCAL = 0x04034b50;
const MAX_JSON_BYTES = 32 * 1024 * 1024;

const INDEX_PATH = /(^|\/)messages\/index\.json$/i;
const CHANNEL_PATH = /(^|\/)messages\/c?(\d{15,20})\/channel\.json$/i;

async function bytes(blob, start, end) {
  return new DataView(await blob.slice(start, end).arrayBuffer());
}

function u64(view, offset) {
  const low = view.getUint32(offset, true);
  const high = view.getUint32(offset + 4, true);
  return high * 2 ** 32 + low;
}

async function findDirectory(blob) {
  const tail = Math.min(blob.size, 65_557);
  const view = await bytes(blob, blob.size - tail, blob.size);
  for (let offset = view.byteLength - 22; offset >= 0; offset -= 1) {
    if (view.getUint32(offset, true) !== EOCD) continue;
    let entries = view.getUint16(offset + 10, true);
    let size = view.getUint32(offset + 12, true);
    let start = view.getUint32(offset + 16, true);
    if (entries === 0xffff || size === 0xffffffff || start === 0xffffffff) {
      const locatorAt = offset - 20;
      if (locatorAt < 0 || view.getUint32(locatorAt, true) !== ZIP64_LOCATOR) throw new Error('package-unreadable');
      const zip64At = u64(view, locatorAt + 8);
      const zip64 = await bytes(blob, zip64At, zip64At + 56);
      if (zip64.getUint32(0, true) !== ZIP64_EOCD) throw new Error('package-unreadable');
      entries = u64(zip64, 32);
      size = u64(zip64, 40);
      start = u64(zip64, 48);
    }
    return { entries, size, start };
  }
  throw new Error('package-not-zip');
}

async function listZipEntries(blob) {
  const directory = await findDirectory(blob);
  const view = await bytes(blob, directory.start, directory.start + directory.size);
  const decoder = new TextDecoder();
  const entries = [];
  let offset = 0;
  for (let index = 0; index < directory.entries && offset + 46 <= view.byteLength; index += 1) {
    if (view.getUint32(offset, true) !== CENTRAL) throw new Error('package-unreadable');
    const method = view.getUint16(offset + 10, true);
    let compressedSize = view.getUint32(offset + 20, true);
    let size = view.getUint32(offset + 24, true);
    const nameLength = view.getUint16(offset + 28, true);
    const extraLength = view.getUint16(offset + 30, true);
    const commentLength = view.getUint16(offset + 32, true);
    let localOffset = view.getUint32(offset + 42, true);
    const name = decoder.decode(new Uint8Array(view.buffer, view.byteOffset + offset + 46, nameLength));
    let extra = offset + 46 + nameLength;
    const extraEnd = extra + extraLength;
    while (extra + 4 <= extraEnd) {
      const tag = view.getUint16(extra, true);
      const length = view.getUint16(extra + 2, true);
      if (tag === 0x0001) {
        let field = extra + 4;
        if (size === 0xffffffff) { size = u64(view, field); field += 8; }
        if (compressedSize === 0xffffffff) { compressedSize = u64(view, field); field += 8; }
        if (localOffset === 0xffffffff) { localOffset = u64(view, field); }
      }
      extra += 4 + length;
    }
    entries.push({ name, method, compressedSize, size, localOffset });
    offset = extraEnd + commentLength;
  }
  return entries;
}

async function readZipEntry(blob, entry) {
  if (entry.size > MAX_JSON_BYTES) throw new Error('package-entry-too-large');
  const header = await bytes(blob, entry.localOffset, entry.localOffset + 30);
  if (header.getUint32(0, true) !== LOCAL) throw new Error('package-unreadable');
  const start = entry.localOffset + 30 + header.getUint16(26, true) + header.getUint16(28, true);
  const data = blob.slice(start, start + entry.compressedSize);
  if (entry.method === 0) return new TextDecoder().decode(await data.arrayBuffer());
  if (entry.method !== 8) throw new Error('package-compression-unsupported');
  const stream = data.stream().pipeThrough(new DecompressionStream('deflate-raw'));
  return new Response(stream).text();
}

function channelKind(type) {
  if (type === 1 || type === 'DM') return 'dm';
  if (type === 3 || type === 'GROUP_DM') return 'group';
  return null;
}

// index: { "<channelId>": "<name>" | null }, channels: [{ id, type, recipients }]
function parsePackageChannels(index, channels) {
  const names = index && typeof index === 'object' ? index : {};
  const out = [];
  const seen = new Set();
  for (const channel of channels) {
    const id = String(channel?.id ?? '');
    const kind = channelKind(channel?.type);
    if (!isSnowflake(id) || !kind || seen.has(id)) continue;
    seen.add(id);
    const recipientIds = (Array.isArray(channel.recipients) ? channel.recipients : [])
      .map((value) => String(typeof value === 'object' ? value?.id ?? '' : value))
      .filter(isSnowflake);
    const rawName = typeof names[id] === 'string' ? names[id] : '';
    const name = rawName.replace(/^Direct Message with\s+/i, '').replace(/#0$/, '').slice(0, 120);
    out.push({ channelId: id, kind, recipientIds, name });
  }
  return out;
}

// Reads a package File/Blob and returns its DM and group DM channels.
async function readPackageChannels(blob, { onProgress } = {}) {
  const entries = await listZipEntries(blob);
  const indexEntry = entries.find((entry) => INDEX_PATH.test(entry.name));
  const channelEntries = entries.filter((entry) => CHANNEL_PATH.test(entry.name));
  if (!indexEntry && channelEntries.length === 0) throw new Error('package-no-messages');
  let index = {};
  if (indexEntry) {
    try {
      index = JSON.parse(await readZipEntry(blob, indexEntry));
    } catch {
      index = {};
    }
  }
  const channels = [];
  let done = 0;
  for (const entry of channelEntries) {
    try {
      channels.push(JSON.parse(await readZipEntry(blob, entry)));
    } catch {
      // A damaged channel file is skipped.
    }
    done += 1;
    if (done % 50 === 0) onProgress?.({ done, total: channelEntries.length });
  }
  onProgress?.({ done, total: channelEntries.length });
  return parsePackageChannels(index, channels);
}

return Object.freeze({ INDEX_PATH, CHANNEL_PATH, listZipEntries, readZipEntry, parsePackageChannels, readPackageChannels });
})();
localModules["src/engine/exporter.js"] = (() => {
const { paced } = localModules["src/engine/requests.js"];
// "Save a copy first": exports a whole conversation, both sides, as the user
// can see it, to a JSON file and a readable HTML file. Only the user downloads
// it; nothing is stored or sent anywhere else.


async function collectConversation({ client, pacer, channelId, signal, onProgress, onWait, cap = 200_000 }) {
  const messages = [];
  let before;
  for (;;) {
    const page = await paced(pacer, 'read', () => client.history(channelId, { before, limit: 100 }), { signal, onWait });
    if (page.kind !== 'ok') throw new Error(`export-${page.kind}`);
    const batch = Array.isArray(page.data) ? page.data : [];
    if (batch.length === 0) break;
    messages.push(...batch);
    onProgress?.({ collected: messages.length });
    if (batch.length < 100 || messages.length >= cap) break;
    before = batch[batch.length - 1].id;
  }
  return messages.reverse();
}

function slimMessage(message) {
  return {
    id: message.id,
    type: message.type,
    timestamp: message.timestamp,
    editedTimestamp: message.edited_timestamp ?? null,
    author: {
      id: message.author?.id ?? null,
      username: message.author?.username ?? null,
      globalName: message.author?.global_name ?? null,
    },
    content: message.content ?? '',
    attachments: (message.attachments ?? []).map((file) => ({ filename: file.filename, url: file.url, size: file.size })),
    embeds: (message.embeds ?? []).length,
    pinned: message.pinned === true,
    reactions: (message.reactions ?? []).map((reaction) => ({ emoji: reaction.emoji?.name ?? '', count: reaction.count ?? 0 })),
    replyTo: message.message_reference?.message_id ?? null,
  };
}

function toBackupJson(meta, messages, now = Date.now()) {
  return JSON.stringify({
    format: 'discord-toolbox-backup',
    version: 1,
    exportedAt: new Date(now).toISOString(),
    conversation: { id: meta.channelId, kind: meta.kind, name: meta.name },
    messageCount: messages.length,
    messages: messages.map(slimMessage),
  }, null, 2);
}

const escapeHtml = (value) => String(value ?? '')
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;').replace(/'/g, '&#39;');

function toBackupHtml(meta, messages, now = Date.now()) {
  const rows = messages.map((message) => {
    const slim = slimMessage(message);
    const who = escapeHtml(slim.author.globalName || slim.author.username || 'Unknown');
    const when = escapeHtml(new Date(slim.timestamp).toLocaleString('en-GB'));
    const files = slim.attachments.map((file) => `<li>${escapeHtml(file.filename)}</li>`).join('');
    return `<article><header><strong>${who}</strong> <time datetime="${escapeHtml(slim.timestamp)}">${when}</time></header>`
      + `<p>${escapeHtml(slim.content).replace(/\n/g, '<br>')}</p>${files ? `<ul>${files}</ul>` : ''}</article>`;
  }).join('\n');
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(meta.name)}: Discord Toolbox backup</title>
<style>
body{font:15px/1.5 system-ui,-apple-system,"Segoe UI",sans-serif;max-width:760px;margin:0 auto;padding:24px 16px;color:#1d1f23;background:#fbfaf7}
@media (prefers-color-scheme:dark){body{color:#e9e7e2;background:#16171a}article{border-color:#33353a!important}}
h1{font-size:20px;margin:0 0 4px}.meta{color:#6b6f76;margin:0 0 24px}
article{border-top:1px solid #e3e0d8;padding:10px 0}header{font-size:13px}time{color:#6b6f76;margin-left:6px}p{margin:4px 0;white-space:normal;overflow-wrap:anywhere}
ul{margin:4px 0;padding-left:20px;font-size:13px}
</style></head><body>
<h1>${escapeHtml(meta.name)}</h1>
<p class="meta">${messages.length.toLocaleString('en-US')} messages, saved ${escapeHtml(new Date(now).toLocaleString('en-GB'))} by Discord Toolbox.</p>
${rows}
</body></html>
`;
}

function backupFileName(meta, extension, now = Date.now()) {
  const safe = String(meta.name ?? 'chat').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40) || 'chat';
  return `discord-toolbox-backup-${safe}-${new Date(now).toISOString().slice(0, 10)}.${extension}`;
}

return Object.freeze({ collectConversation, toBackupJson, toBackupHtml, backupFileName });
})();
localModules["src/engine/filters.js"] = (() => {
const { snowflakeFromTime, snowflakeTime } = localModules["src/engine/snowflake.js"];
// Conversation filters (which chats show) and message scope (what goes).


const DAY = 86_400_000;
const MONTH = 30 * DAY;

const STATUS_FILTERS = Object.freeze(['friend', 'none', 'blocked', 'group', 'deleted', 'incoming', 'outgoing']);

// filter: { statuses?: string[], quietMonths?: number, minMine?: number, maxMine?: number,
//           nameContains?: string, onlyITalked?: boolean }
function matchesConversationFilter(conversation, filter = {}, now = Date.now()) {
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

const RANGE_MODES = Object.freeze(['all', 'before', 'after', 'between', 'keep-last', 'older-than']);
const KIND_KEYS = Object.freeze(['text', 'regex', 'attachments', 'images', 'files', 'links', 'voice']);

const DEFAULT_SCOPE = Object.freeze({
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

function normalizeScope(scope = {}) {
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

function compileRegex(source) {
  try {
    return new RegExp(source, 'i');
  } catch {
    throw new RangeError('That pattern is not a valid regular expression.');
  }
}

// Server-side bounds for search: max_id/min_id snowflakes.
function searchBounds(scope, now = Date.now()) {
  const range = scope.range;
  const bounds = {};
  if (range.mode === 'before' || range.mode === 'between') bounds.maxId = snowflakeFromTime(range.before);
  if (range.mode === 'after' || range.mode === 'between') bounds.minId = snowflakeFromTime(range.after);
  if (range.mode === 'older-than') bounds.maxId = snowflakeFromTime(now - range.olderThanDays * DAY);
  return bounds;
}

function hasKindFilter(scope) {
  return Object.keys(scope.kinds).length > 0;
}

function isVoiceMessage(message) {
  return (Number(message?.flags) & VOICE_FLAG) === VOICE_FLAG;
}

function attachments(message) {
  return Array.isArray(message?.attachments) ? message.attachments : [];
}

// True when the message matches the chosen kinds (any of them). No kinds = all.
function matchesKinds(message, scope, regex = scope.kinds.regex ? compileRegex(scope.kinds.regex) : null) {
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
function inDateRange(message, scope, now = Date.now()) {
  const at = Date.parse(message?.timestamp ?? '') || snowflakeTime(message?.id) || 0;
  const range = scope.range;
  if ((range.mode === 'before' || range.mode === 'between') && !(at < range.before)) return false;
  if ((range.mode === 'after' || range.mode === 'between') && !(at > range.after)) return false;
  if (range.mode === 'older-than' && !(at < now - range.olderThanDays * DAY)) return false;
  return true;
}

// One message: is it in scope, given it is the user's own?
function messageInScope(message, scope, { regex, now = Date.now() } = {}) {
  if (scope.skipPinned && message?.pinned === true) return { inScope: false, reason: 'pinned' };
  if (!inDateRange(message, scope, now)) return { inScope: false, reason: 'out-of-range' };
  if (!matchesKinds(message, scope, regex)) return { inScope: false, reason: 'kind' };
  return { inScope: true, reason: null };
}

function describeScope(scope) {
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

return Object.freeze({ STATUS_FILTERS, matchesConversationFilter, RANGE_MODES, KIND_KEYS, DEFAULT_SCOPE, normalizeScope, compileRegex, searchBounds, hasKindFilter, isVoiceMessage, matchesKinds, inDateRange, messageInScope, describeScope });
})();
localModules["src/engine/history-log.js"] = (() => {
const { isSnowflake } = localModules["src/engine/snowflake.js"];
// History: what each run reviewed, what it verified, and why it ended.
// It never stores message text or the sign-in token.


const HISTORY_VERSION = 1;
const MAX_RUNS = 300;
const MAX_FRIEND_BACKUPS = 10;

const plain = (value) => value && typeof value === 'object' && !Array.isArray(value);
const text = (value, max = 120) => String(value ?? '').slice(0, max);
const n = (value) => (Number.isSafeInteger(value) && value >= 0 ? value : 0);

function emptyRecord() {
  return { version: HISTORY_VERSION, runs: [], friendBackups: [] };
}

function sanitizeResult(result) {
  return {
    channelId: isSnowflake(result?.channelId) ? result.channelId : null,
    userId: isSnowflake(result?.userId) ? result.userId : null,
    name: text(result?.name),
    kind: result?.kind === 'group' ? 'group' : 'dm',
    status: text(result?.status, 16),
    reason: result?.reason ? text(result.reason, 40) : null,
    deleted: n(result?.deleted),
    alreadyGone: n(result?.alreadyGone),
    skipped: n(result?.skipped),
    failed: n(result?.failed),
    uncertain: n(result?.uncertain),
    reactions: n(result?.reactions),
    unpinned: n(result?.unpinned),
    after: text(result?.after, 24),
    afterStatus: text(result?.afterStatus, 16),
    afterDone: Array.isArray(result?.afterDone) ? result.afterDone.map((step) => text(step, 24)).slice(0, 8) : [],
  };
}

function sanitizeRun(run) {
  if (!plain(run) || !isSnowflake(run.accountId)) throw new Error('history-invalid');
  return {
    id: text(run.id, 40),
    accountId: run.accountId,
    tool: text(run.tool, 24),
    kind: run.kind === 'dry-run' ? 'dry-run' : run.kind === 'auto-clean' ? 'auto-clean' : 'run',
    startedAt: Number(run.startedAt) || 0,
    endedAt: Number(run.endedAt) || 0,
    reason: text(run.reason, 40),
    scope: text(run.scope, 300),
    reviewed: plain(run.reviewed) ? {
      conversations: n(run.reviewed.conversations),
      messages: n(run.reviewed.messages),
      reactions: n(run.reviewed.reactions),
      closes: n(run.reviewed.closes),
      unfriends: n(run.reviewed.unfriends),
      blocks: n(run.reviewed.blocks),
      ignores: n(run.reviewed.ignores),
      leaves: n(run.reviewed.leaves),
      mutes: n(run.reviewed.mutes),
    } : {},
    totals: plain(run.totals) ? Object.fromEntries(
      ['deleted', 'alreadyGone', 'skipped', 'failed', 'uncertain', 'reactions', 'unpinned']
        .map((key) => [key, n(run.totals[key])]),
    ) : {},
    results: Array.isArray(run.results) ? run.results.slice(0, 5000).map(sanitizeResult) : [],
  };
}

function sanitizeRecord(raw) {
  if (!plain(raw) || raw.version !== HISTORY_VERSION) return emptyRecord();
  const runs = [];
  for (const run of Array.isArray(raw.runs) ? raw.runs : []) {
    try {
      runs.push(sanitizeRun(run));
    } catch {
      // Drop damaged entries.
    }
  }
  const friendBackups = (Array.isArray(raw.friendBackups) ? raw.friendBackups : [])
    .filter((entry) => plain(entry) && isSnowflake(entry.accountId) && Array.isArray(entry.friends))
    .map((entry) => ({
      accountId: entry.accountId,
      savedAt: Number(entry.savedAt) || 0,
      friends: entry.friends.filter((friend) => isSnowflake(friend?.id)).slice(0, 10_000).map((friend) => ({
        id: friend.id, username: text(friend.username, 64), globalName: friend.globalName ? text(friend.globalName, 64) : null,
      })),
    }));
  return { version: HISTORY_VERSION, runs: runs.slice(0, MAX_RUNS), friendBackups: friendBackups.slice(0, MAX_FRIEND_BACKUPS) };
}

function createHistoryLog({ storage, now = Date.now }) {
  let queue = Promise.resolve();
  const read = async () => sanitizeRecord(await storage.read());
  const mutate = (change) => {
    const run = async () => {
      const record = await read();
      const result = change(record);
      await storage.write(record);
      return result;
    };
    queue = queue.then(run, run);
    return queue;
  };

  return Object.freeze({
    async runs(accountId) {
      return (await read()).runs.filter((run) => run.accountId === accountId);
    },
    record(run) {
      const clean = sanitizeRun({ ...run, endedAt: run.endedAt ?? now() });
      return mutate((record) => {
        record.runs = [clean, ...record.runs.filter((entry) => entry.id !== clean.id)].slice(0, MAX_RUNS);
        return clean;
      });
    },
    saveFriendBackup(accountId, friends) {
      return mutate((record) => {
        const entry = sanitizeRecord({ version: HISTORY_VERSION, runs: [], friendBackups: [{ accountId, savedAt: now(), friends }] }).friendBackups[0];
        if (!entry) throw new Error('history-invalid');
        record.friendBackups = [entry, ...record.friendBackups].slice(0, MAX_FRIEND_BACKUPS);
        return entry;
      });
    },
    async friendBackups(accountId) {
      return (await read()).friendBackups.filter((entry) => entry.accountId === accountId);
    },
    clear(accountId) {
      return mutate((record) => {
        record.runs = record.runs.filter((run) => run.accountId !== accountId);
        record.friendBackups = record.friendBackups.filter((entry) => entry.accountId !== accountId);
      });
    },
  });
}

function csvCell(value) {
  const raw = String(value ?? '');
  // Keep spreadsheet apps from treating a cell as a formula.
  const safe = /^[=+\-@\t\r]/.test(raw) ? `'${raw}` : raw;
  return /[",\n\r]/.test(safe) ? `"${safe.replace(/"/g, '""')}"` : safe;
}

function toCsv(rows, columns) {
  const lines = [columns.map((column) => csvCell(column.label)).join(',')];
  for (const row of rows) lines.push(columns.map((column) => csvCell(column.value(row))).join(','));
  return `${lines.join('\r\n')}\r\n`;
}

function runsToCsv(runs) {
  const rows = runs.flatMap((run) => (run.results.length ? run.results : [{}]).map((result) => ({ run, result })));
  return toCsv(rows, [
    { label: 'Run', value: ({ run }) => run.id },
    { label: 'Kind', value: ({ run }) => run.kind },
    { label: 'Started', value: ({ run }) => (run.startedAt ? new Date(run.startedAt).toISOString() : '') },
    { label: 'Ended', value: ({ run }) => (run.endedAt ? new Date(run.endedAt).toISOString() : '') },
    { label: 'Why it ended', value: ({ run }) => run.reason },
    { label: 'Conversation', value: ({ result }) => result.name ?? '' },
    { label: 'Channel ID', value: ({ result }) => result.channelId ?? '' },
    { label: 'Result', value: ({ result }) => result.status ?? '' },
    { label: 'Deleted', value: ({ result }) => result.deleted ?? '' },
    { label: 'Already gone', value: ({ result }) => result.alreadyGone ?? '' },
    { label: 'Skipped', value: ({ result }) => result.skipped ?? '' },
    { label: 'Failed', value: ({ result }) => result.failed ?? '' },
    { label: 'Uncertain', value: ({ result }) => result.uncertain ?? '' },
    { label: 'Reactions removed', value: ({ result }) => result.reactions ?? '' },
    { label: 'After', value: ({ result }) => result.after ?? '' },
    { label: 'After result', value: ({ result }) => result.afterStatus ?? '' },
  ]);
}

function friendsToCsv(backup) {
  return toCsv(backup.friends, [
    { label: 'User ID', value: (friend) => friend.id },
    { label: 'Username', value: (friend) => friend.username },
    { label: 'Display name', value: (friend) => friend.globalName ?? '' },
  ]);
}

return Object.freeze({ HISTORY_VERSION, sanitizeRun, createHistoryLog, toCsv, runsToCsv, friendsToCsv });
})();
localModules["src/engine/planner.js"] = (() => {
const { hasKindFilter, messageInScope, compileRegex, searchBounds } = localModules["src/engine/filters.js"];
const { paced } = localModules["src/engine/requests.js"];
const { compareSnowflakes, isSnowflake } = localModules["src/engine/snowflake.js"];
// The dry run: counts what a run would do, using reads only.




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
async function countMyPinned({ client, pacer, channelId, meId, scope, now, signal, onWait }) {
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
async function countMyReactions({ client, pacer, channelId, meId, cap = 2000, signal, onWait }) {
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
async function planConversation({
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

function estimateRunMs(pacer, items, scope) {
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

return Object.freeze({ countMyPinned, countMyReactions, planConversation, estimateRunMs });
})();
localModules["src/engine/presets.js"] = (() => {

// Quick picks: one click sets the selection, what goes and what happens
// after. They only fill in the form: nothing runs until the user presses
// Delete and confirms it once. Starred people are never selected.

const DAY = 86_400_000;
const NOT_FRIENDS = new Set(['none', 'blocked', 'deleted', 'incoming', 'outgoing']);

// Each pick: { id, label, summary, group, select(c, ctx), scope?, after, extras?, needs? }
// needs: 'theirs' when the pick needs the other person's message count.
const QUICK_PICKS = Object.freeze([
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

function quickPick(id) {
  return QUICK_PICKS.find((pick) => pick.id === id) ?? null;
}

// Returns the IDs a pick selects, never including protected (starred) chats.
function applyQuickPick(pick, conversations, { isProtected = () => false, now = Date.now() } = {}) {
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
function exitPlanFor(conversation) {
  return {
    selected: [conversation.id],
    after: 'block-close',
    extras: { clearNote: true, clearNickname: true },
  };
}

return Object.freeze({ QUICK_PICKS, quickPick, applyQuickPick, exitPlanFor });
})();
localModules["src/engine/review.js"] = (() => {
const { isSnowflake } = localModules["src/engine/snowflake.js"];
// The review freezes a run: the account, the exact conversations, the scope and
// the after-actions. A run can only start from a review the user confirmed
// once, in the panel. Nothing here is ever stored as permission.


const AFTER_ACTIONS = Object.freeze({
  keep: { label: 'Keep the DM open', kinds: ['dm', 'group'] },
  close: { label: 'Close the DM', kinds: ['dm'] },
  'unfriend-close': { label: 'Unfriend, then close', kinds: ['dm'] },
  'block-close': { label: 'Block, then close', kinds: ['dm'] },
  'ignore-close': { label: 'Ignore, then close', kinds: ['dm'] },
  mute: { label: 'Mute instead of closing', kinds: ['dm', 'group'] },
  leave: { label: 'Leave the group', kinds: ['group'] },
  'leave-silent': { label: 'Leave the group silently', kinds: ['group'] },
});

const REVIEW_TTL_MS = 30 * 60_000;

// The after-action that applies to one conversation, after the row override.
function resolveAfterAction(item, fallback = 'keep') {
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

function formatCount(value) {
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

function reviewTotals(items) {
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
function confirmationFor() {
  return { required: false, phrase: null };
}

// plan: { accountId, accountName, tool, scope, defaultAfter, allowPartialAfter, items: [...] }
function createReview(plan, { now = Date.now(), ttlMs = REVIEW_TTL_MS, estimateMs = 0 } = {}) {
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
function authorizeRun(review, { accountId, now = Date.now() } = {}) {
  if (!review || review.version !== 1) throw new Error('review-required');
  if (now >= review.expiresAt) throw new Error('review-expired');
  if (accountId !== review.accountId) throw new Error('account-changed');
  return Object.freeze({ reviewId: review.id, accountId: review.accountId, grantedAt: now });
}

function grantMatches(grant, review) {
  return Boolean(grant && review && grant.reviewId === review.id && grant.accountId === review.accountId);
}

return Object.freeze({ AFTER_ACTIONS, REVIEW_TTL_MS, resolveAfterAction, formatCount, reviewTotals, confirmationFor, createReview, authorizeRun, grantMatches });
})();
localModules["src/engine/run-controller.js"] = (() => {
const { compileRegex, messageInScope, searchBounds } = localModules["src/engine/filters.js"];
const { AbortedError } = localModules["src/engine/pacer.js"];
const { paced } = localModules["src/engine/requests.js"];
const { grantMatches } = localModules["src/engine/review.js"];
const { compareSnowflakes } = localModules["src/engine/snowflake.js"];
// Runs one frozen review. It deletes only the user's own messages, verifies
// every reply, runs after-actions only after a verified wipe, and saves a
// checkpoint after each batch. It never solves a captcha or works around a
// block: it pauses and hands the step back to the user.






const CHECKPOINT_EVERY = 10;
const IDENTITY_EVERY = 50;
const VERIFY_ROUNDS = 3;
const VERIFY_PAGES = 2;

class StopRun extends Error {
  constructor(reason) {
    super(reason);
    this.name = 'StopRun';
    this.reason = reason;
  }
}

class SkipTask extends Error {
  constructor(reason = 'user-skip') {
    super(reason);
    this.name = 'SkipTask';
    this.reason = reason;
  }
}

function previousId(id) {
  const value = BigInt(id) - 1n;
  return value > 0n ? value.toString() : null;
}

function newTask(item) {
  return {
    channelId: item.channelId ?? null,
    userId: item.userId ?? null,
    status: 'pending',
    reason: null,
    deleted: 0,
    alreadyGone: 0,
    skipped: 0,
    failed: 0,
    uncertain: 0,
    reactions: 0,
    unpinned: 0,
    kept: 0,
    after: { status: 'pending', done: [] },
  };
}

const MAIN_STEPS = Object.freeze({
  keep: [],
  close: ['close'],
  'unfriend-close': ['unfriend', 'close'],
  'block-close': ['block', 'close'],
  'ignore-close': ['ignore', 'close'],
  mute: ['mute'],
  leave: ['leave'],
  'leave-silent': ['leave-silent'],
});

function afterSteps(item) {
  const steps = [];
  if (item.extras?.clearNote) steps.push('clear-note');
  if (item.extras?.clearNickname) steps.push('clear-nickname');
  if (item.action) steps.push(item.action);
  else steps.push(...(MAIN_STEPS[item.after] ?? []));
  return steps;
}

function createRunController({
  client,
  pacer,
  review,
  grant,
  verifyAccount,
  checkpoints = null,
  backup = null,
  onEvent = () => {},
  now = Date.now,
  resumeFrom = null,
  maxDeletes = Infinity,
} = {}) {
  if (!grantMatches(grant, review)) throw new Error('grant-required');
  if (client.readOnly) throw new Error('write-client-required');
  if (typeof verifyAccount !== 'function') throw new Error('identity-check-required');

  const me = review.accountId;
  const scope = review.scope;
  const tasks = review.items.map((item, index) => {
    const restored = resumeFrom?.tasks?.[index];
    return restored && restored.channelId === (item.channelId ?? null) ? { ...newTask(item), ...structuredClone(restored) } : newTask(item);
  });
  const state = {
    status: 'idle', reason: null, currentIndex: 0, startedAt: null, endedAt: null,
    waiting: null, pendingWrite: null,
  };
  const stopController = new AbortController();
  let taskController = null;
  let pausedFor = null;
  let resumeGate = null;
  let changesSinceCheckpoint = 0;
  let writesSinceIdentity = 0;

  function snapshot() {
    return {
      version: 1,
      review,
      status: state.status === 'idle' ? 'running' : state.status,
      reason: state.reason,
      currentIndex: state.currentIndex,
      tasks: structuredClone(tasks),
      pendingWrite: state.pendingWrite,
    };
  }

  function totals() {
    const sum = { deleted: 0, alreadyGone: 0, skipped: 0, failed: 0, uncertain: 0, reactions: 0, unpinned: 0, kept: 0 };
    for (const task of tasks) for (const key of Object.keys(sum)) sum[key] += task[key];
    return sum;
  }

  function emit(type, extra = {}) {
    onEvent({
      type,
      status: state.status,
      reason: state.reason,
      currentIndex: state.currentIndex,
      waiting: state.waiting,
      tasks: tasks.map((task) => ({ ...task, after: { ...task.after, done: [...task.after.done] } })),
      totals: totals(),
      pace: pacer.pacePerMinute(),
      ...extra,
    });
  }

  async function saveCheckpoint() {
    changesSinceCheckpoint = 0;
    if (!checkpoints) return;
    try {
      await checkpoints.save(snapshot());
    } catch {
      // A storage failure must not lose the run's honesty: pause it.
      throw new StopRun('storage-failed');
    }
  }

  function signalFor() {
    return taskController ? AbortSignal.any([stopController.signal, taskController.signal]) : stopController.signal;
  }

  async function gate() {
    while (pausedFor) {
      emit('paused');
      await resumeGate.promise;
    }
    if (stopController.signal.aborted) throw new StopRun(state.reason ?? 'user-stop');
    if (taskController?.signal.aborted) throw new SkipTask();
  }

  function pauseFor(reason) {
    if (pausedFor) return;
    pausedFor = reason;
    state.status = 'paused';
    state.reason = reason;
    let resolve;
    const promise = new Promise((done) => { resolve = done; });
    resumeGate = { promise, resolve };
  }

  async function ensureAccount() {
    let accountId = null;
    try {
      accountId = await verifyAccount();
    } catch {
      accountId = null;
    }
    if (accountId === null) throw new StopRun('signed-out');
    if (accountId !== me) throw new StopRun('account-changed');
    writesSinceIdentity = 0;
  }

  const onWait = (info) => {
    state.waiting = { ...info, until: now() + (info.ms ?? 0) };
    emit('waiting');
  };

  // One request with pacing; turns hard replies into pauses or stops.
  async function request(kind, call) {
    for (;;) {
      await gate();
      let outcome;
      try {
        outcome = await paced(pacer, kind, call, { signal: signalFor(), onWait });
      } catch (error) {
        // Any abort counts, whatever made it: a skip moves on, a stop stops.
        if (error instanceof AbortedError || error?.name === 'AbortedError' || error?.name === 'AbortError') {
          if (stopController.signal.aborted) throw new StopRun(state.reason ?? 'user-stop');
          throw new SkipTask();
        }
        throw error;
      }
      state.waiting = null;
      if (outcome.kind === 'signed-out') throw new StopRun('signed-out');
      if (outcome.kind === 'captcha' || outcome.kind === 'verification') {
        pauseFor(outcome.kind);
        emit('needs-user', { need: outcome.kind });
        continue;
      }
      return outcome;
    }
  }

  async function write(task, kind, call) {
    if (writesSinceIdentity >= IDENTITY_EVERY) await ensureAccount();
    state.pendingWrite = { taskIndex: state.currentIndex, kind };
    const outcome = await request(kind === 'after' ? 'relationship' : 'write', call);
    state.pendingWrite = null;
    writesSinceIdentity += 1;
    changesSinceCheckpoint += 1;
    if (changesSinceCheckpoint >= CHECKPOINT_EVERY) await saveCheckpoint();
    return outcome;
  }

  // Deletes one of the user's own messages and records the verified result.
  let deletesThisRun = 0;
  async function deleteOne(task, message, seen) {
    if (message.author?.id !== me) return;
    if (deletesThisRun >= maxDeletes) throw new StopRun('limit-reached');
    deletesThisRun += 1;
    const outcome = await write(task, 'message', () => client.deleteMessage(message.channel_id ?? task.channelId, message.id));
    switch (outcome.kind) {
      case 'ok': task.deleted += 1; seen.deleted.add(message.id); break;
      case 'unknown-message': task.alreadyGone += 1; seen.deleted.add(message.id); break;
      case 'system-message': task.skipped += 1; seen.kept.add(message.id); break;
      case 'network': case 'server': task.uncertain += 1; seen.failed.add(message.id); break;
      default: task.failed += 1; seen.failed.add(message.id);
    }
    emit('progress');
  }

  function classify(message, task, seen, regex) {
    if (message.author?.id !== me) return 'not-mine';
    if (seen.deleted.has(message.id) || seen.kept.has(message.id) || seen.failed.has(message.id)) return 'known';
    if (scope.range.mode === 'keep-last' && seen.recent.size < scope.range.keepLast) {
      seen.recent.add(message.id);
      seen.kept.add(message.id);
      task.kept += 1;
      return 'kept';
    }
    if (seen.recent.has(message.id)) return 'known';
    const verdict = messageInScope(message, scope, { regex, now: review.reviewedAt });
    if (!verdict.inScope) {
      seen.kept.add(message.id);
      task.kept += 1;
      return 'kept';
    }
    return 'delete';
  }

  // Pages the user's messages newest first and deletes the ones in scope.
  async function searchPass(task, seen, regex, { pageLimit = Infinity } = {}) {
    const bounds = searchBounds(scope, review.reviewedAt);
    let maxId = bounds.maxId;
    let attempted = 0;
    let pages = 0;
    for (;;) {
      if (pages >= pageLimit) break;
      const page = await request('search', () => client.searchChannel(task.channelId, { authorId: me, maxId, minId: bounds.minId }));
      pages += 1;
      if (page.kind === 'indexing') return { attempted, problem: 'indexing' };
      if (page.kind === 'forbidden' || page.kind === 'unknown-channel') return { attempted, problem: 'no-access' };
      if (page.kind !== 'ok') return { attempted, problem: 'search-failed' };
      const hits = page.messages;
      if (hits.length === 0) break;
      for (const message of hits) {
        if (classify(message, task, seen, regex) !== 'delete') continue;
        attempted += 1;
        await deleteOne(task, message, seen);
      }
      const oldest = hits.reduce((low, message) => (compareSnowflakes(message.id, low) < 0 ? message.id : low), hits[0].id);
      maxId = previousId(oldest);
      if (!maxId) break;
    }
    return { attempted, problem: null };
  }

  // Thorough mode and reactions: walk the whole history once.
  async function historyPass(task, seen, regex) {
    let before;
    for (;;) {
      const page = await request('read', () => client.history(task.channelId, { before, limit: 100 }));
      if (page.kind !== 'ok') return page.kind === 'forbidden' || page.kind === 'unknown-channel' ? 'no-access' : 'history-failed';
      const messages = Array.isArray(page.data) ? page.data : [];
      if (messages.length === 0) return null;
      for (const message of messages) {
        if (message.author?.id === me) {
          if (scope.thorough && scope.deleteMessages !== false && classify(message, task, seen, regex) === 'delete') {
            await deleteOne(task, message, seen);
          }
        } else if (scope.reactions) {
          for (const reaction of Array.isArray(message.reactions) ? message.reactions : []) {
            for (const burst of [false, true]) {
              if (!(burst ? reaction.me_burst : reaction.me)) continue;
              const outcome = await write(task, 'reaction', () => client.removeOwnReaction(task.channelId, message.id, reaction.emoji, { burst }));
              if (outcome.kind === 'ok') task.reactions += 1;
              else if (outcome.kind !== 'unknown-message' && outcome.kind !== 'not-found') task.failed += 1;
              emit('progress');
            }
          }
        }
      }
      before = messages[messages.length - 1].id;
      if (messages.length < 100) return null;
    }
  }

  async function unpinPass(task) {
    for (let round = 0; round < 10; round += 1) {
      const page = await request('read', () => client.pins(task.channelId));
      if (page.kind !== 'ok') return;
      const items = Array.isArray(page.data?.items) ? page.data.items : [];
      if (items.length === 0) return;
      let changed = 0;
      for (const item of items) {
        const outcome = await write(task, 'unpin', () => client.unpin(task.channelId, item.message.id));
        if (outcome.kind === 'ok') {
          task.unpinned += 1;
          changed += 1;
        } else if (outcome.kind !== 'unknown-message') task.failed += 1;
        emit('progress');
      }
      if (changed === 0) return;
    }
  }

  async function wipe(item, task) {
    const regex = scope.kinds?.regex ? compileRegex(scope.kinds.regex) : null;
    const seen = { deleted: new Set(), kept: new Set(), failed: new Set(), recent: new Set() };
    const deleting = scope.deleteMessages !== false;
    const first = deleting ? await searchPass(task, seen, regex) : { attempted: 0, problem: null };
    let problem = first.problem;
    let clean = !deleting;
    if (deleting && !problem) {
      for (let round = 0; round < VERIFY_ROUNDS; round += 1) {
        const check = await searchPass(task, seen, regex, { pageLimit: VERIFY_PAGES });
        if (check.problem) {
          problem = check.problem;
          break;
        }
        if (check.attempted === 0) {
          clean = true;
          break;
        }
      }
    }
    if (problem !== 'no-access' && (scope.thorough || scope.reactions)) {
      const historyProblem = await historyPass(task, seen, regex);
      if (historyProblem) problem ??= historyProblem;
    }
    if (problem !== 'no-access' && scope.unpin) await unpinPass(task);
    const verified = clean && !problem && task.failed === 0 && task.uncertain === 0;
    task.status = verified ? 'verified' : (problem === 'no-access' ? 'failed' : 'partial');
    task.reason = verified ? null : (problem ?? 'partial-wipe');
  }

  async function runStep(item, task, step) {
    const userId = item.userId;
    const channelId = item.channelId;
    const call = {
      'clear-note': () => client.clearNote(userId),
      'clear-nickname': () => client.clearFriendNickname(userId),
      unfriend: () => client.removeRelationship(userId),
      block: () => client.block(userId),
      unblock: () => client.removeRelationship(userId),
      ignore: () => client.ignore(userId),
      unignore: () => client.unignore(userId),
      'cancel-request': () => client.removeRelationship(userId),
      'decline-request': () => client.removeRelationship(userId),
      close: () => client.closeChannel(channelId, { silent: false }),
      leave: () => client.closeChannel(channelId, { silent: false }),
      'leave-silent': () => client.closeChannel(channelId, { silent: true }),
      mute: () => client.muteChannel(channelId),
      reopen: () => client.openDm(userId),
      refriend: () => client.sendFriendRequest(userId),
      'reject-request': () => client.rejectMessageRequests([channelId]),
      'mark-read': () => client.ackBulk([{ channelId, messageId: item.lastMessageId }]),
    }[step];
    if (!call) return { kind: 'other' };
    const channelSteps = ['close', 'leave', 'leave-silent', 'mute', 'reject-request', 'mark-read'];
    if (channelSteps.includes(step) && !channelId) return { kind: 'skipped' };
    if (step === 'mark-read' && !item.lastMessageId) return { kind: 'skipped' };
    if (!channelSteps.includes(step) && !userId) return { kind: 'skipped' };
    return write(task, 'after', call);
  }

  async function afterActions(item, task) {
    const steps = afterSteps(item);
    if (steps.length === 0) {
      task.after.status = 'done';
      return;
    }
    await ensureAccount();
    for (const step of steps) {
      if (task.after.done.includes(step)) continue;
      const outcome = await runStep(item, task, step);
      const settled = outcome.kind === 'ok'
        || (['close', 'leave', 'leave-silent'].includes(step) && outcome.kind === 'unknown-channel')
        || (['unfriend', 'unblock', 'cancel-request', 'decline-request'].includes(step) && (outcome.kind === 'not-found' || outcome.kind === 'unknown-user'));
      if (outcome.kind === 'skipped') {
        task.after.done.push(`${step} (skipped)`);
        continue;
      }
      if (settled) {
        task.after.done.push(step);
        emit('progress');
        continue;
      }
      task.after.status = 'failed';
      task.reason = task.reason ?? `after-${outcome.kind}`.slice(0, 40);
      emit('progress');
      return;
    }
    task.after.status = 'done';
  }

  async function runTask(index) {
    const item = review.items[index];
    const task = tasks[index];
    if (['verified', 'skipped', 'failed'].includes(task.status) && task.after.status !== 'pending') return;
    const wasVerified = task.status === 'verified';
    state.currentIndex = index;
    taskController = new AbortController();
    task.status = 'running';
    emit('task-start');
    try {
      await ensureAccount();
      const wipeNeeded = review.tool === 'dm-cleaner' && item.channelId && !item.action && !wasVerified;
      if (wipeNeeded && scope?.backup && backup) {
        const ok = await backup({ item, signal: signalFor() }).catch(() => false);
        if (!ok) {
          task.status = 'skipped';
          task.reason = 'backup-failed';
          task.after.status = 'skipped';
          return;
        }
      }
      if (wipeNeeded) await wipe(item, task);
      else task.status = 'verified';
      if (task.status === 'verified' || (task.status === 'partial' && review.allowPartialAfter)) {
        await afterActions(item, task);
      } else {
        task.after.status = afterSteps(item).length ? 'held' : 'done';
      }
    } catch (error) {
      if (error instanceof SkipTask) {
        task.status = 'skipped';
        task.reason = 'user-skip';
        if (task.after.status === 'pending') task.after.status = 'skipped';
        return;
      }
      throw error;
    } finally {
      taskController = null;
      state.pendingWrite = null;
      emit('task-end', { index });
    }
  }

  async function start() {
    if (state.status !== 'idle') throw new Error('run-already-started');
    state.status = 'running';
    state.startedAt = now();
    state.currentIndex = resumeFrom?.currentIndex ?? 0;
    emit('started');
    try {
      for (let index = state.currentIndex; index < tasks.length; index += 1) {
        await runTask(index);
        await saveCheckpoint();
        if (stopController.signal.aborted) throw new StopRun(state.reason ?? 'user-stop');
      }
      const allDone = tasks.every((task) => task.status === 'verified' && ['done'].includes(task.after.status));
      state.status = allDone ? 'completed' : 'partial';
      state.reason = allDone ? 'completed' : (state.reason && state.reason !== 'user-pause' ? state.reason : 'partial-wipe');
    } catch (error) {
      if (error instanceof StopRun) {
        state.status = 'stopped';
        state.reason = error.reason;
        const task = tasks[state.currentIndex];
        if (task && task.status === 'running') task.status = 'partial';
        if (task && state.pendingWrite) task.uncertain += 1;
      } else {
        state.status = 'stopped';
        state.reason = 'other';
      }
    } finally {
      state.endedAt = now();
      state.waiting = null;
      state.pendingWrite = null;
      if (checkpoints) {
        try {
          await checkpoints.save(snapshot());
        } catch {
          // Already reported through the run's reason when it mattered.
        }
      }
      emit('finished');
    }
    return summary();
  }

  function summary() {
    return {
      reviewId: review.id,
      status: state.status,
      reason: state.reason,
      startedAt: state.startedAt,
      endedAt: state.endedAt,
      totals: totals(),
      tasks: tasks.map((task, index) => ({
        ...task,
        name: review.items[index].name,
        kind: review.items[index].kind,
        after: review.items[index].action ?? review.items[index].after,
        afterStatus: task.after.status,
        afterDone: [...task.after.done],
      })),
    };
  }

  return Object.freeze({
    start,
    pause() {
      if (state.status !== 'running') return false;
      pauseFor('user-pause');
      emit('paused');
      return true;
    },
    resume() {
      if (!pausedFor) return false;
      pausedFor = null;
      state.status = 'running';
      state.reason = null;
      resumeGate?.resolve();
      emit('resumed');
      return true;
    },
    skipCurrent() {
      if (!taskController) return false;
      taskController.abort('user-skip');
      if (pausedFor) {
        pausedFor = null;
        state.status = 'running';
        resumeGate?.resolve();
      }
      return true;
    },
    stop() {
      if (['completed', 'partial', 'stopped'].includes(state.status)) return false;
      state.reason = 'user-stop';
      stopController.abort('user-stop');
      if (pausedFor) {
        pausedFor = null;
        resumeGate?.resolve();
      }
      return true;
    },
    state: () => ({ ...state, totals: totals() }),
    summary,
  });
}

return Object.freeze({ afterSteps, createRunController });
})();
localModules["src/engine/whitelist.js"] = (() => {
const { isSnowflake } = localModules["src/engine/snowflake.js"];
// Starred people and groups are never touched by any tool and can't be
// selected. The whitelist is kept per Discord account.


const VERSION = 1;
const MAX_ENTRIES = 5000;

function emptyRecord() {
  return { version: VERSION, accounts: {} };
}

function sanitizeWhitelistRecord(record) {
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
function createWhitelist({ storage, accountId, now = Date.now }) {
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
function resolvePastedPeople(text, knownUsers) {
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

return Object.freeze({ sanitizeWhitelistRecord, createWhitelist, resolvePastedPeople });
})();
localModules["src/ui/app.js"] = (() => {
const { createCheckpointStore } = localModules["src/engine/checkpoint-store.js"];
const { createDiscordClient } = localModules["src/engine/discord-client.js"];
const { createDiscovery } = localModules["src/engine/discovery.js"];
const { readPackageChannels } = localModules["src/engine/data-package.js"];
const { backupFileName, collectConversation, toBackupHtml, toBackupJson } = localModules["src/engine/exporter.js"];
const { describeScope, matchesConversationFilter, normalizeScope } = localModules["src/engine/filters.js"];
const { createHistoryLog, friendsToCsv, runsToCsv } = localModules["src/engine/history-log.js"];
const { createPacer, formatDuration } = localModules["src/engine/pacer.js"];
const { estimateRunMs, planConversation } = localModules["src/engine/planner.js"];
const { paced } = localModules["src/engine/requests.js"];
const { applyQuickPick, quickPick } = localModules["src/engine/presets.js"];
const { authorizeRun, createReview, resolveAfterAction } = localModules["src/engine/review.js"];
const { createRunController } = localModules["src/engine/run-controller.js"];
const { safeErrorText } = localModules["src/engine/redact.js"];
const { createWhitelist, resolvePastedPeople } = localModules["src/engine/whitelist.js"];
const { STORAGE_KEYS } = localModules["src/platform/tampermonkey.js"];
// The app layer: state, actions and wiring between the engine, storage and
// the panel. Views read state and call actions; only this file starts runs.

















const DEFAULT_SETTINGS = Object.freeze({
  speed: 'careful',
  theme: 'auto',
  notifications: true,
  defaultAfter: 'keep',
  skipPinned: true,
  shortcut: true,
  watch: false,
});

const DEFAULT_SCOPE = Object.freeze({
  deleteMessages: true, range: { mode: 'all' }, kinds: {}, skipPinned: true, reactions: false, unpin: false, backup: false, thorough: false,
});

const REASON_TEXT = Object.freeze({
  completed: 'Finished.',
  'partial-wipe': 'Finished, but some chats were not fully cleaned.',
  'user-stop': 'You stopped the run.',
  'user-pause': 'Paused.',
  'signed-out': 'Discord signed you out. Sign in again and reload the page.',
  'account-changed': 'The Discord account changed, so the run stopped.',
  captcha: 'Discord asked for a captcha.',
  verification: 'Discord asked you to verify your account.',
  'storage-failed': 'Tampermonkey storage failed, so the run stopped to keep its record honest.',
  indexing: 'Discord’s search had not indexed that chat yet.',
  'no-access': 'No access to that chat any more.',
  'backup-failed': 'The backup could not be saved, so that chat was skipped.',
  'review-required-after-restart': 'The page reloaded during a run.',
  other: 'The run stopped unexpectedly.',
});

function createApp({ platform, now = Date.now, sleep } = {}) {
  const listeners = new Set();
  const state = {
    phase: 'starting',
    error: null,
    account: null,
    settings: { ...DEFAULT_SETTINGS },
    conversations: [],
    progress: {},
    whitelist: { users: {}, channels: {}, size: 0 },
    selection: new Set(),
    lastClicked: null,
    filter: { statuses: [], quietMonths: 0, minMine: null, maxMine: null, onlyITalked: false },
    search: '',
    step: 'chats',
    scope: structuredClone(DEFAULT_SCOPE),
    scopeError: null,
    after: { default: 'keep', overrides: {}, extras: {}, allowPartial: false, clearNote: false, clearNickname: false },
    activePick: null,
    pickNote: null,
    dryRun: { status: 'idle', done: 0, total: 0, results: {}, error: null },
    review: null,
    // The one confirm before a run, as in Insta Toolbox: { tool, review }.
    confirm: null,
    run: null,
    summary: null,
    interrupted: null,
    history: [],
    friendBackups: [],
    status: { text: '', tone: 'info' },
    waitNote: null,
    view: 'cleaner',
    runTool: null,
    actions: { people: { step: 'pick', review: null, summary: null }, tidy: { step: 'pick', review: null, summary: null }, undo: { step: 'pick', review: null, summary: null } },
    notes: new Set(),
    mutuals: {},
    autoClean: {},
  };

  const pacerFor = (profile) => createPacer({ profile, now, ...(sleep ? { sleep } : {}) });
  const readClient = createDiscordClient({ fetch: platform.fetch, getToken: platform.getToken, readOnly: true });
  const readPacer = pacerFor('careful');
  const checkpoints = createCheckpointStore({ storage: platform.storage(STORAGE_KEYS.checkpoints), now });
  const history = createHistoryLog({ storage: platform.storage(STORAGE_KEYS.history), now });
  const title = platform.titleProgress();
  let discovery = null;
  let whitelist = null;
  let background = null;
  let dryAbort = null;
  let controller = null;
  let statusTimer = null;
  let autoTimer = null;

  function emit(reason) {
    for (const listener of listeners) {
      try {
        listener(state, reason);
      } catch (error) {
        // A view bug must not break the run.
        platform.doc?.defaultView?.console?.error?.('[Discord Toolbox] view error', error);
      }
    }
  }

  function setStatus(text, tone = 'info') {
    state.status = { text, tone };
    clearTimeout(statusTimer);
    if (text) statusTimer = setTimeout(() => { state.status = { text: '', tone: 'info' }; emit('status'); }, 12_000);
    emit('status');
  }

  function syncConversations() {
    state.conversations = discovery ? discovery.list() : [];
    state.progress = discovery ? discovery.progress() : {};
  }

  // ---- start-up ---------------------------------------------------------
  async function start() {
    const saved = await platform.get(STORAGE_KEYS.settings, null);
    if (saved && typeof saved === 'object') state.settings = { ...DEFAULT_SETTINGS, ...saved };
    state.after.default = state.settings.defaultAfter;
    state.scope.skipPinned = state.settings.skipPinned;
    const acknowledged = await platform.get(STORAGE_KEYS.firstRun, null);
    if (!acknowledged) {
      state.phase = 'first-run';
      emit('phase');
      return;
    }
    await boot();
  }

  async function acknowledgeFirstRun() {
    await platform.set(STORAGE_KEYS.firstRun, { acknowledgedAt: now(), version: 1 });
    await boot();
  }

  async function boot() {
    state.phase = 'loading';
    emit('phase');
    const me = await readClient.me();
    if (me.kind === 'signed-out' || !me.user) {
      state.phase = me.kind === 'signed-out' ? 'signed-out' : 'error';
      state.error = me.kind === 'signed-out' ? null : `Discord did not answer (${me.kind}).`;
      emit('phase');
      return;
    }
    state.account = me.user;
    whitelist = createWhitelist({ storage: platform.storage(STORAGE_KEYS.whitelist), accountId: me.user.id, now });
    state.whitelist = await whitelist.load();
    try {
      state.interrupted = await checkpoints.loadInterrupted(me.user.id);
    } catch {
      state.interrupted = null;
    }
    await refreshHistory();
    discovery = createDiscovery({
      client: readClient, pacer: readPacer, meId: me.user.id,
      onUpdate: () => { syncConversations(); emit('discovery'); },
      // Background waits show in the progress line, not the status line: the
      // status line came and went every few seconds, moving the whole list,
      // and wrote over messages the user needed to see.
      onWait: (info) => {
        if (info.reason === 'indexing') return;
        state.waitNote = { text: `Discord asked to slow down, waiting ${formatDuration(info.ms)}`, until: now() + (info.ms ?? 0) };
        emit('discovery');
      },
    });
    try {
      await discovery.loadOpen();
    } catch (error) {
      state.phase = error.outcome === 'signed-out' ? 'signed-out' : 'error';
      state.error = safeErrorText(error);
      emit('phase');
      return;
    }
    syncConversations();
    await loadAutoClean().catch(() => {});
    state.phase = 'ready';
    emit('phase');
    findInBackground();
    loadNotes().catch(() => {});
    clearInterval(autoTimer);
    setTimeout(() => runAutoCleanIfDue().catch(() => {}), 45_000);
    autoTimer = setInterval(() => runAutoCleanIfDue().catch(() => {}), 3_600_000);
  }

  function findInBackground() {
    background?.abort();
    background = new AbortController();
    const { signal } = background;
    (async () => {
      try {
        // Counting (search requests) runs beside the closed-chat search (DM
        // reads): they are paced apart, so counts show from the start instead
        // of after the whole friend list is checked. A last pass counts the
        // closed chats found meanwhile.
        await Promise.all([
          discovery.findClosedWithPeople({ signal }),
          discovery.countAll(undefined, { signal }),
        ]);
        await discovery.countAll(undefined, { signal });
      } catch (error) {
        if (error?.name !== 'AbortedError') setStatus(`Counting stopped: ${safeErrorText(error)}`, 'error');
      }
    })();
  }

  async function refreshHistory() {
    if (!state.account) return;
    state.history = await history.runs(state.account.id);
    state.friendBackups = await history.friendBackups(state.account.id);
  }

  // ---- finding --------------------------------------------------------------
  function isProtected(conversation) {
    return whitelist ? whitelist.protects(conversation) : false;
  }

  function visibleConversations() {
    const needle = state.search.trim().toLowerCase();
    const filter = { ...state.filter, nameContains: needle };
    return state.conversations.filter((conversation) => matchesConversationFilter(conversation, filter, now()));
  }

  async function scanAll() {
    if (!discovery) return;
    background?.abort();
    background = new AbortController();
    const { signal } = background;
    try {
      const result = await discovery.scanAllMyChats({ signal });
      setStatus(result.found ? `Found ${result.found} more chats you wrote in.` : 'No other chats found.', 'ok');
      await discovery.countAll(undefined, { signal });
      resumeCounting();
    } catch (error) {
      if (error?.name !== 'AbortedError') setStatus(`The search stopped: ${safeErrorText(error)}`, 'error');
    }
  }

  async function importPackage(file) {
    if (!discovery || !file) return;
    try {
      const channels = await readPackageChannels(file);
      const added = discovery.addFromPackage(channels);
      syncConversations();
      setStatus(`Read ${channels.length} chats from the data package. ${added} were new.`, 'ok');
      emit('discovery');
      findInBackground();
    } catch (error) {
      const text = {
        'package-not-zip': 'That file is not a zip. Choose the package.zip Discord sent you.',
        'package-no-messages': 'That zip has no messages folder. Choose your Discord data package.',
      }[error.message] ?? 'That file could not be read as a Discord data package.';
      setStatus(text, 'error');
    }
  }

  async function countTheirsForVisible() {
    if (!discovery) return;
    const ids = state.conversations.filter((c) => c.kind === 'dm' && c.counts.theirs === null).map((c) => c.id);
    background?.abort();
    background = new AbortController();
    const { signal } = background;
    try {
      for (const id of ids) await discovery.countTheirs(id, { signal });
      if (state.activePick) applyPick(state.activePick);
      resumeCounting();
    } catch (error) {
      if (error?.name !== 'AbortedError') setStatus(`Counting stopped: ${safeErrorText(error)}`, 'error');
    }
  }

  // ---- selection ------------------------------------------------------------
  function toggleSelect(id, { range = false } = {}) {
    const visible = visibleConversations();
    const target = state.conversations.find((c) => c.id === id);
    if (!target || isProtected(target)) return;
    const turnOn = !state.selection.has(id);
    if (range && state.lastClicked) {
      const ids = visible.map((c) => c.id);
      const a = ids.indexOf(state.lastClicked);
      const b = ids.indexOf(id);
      if (a >= 0 && b >= 0) {
        for (const conversation of visible.slice(Math.min(a, b), Math.max(a, b) + 1)) {
          if (isProtected(conversation)) continue;
          if (turnOn) state.selection.add(conversation.id); else state.selection.delete(conversation.id);
        }
      }
    } else if (turnOn) state.selection.add(id);
    else state.selection.delete(id);
    state.lastClicked = id;
    state.activePick = null;
    emit('selection');
  }

  function selectVisible(mode) {
    const visible = visibleConversations().filter((c) => !isProtected(c));
    if (mode === 'all') for (const c of visible) state.selection.add(c.id);
    if (mode === 'none') state.selection.clear();
    if (mode === 'invert') for (const c of visible) if (state.selection.has(c.id)) state.selection.delete(c.id); else state.selection.add(c.id);
    if (mode === 'everyone') {
      state.selection = new Set(state.conversations.filter((c) => !isProtected(c)).map((c) => c.id));
    }
    state.activePick = null;
    emit('selection');
  }

  async function toggleStar(id) {
    const conversation = state.conversations.find((c) => c.id === id);
    if (!conversation || !whitelist) return;
    const starred = await whitelist.toggle(conversation);
    if (starred) state.selection.delete(id);
    state.whitelist = whitelist.snapshot();
    emit('whitelist');
  }

  async function toggleStarUser(userId, label) {
    if (!whitelist) return;
    if (whitelist.isUserStarred(userId)) await whitelist.unstarUser(userId);
    else await whitelist.starUsers([{ id: userId, label }]);
    state.whitelist = whitelist.snapshot();
    for (const c of state.conversations) if (isProtected(c)) state.selection.delete(c.id);
    emit('whitelist');
  }

  // Exit plan for one person: wipe your side of the DM, clear the note and
  // nickname, block and close. Without a DM, it is a reviewed block.
  function exitPlan(userId) {
    const conversation = state.conversations.find((c) => c.kind === 'dm' && c.userId === userId);
    const row = peopleRows().find((entry) => entry.userId === userId);
    if (row?.protected) {
      setStatus('That person is starred, so the toolbox will not touch them.', 'error');
      return;
    }
    if (!conversation) {
      prepareActionReview('people', [{ userId, name: row?.name ?? 'This person', action: 'block' }]);
      return;
    }
    state.selection = new Set([conversation.id]);
    state.activePick = null;
    state.pickNote = { text: `Exit plan for ${conversation.name}: wipe your side, clear your note and nickname, block, close.`, needsTheirs: false };
    state.scope = { ...structuredClone(DEFAULT_SCOPE), skipPinned: false };
    state.after = { ...state.after, default: 'block-close', overrides: {}, clearNote: true, clearNickname: true };
    state.step = 'scope';
    api.openTab?.('cleaner');
    emit('step');
  }

  async function starPasted(text) {
    if (!whitelist) return { matched: 0, unknown: [] };
    const known = [];
    for (const relationship of discovery?.relationships().values() ?? []) if (relationship.user) known.push(relationship.user);
    for (const c of state.conversations) known.push(...c.recipients);
    const { matched, unknown } = resolvePastedPeople(text, known);
    const added = await whitelist.starUsers(matched);
    state.whitelist = whitelist.snapshot();
    for (const c of state.conversations) if (isProtected(c)) state.selection.delete(c.id);
    emit('whitelist');
    return { matched: added, unknown };
  }

  async function starAllFriends() {
    if (!whitelist || !discovery) return 0;
    const friends = [...discovery.relationships().values()].filter((r) => r.type === 1 && r.user)
      .map((r) => ({ id: r.id, label: r.user.globalName || r.user.username }));
    const added = await whitelist.starUsers(friends);
    state.whitelist = whitelist.snapshot();
    for (const c of state.conversations) if (isProtected(c)) state.selection.delete(c.id);
    emit('whitelist');
    return added;
  }

  async function unstar(kind, id) {
    if (!whitelist) return;
    if (kind === 'user') await whitelist.unstarUser(id); else await whitelist.unstarChannel(id);
    state.whitelist = whitelist.snapshot();
    emit('whitelist');
  }

  function applyPick(id) {
    const pick = quickPick(id);
    if (!pick) return;
    const result = applyQuickPick(pick, state.conversations, { isProtected, now: now() });
    state.selection = new Set(result.selected);
    state.activePick = id;
    state.scope = { ...structuredClone(DEFAULT_SCOPE), skipPinned: state.settings.skipPinned, ...structuredClone(pick.scope ?? {}) };
    state.scopeError = null;
    state.after = { ...state.after, default: pick.after, overrides: {} };
    const plural = (count, word) => `${count} ${word}${count === 1 ? '' : 's'}`;
    const parts = [`Picked ${plural(result.selected.length, 'chat')} for “${pick.label}”`];
    if (result.protectedCount) parts.push(`${plural(result.protectedCount, 'starred chat')} left out`);
    if (result.unknown) parts.push(`${plural(result.unknown, 'chat')} still need their side counted`);
    state.pickNote = { text: `${parts.join('. ')}.`, needsTheirs: result.unknown > 0 };
    emit('selection');
  }

  // ---- what goes / after ----------------------------------------------------
  function setScope(patch) {
    state.scope = { ...state.scope, ...patch };
    try {
      normalizeScope(state.scope);
      state.scopeError = null;
    } catch (error) {
      state.scopeError = error.message;
    }
    emit('scope');
  }

  function setAfter(patch) {
    state.after = { ...state.after, ...patch };
    emit('after');
  }

  function setOverride(id, action) {
    const overrides = { ...state.after.overrides };
    if (!action || action === 'default') delete overrides[id]; else overrides[id] = action;
    state.after = { ...state.after, overrides };
    emit('after');
  }

  function selectedConversations() {
    return state.conversations.filter((c) => state.selection.has(c.id) && !isProtected(c));
  }

  function setStep(step) {
    // Options can be set before ticking anything; only the dry run needs chats.
    if (step === 'review' && selectedConversations().length === 0) {
      setStatus('Tick at least one chat first.', 'error');
      return;
    }
    if ((step === 'after' || step === 'review') && state.scopeError) {
      setStatus(state.scopeError, 'error');
      return;
    }
    state.step = step;
    emit('step');
    if (step === 'review') startDryRun();
  }

  // ---- dry run and review ---------------------------------------------------
  // Background finding and counting continue after a dry run, a run or any
  // other read that paused them, never alongside it. The closed-chat search
  // skips people it already checked, so it picks up where it stopped.
  function resumeCounting() {
    if (!discovery || controller) return;
    findInBackground();
  }

  async function startDryRun() {
    dryAbort?.abort();
    background?.abort();
    dryAbort = new AbortController();
    const { signal } = dryAbort;
    let scope;
    try {
      scope = normalizeScope(state.scope);
    } catch (error) {
      setStatus(error.message, 'error');
      state.step = 'scope';
      emit('step');
      return;
    }
    const chats = selectedConversations();
    state.review = null;
    state.dryRun = { status: 'running', done: 0, total: chats.length, results: {}, error: null };
    emit('dry-run');
    const items = [];
    try {
      for (const conversation of chats) {
        const result = await planConversation({ client: readClient, pacer: readPacer, meId: state.account.id, conversation, scope, now: now(), signal });
        state.dryRun.results[conversation.id] = result;
        state.dryRun.done += 1;
        items.push({
          channelId: conversation.id,
          userId: conversation.userId,
          kind: conversation.kind,
          name: conversation.name,
          status: conversation.status,
          expected: { messages: result.messages, exact: result.exact, kept: result.kept, reactions: result.reactions },
          after: state.after.overrides[conversation.id] ?? state.after.default,
          extras: { clearNote: state.after.clearNote, clearNickname: state.after.clearNickname },
        });
        emit('dry-run');
      }
      const resolved = items.map((item) => ({ ...item, after: resolveAfterAction(item, state.after.default) }));
      const runPacer = pacerFor(state.settings.speed);
      state.review = createReview({
        accountId: state.account.id,
        accountName: state.account.globalName || state.account.username,
        tool: 'dm-cleaner',
        scope,
        defaultAfter: state.after.default,
        allowPartialAfter: state.after.allowPartial,
        items: resolved,
      }, { now: now(), estimateMs: estimateRunMs(runPacer, resolved, scope) });
      state.dryRun.status = 'done';
      await history.record({
        id: `dry-${state.review.id}`, accountId: state.account.id, tool: 'dm-cleaner', kind: 'dry-run',
        startedAt: state.review.reviewedAt, endedAt: now(), reason: 'reviewed', scope: describeScope(scope),
        reviewed: state.review.totals, totals: {}, results: [],
      }).catch(() => {});
      await refreshHistory();
    } catch (error) {
      if (error?.name === 'AbortedError') return;
      state.dryRun.status = 'failed';
      state.dryRun.error = error.outcome === 'captcha' ? 'Discord asked for a captcha. Do one action by hand in Discord, then try again.'
        : error.outcome === 'signed-out' ? 'Discord signed you out. Sign in again and reload.' : safeErrorText(error);
    }
    emit('dry-run');
    resumeCounting();
  }

  function canStart() {
    const review = state.review;
    if (!review || state.run || controller) return false;
    return now() < review.expiresAt;
  }

  // ---- Delete: one confirm, then the run ------------------------------------
  // The everyday path. It freezes the picked chats into a review straight
  // away, with the counts already found; chats not counted yet are counted as
  // the run goes. The dry run stays available as an extra look first.
  function askToDelete() {
    if (controller) {
      setStatus('Another run is going. Let it finish or stop it first.', 'error');
      return null;
    }
    const chats = selectedConversations();
    if (!chats.length) {
      setStatus('Tick at least one chat first.', 'error');
      return null;
    }
    let scope;
    try {
      scope = normalizeScope(state.scope);
    } catch (error) {
      setStatus(error.message, 'error');
      return null;
    }
    // Background counts are "all my messages": they only stand in for the
    // run's count when that is what goes.
    const plain = scope.deleteMessages !== false && scope.range.mode === 'all' && !Object.values(scope.kinds ?? {}).some(Boolean);
    const items = chats.map((conversation) => {
      const counted = plain && conversation.counts.state === 'counted';
      return {
        channelId: conversation.id,
        userId: conversation.userId,
        kind: conversation.kind,
        name: conversation.name,
        status: conversation.status,
        expected: { messages: counted ? conversation.counts.mine : 0, exact: false, known: counted || scope.deleteMessages === false, kept: 0, reactions: 0 },
        after: state.after.overrides[conversation.id] ?? state.after.default,
        extras: { clearNote: state.after.clearNote, clearNickname: state.after.clearNickname },
      };
    });
    const resolved = items.map((item) => ({ ...item, after: resolveAfterAction(item, state.after.default) }));
    let review;
    try {
      review = createReview({
        accountId: state.account.id,
        accountName: state.account.globalName || state.account.username,
        tool: 'dm-cleaner',
        scope,
        defaultAfter: state.after.default,
        allowPartialAfter: state.after.allowPartial,
        items: resolved,
      }, { now: now(), estimateMs: estimateRunMs(pacerFor(state.settings.speed), resolved, scope) });
    } catch {
      setStatus('Could not get the run ready. Nothing was changed.', 'error');
      return null;
    }
    state.confirm = { tool: 'dm-cleaner', review };
    emit('confirm');
    return review;
  }

  function cancelConfirm() {
    if (!state.confirm) return;
    state.confirm = null;
    emit('confirm');
  }

  function confirmRun() {
    const pending = state.confirm;
    if (!pending || controller) return null;
    state.confirm = null;
    if (now() >= pending.review.expiresAt) {
      setStatus(RUN_ERRORS['review-expired'], 'error');
      emit('confirm');
      return null;
    }
    if (pending.tool === 'dm-cleaner') {
      dryAbort?.abort();
      state.review = pending.review;
    } else {
      state.actions[pending.tool] = { step: 'pick', review: pending.review, summary: null };
    }
    emit('confirm');
    return runReview(pending.review, pending.tool);
  }

  // ---- runs: DM Cleaner, People, Tidy up, undo and auto-clean --------------------
  const RUN_ERRORS = {
    'review-expired': 'This was ready too long ago. Press it again. Nothing was changed.',
    'account-changed': 'The Discord account changed. Nothing was changed.',
  };
  const ACTION_WORDS = {
    unfriend: 'unfriend', block: 'block', unblock: 'unblock', ignore: 'ignore', unignore: 'unignore',
    'cancel-request': 'cancel request', 'decline-request': 'decline request', 'clear-note': 'clear note',
    'clear-nickname': 'remove nickname', close: 'close', leave: 'leave', 'leave-silent': 'leave silently',
    mute: 'mute', reopen: 'reopen', refriend: 'send friend request', 'reject-request': 'clear message request', 'mark-read': 'mark read',
  };
  let lastWatched = null;
  let activeReview = null;

  function describeActions(review) {
    const counts = {};
    for (const item of review.items) if (item.action) counts[item.action] = (counts[item.action] ?? 0) + 1;
    const parts = Object.entries(counts).map(([action, count]) => `${ACTION_WORDS[action] ?? action} ${count}`);
    return parts.length ? `${parts.join(', ')}.` : 'No changes.';
  }

  async function runReview(review, tool, { auto = false, maxDeletes = Infinity } = {}) {
    if (controller) {
      setStatus('Another run is going. Let it finish or stop it first.', 'error');
      return null;
    }
    let grant;
    try {
      const me = await readClient.me();
      grant = authorizeRun(review, { accountId: me.user?.id ?? null, now: now() });
    } catch (error) {
      setStatus(RUN_ERRORS[error.message] ?? 'The run could not start. Nothing was changed.', 'error');
      return null;
    }
    background?.abort();
    if (review.totals.unfriends > 0 && discovery) {
      const friends = [...discovery.relationships().values()].filter((r) => r.type === 1 && r.user)
        .map((r) => ({ id: r.id, username: r.user.username, globalName: r.user.globalName }));
      try {
        const saved = await history.saveFriendBackup(review.accountId, friends);
        platform.download(`discord-toolbox-friends-${new Date(now()).toISOString().slice(0, 10)}.csv`, friendsToCsv(saved), 'text/csv');
      } catch {
        setStatus('The friend list backup could not be saved. Nothing was changed.', 'error');
        return null;
      }
    }
    const writeClient = createDiscordClient({ fetch: platform.fetch, getToken: platform.getToken });
    const backup = review.scope?.backup ? async ({ item, signal }) => {
      const messages = await collectConversation({ client: readClient, pacer: readPacer, channelId: item.channelId, signal });
      const meta = { channelId: item.channelId, kind: item.kind, name: item.name };
      platform.download(backupFileName(meta, 'json', now()), toBackupJson(meta, messages, now()));
      platform.download(backupFileName(meta, 'html', now()), toBackupHtml(meta, messages, now()), 'text/html');
      return true;
    } : null;
    activeReview = review;
    state.runTool = tool;
    state.summary = null;
    state.run = { tool, auto, status: 'running', reason: null, currentIndex: 0, tasks: [], totals: {}, pace: 0, waiting: null, need: null, percent: 0, startedAt: now() };
    if (tool === 'dm-cleaner') state.step = 'run';
    else if (state.actions[tool]) state.actions[tool] = { ...state.actions[tool], step: 'run' };
    emit('step');
    controller = createRunController({
      client: writeClient,
      pacer: pacerFor(state.settings.speed),
      review,
      grant,
      checkpoints: auto ? null : checkpoints,
      backup,
      now,
      maxDeletes,
      verifyAccount: async () => (await readClient.me()).user?.id ?? null,
      onEvent: (event) => onRunEvent(event),
    });
    const summary = await controller.start();
    await finishRun(summary, review, tool, { auto });
    return summary;
  }

  function startRun() {
    if (!canStart()) return null;
    return runReview(state.review, 'dm-cleaner');
  }

  function onRunEvent(event) {
    const run = state.run;
    if (!run || !activeReview) return;
    Object.assign(run, {
      status: event.status, reason: event.reason, currentIndex: event.currentIndex, tasks: event.tasks,
      totals: event.totals, pace: event.pace, waiting: event.waiting,
    });
    if (event.type === 'needs-user') run.need = event.need;
    if (event.type === 'resumed') run.need = null;
    // By messages when every count is known, otherwise by chats.
    const messages = activeReview.totals.known ? activeReview.totals.messages : 0;
    const done = messages
      ? ((event.totals.deleted ?? 0) + (event.totals.alreadyGone ?? 0)) / messages
      : event.tasks.filter((task) => ['verified', 'partial', 'skipped', 'failed'].includes(task.status)).length / Math.max(1, event.tasks.length);
    run.percent = Math.min(99, Math.floor(done * 100));
    title.set(event.status === 'paused' ? 'paused' : `${run.percent}%`);
    if (run.auto) setStatus(`Auto-clean: ${formatCountText(event.totals.deleted ?? 0)} deleted so far.`);
    if (state.settings.watch && event.type === 'task-start' && run.tool === 'dm-cleaner') {
      const id = activeReview.items[event.currentIndex]?.channelId;
      if (id && id !== lastWatched) {
        lastWatched = id;
        platform.openChannel?.(id);
      }
    }
    emit('run');
  }

  const formatCountText = (value) => Math.max(0, Math.round(Number(value) || 0)).toLocaleString('en-US');

  async function finishRun(summary, review, tool, { auto }) {
    controller = null;
    activeReview = null;
    title.set('');
    state.summary = summary;
    state.run = { ...state.run, status: summary.status, reason: summary.reason, tasks: summary.tasks, totals: summary.totals };
    if (tool === 'dm-cleaner') state.step = 'summary';
    else if (state.actions[tool]) state.actions[tool] = { ...state.actions[tool], step: 'summary', summary };
    try {
      await history.record({
        id: `run-${review.id}-${summary.startedAt}`,
        accountId: review.accountId, tool: review.tool, kind: auto ? 'auto-clean' : 'run',
        startedAt: summary.startedAt, endedAt: summary.endedAt, reason: summary.reason,
        scope: review.scope ? describeScope(review.scope) : describeActions(review), reviewed: review.totals, totals: summary.totals,
        results: summary.tasks.map((task) => ({
          channelId: task.channelId, userId: task.userId, name: task.name, kind: task.kind, status: task.status, reason: task.reason,
          deleted: task.deleted, alreadyGone: task.alreadyGone, skipped: task.skipped, failed: task.failed, uncertain: task.uncertain,
          reactions: task.reactions, unpinned: task.unpinned, after: task.after, afterStatus: task.afterStatus, afterDone: task.afterDone,
        })),
      });
      await checkpoints.discard(review.id).catch(() => {});
    } catch {
      setStatus('The run finished, but History could not be saved.', 'error');
    }
    await refreshHistory();
    const doneCount = summary.tasks.filter((task) => task.status === 'verified' && task.afterStatus !== 'failed').length;
    const line = review.tool === 'dm-cleaner' || review.tool === 'auto-clean'
      ? `${REASON_TEXT[summary.reason] ?? 'Run ended.'} Deleted ${formatCountText(summary.totals.deleted)} messages.`
      : `${REASON_TEXT[summary.reason] ?? 'Run ended.'} ${doneCount} of ${summary.tasks.length} done.`;
    if (state.settings.notifications) platform.notify(auto ? 'Discord Toolbox auto-clean' : 'Discord Toolbox', line);
    if (auto) setStatus(`Auto-clean: ${line}`, summary.status === 'completed' ? 'ok' : 'error');
    if (tool !== 'dm-cleaner' && auto) {
      state.run = null;
      state.summary = null;
    }
    emit('step');
    if (discovery) {
      const refresh = tool === 'dm-cleaner' || auto
        ? discovery.countAll(review.items.map((item) => item.channelId).filter(Boolean))
        : discovery.loadOpen();
      refresh.then(() => { syncConversations(); emit('discovery'); resumeCounting(); }).catch(() => {});
    }
  }

  function backToChats() {
    state.step = 'chats';
    state.review = null;
    if (state.runTool === 'dm-cleaner') {
      state.summary = null;
      state.run = null;
    }
    state.confirm = null;
    state.selection.clear();
    state.activePick = null;
    state.pickNote = null;
    emit('step');
  }

  // People, Tidy up and undo: a reviewed list of per-item actions.
  function prepareActionReview(tool, items) {
    if (!state.account || items.length === 0) return;
    const pacer = pacerFor(state.settings.speed);
    try {
      const review = createReview({
        accountId: state.account.id,
        accountName: state.account.globalName || state.account.username,
        tool, scope: null, defaultAfter: 'keep',
        items: items.map((item) => ({
          channelId: item.channelId ?? null, userId: item.userId ?? null, kind: item.kind ?? 'dm', name: item.name,
          status: item.status ?? 'none', expected: { messages: 0 }, after: 'keep', action: item.action, lastMessageId: item.lastMessageId ?? null,
        })),
      }, { now: now(), estimateMs: pacer.estimateMs({ relationship: items.length }) });
      if (controller) {
        setStatus('Another run is going. Let it finish or stop it first.', 'error');
        return;
      }
      state.confirm = { tool, review };
      emit('confirm');
    } catch (error) {
      setStatus(error.message === 'review-duplicate' ? 'The same person or chat is listed twice.' : 'Could not build the review.', 'error');
    }
  }

  function closeActionFlow(tool) {
    state.actions[tool] = { step: 'pick', review: null, summary: null };
    if (state.runTool === tool && !controller) {
      state.run = null;
      state.summary = null;
    }
    emit('actions');
  }

  // Undo where Discord allows: unblock, unignore, reopen a closed DM. Taking
  // back an unfriend sends a friend request, so it is a reviewed action too.
  function undoItems(run) {
    const items = [];
    const seen = new Set();
    for (const result of run.results ?? []) {
      const done = result.afterDone ?? [];
      const key = result.userId ?? result.channelId;
      if (!key || seen.has(key)) continue;
      let action = null;
      if (done.includes('block')) action = 'unblock';
      else if (done.includes('ignore')) action = 'unignore';
      else if (done.includes('unfriend')) action = 'refriend';
      else if (done.includes('close') && result.kind === 'dm' && result.userId) action = 'reopen';
      if (!action || !result.userId) continue;
      seen.add(key);
      items.push({ userId: result.userId, name: result.name || 'Someone', action });
    }
    return items;
  }

  function prepareUndo(runId) {
    const run = state.history.find((entry) => entry.id === runId);
    const items = run ? undoItems(run) : [];
    if (!items.length) {
      setStatus('Nothing in that run can be undone. Leaving a group needs a new invite.', 'error');
      return;
    }
    prepareActionReview('undo', items);
  }

  // ---- People data ------------------------------------------------------------
  function peopleRows() {
    if (!discovery) return [];
    const byUser = new Map();
    for (const conversation of state.conversations) if (conversation.kind === 'dm' && conversation.userId) byUser.set(conversation.userId, conversation);
    return [...discovery.relationships().values()].map((relationship) => {
      const conversation = byUser.get(relationship.id) ?? null;
      const user = relationship.user;
      return {
        userId: relationship.id,
        name: user?.deleted ? 'Deleted account' : (user?.globalName || user?.username || 'Unknown user'),
        username: user?.username ?? '',
        type: relationship.type,
        ignored: relationship.ignored,
        nickname: relationship.nickname,
        since: relationship.since ? Date.parse(relationship.since) : null,
        hasNote: state.notes.has(relationship.id),
        conversation,
        lastActivityAt: conversation?.lastActivityAt ?? null,
        mine: conversation?.counts.mine ?? (conversation ? null : 0),
        mutuals: state.mutuals[relationship.id] ?? null,
        protected: whitelist ? whitelist.isUserStarred(relationship.id) : false,
      };
    });
  }

  async function loadNotes() {
    const result = await readClient.notes();
    if (result.kind === 'ok' && result.data && typeof result.data === 'object') {
      state.notes = new Set(Object.keys(result.data));
      emit('people');
    }
  }

  async function loadMutuals(userIds) {
    background?.abort();
    background = new AbortController();
    const { signal } = background;
    try {
      for (const userId of userIds) {
        if (state.mutuals[userId] !== undefined) continue;
        const result = await paced(readPacer, 'read', () => readClient.mutualServers(userId), { signal });
        state.mutuals[userId] = result.kind === 'ok' && Array.isArray(result.data?.mutual_guilds) ? result.data.mutual_guilds.length : null;
        emit('people');
      }
      resumeCounting();
    } catch (error) {
      if (error?.name !== 'AbortedError') setStatus(`Stopped reading mutual servers: ${safeErrorText(error)}`, 'error');
    }
  }

  // ---- rolling auto-clean -------------------------------------------------------
  async function loadAutoClean() {
    const record = (await platform.get(STORAGE_KEYS.autoClean, null)) ?? {};
    state.autoClean = record?.accounts?.[state.account.id]?.chats ?? {};
  }

  async function saveAutoClean() {
    const record = (await platform.get(STORAGE_KEYS.autoClean, null)) ?? {};
    const accounts = { ...(record.accounts ?? {}) };
    accounts[state.account.id] = { chats: state.autoClean };
    await platform.set(STORAGE_KEYS.autoClean, { version: 1, accounts });
  }

  async function setAutoClean(channelId, name, days) {
    const chats = { ...state.autoClean };
    if (!days) delete chats[channelId];
    else chats[channelId] = { name: String(name).slice(0, 120), days: Math.max(1, Math.min(3650, Math.round(days))), lastRunAt: chats[channelId]?.lastRunAt ?? 0 };
    state.autoClean = chats;
    await saveAutoClean();
    emit('settings');
  }

  async function runAutoCleanIfDue({ force = false } = {}) {
    if (controller || state.phase !== 'ready' || !state.account) return;
    const due = Object.entries(state.autoClean).filter(([, entry]) => force || now() - (entry.lastRunAt || 0) >= 86_400_000);
    if (!due.length) return;
    const items = [];
    for (const [channelId, entry] of due) {
      const conversation = state.conversations.find((c) => c.id === channelId);
      if (!conversation || isProtected(conversation)) continue;
      const scope = normalizeScope({ range: { mode: 'older-than', olderThanDays: entry.days }, skipPinned: true });
      try {
        const plan = await planConversation({ client: readClient, pacer: readPacer, meId: state.account.id, conversation, scope, now: now() });
        if (plan.messages > 0) {
          items.push({ channelId, userId: conversation.userId, kind: conversation.kind, name: conversation.name, status: conversation.status,
            expected: { messages: plan.messages, exact: plan.exact, kept: plan.kept, reactions: 0 }, after: 'keep', days: entry.days });
        }
      } catch {
        // Try again tomorrow.
      }
    }
    for (const [channelId] of due) state.autoClean[channelId] = { ...state.autoClean[channelId], lastRunAt: now() };
    await saveAutoClean();
    if (!items.length) return;
    // One run per distinct day count, so every chat keeps its own window.
    const groups = new Map();
    for (const item of items) groups.set(item.days, [...(groups.get(item.days) ?? []), item]);
    for (const [days, group] of groups) {
      const review = createReview({
        accountId: state.account.id, accountName: state.account.globalName || state.account.username, tool: 'auto-clean',
        scope: normalizeScope({ range: { mode: 'older-than', olderThanDays: days }, skipPinned: true }), defaultAfter: 'keep',
        items: group.map(({ days: ignored, ...item }) => item),
      }, { now: now() });
      await runReview(review, 'auto-clean', { auto: true, maxDeletes: 500 });
    }
  }

  async function discardInterrupted() {
    if (!state.interrupted) return;
    await checkpoints.discard(state.interrupted.review.id).catch(() => {});
    state.interrupted = null;
    emit('interrupted');
  }

  // Rebuilds the selection from the interrupted run's unfinished chats and
  // asks once again before anything runs.
  function reviewInterrupted() {
    const job = state.interrupted;
    if (!job) return;
    const unfinished = job.review.items.filter((item, index) => {
      const task = job.tasks[index];
      return !(task.status === 'verified' && ['done', 'skipped'].includes(task.after.status));
    });
    state.selection = new Set(unfinished.map((item) => item.channelId).filter(Boolean));
    if (job.review.scope) state.scope = { ...structuredClone(DEFAULT_SCOPE), ...structuredClone(job.review.scope) };
    state.after = { ...state.after, overrides: Object.fromEntries(unfinished.map((item) => [item.channelId, item.after])) };
    checkpoints.discard(job.review.id).catch(() => {});
    state.interrupted = null;
    state.step = 'chats';
    emit('step');
    askToDelete();
  }

  // ---- settings and history -----------------------------------------------------
  async function setSetting(key, value) {
    state.settings = { ...state.settings, [key]: value };
    await platform.set(STORAGE_KEYS.settings, state.settings);
    if (key === 'defaultAfter') state.after = { ...state.after, default: value };
    if (key === 'skipPinned') state.scope = { ...state.scope, skipPinned: value };
    emit('settings');
  }

  async function resetSettings() {
    state.settings = { ...DEFAULT_SETTINGS };
    await platform.set(STORAGE_KEYS.settings, state.settings);
    emit('settings');
  }

  function exportHistory(format) {
    const stamp = new Date(now()).toISOString().slice(0, 10);
    if (format === 'csv') platform.download(`discord-toolbox-history-${stamp}.csv`, runsToCsv(state.history), 'text/csv');
    else platform.download(`discord-toolbox-history-${stamp}.json`, JSON.stringify({ format: 'discord-toolbox-history', version: 1, runs: state.history }, null, 2));
  }

  function downloadFriendBackup(index = 0) {
    const backup = state.friendBackups[index];
    if (!backup) return;
    platform.download(`discord-toolbox-friends-${new Date(backup.savedAt).toISOString().slice(0, 10)}.csv`, friendsToCsv(backup), 'text/csv');
  }

  async function clearHistory() {
    if (!state.account) return;
    await history.clear(state.account.id);
    await refreshHistory();
    setStatus('History cleared.', 'ok');
    emit('history');
  }

  function setView(view) {
    state.view = view;
    emit('view');
  }

  const api = {
    state,
    subscribe(listener) {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    start,
    acknowledgeFirstRun,
    retry: boot,
    visibleConversations,
    selectedConversations,
    isProtected,
    setSearch(text) { state.search = text; emit('filter'); },
    setFilter(patch) { state.filter = { ...state.filter, ...patch }; emit('filter'); },
    toggleSelect,
    selectVisible,
    toggleStar,
    toggleStarUser,
    exitPlan,
    starPasted,
    starAllFriends,
    unstar,
    applyPick,
    countTheirsForVisible,
    scanAll,
    importPackage,
    setScope,
    setAfter,
    setOverride,
    setStep,
    startDryRun,
    canStart,
    startRun,
    askToDelete,
    confirmRun,
    cancelConfirm,
    prepareActionReview,
    closeActionFlow,
    peopleRows,
    undoItems,
    prepareUndo,
    loadMutuals,
    loadNotes,
    setAutoClean,
    runAutoCleanIfDue,
    isRunning: () => Boolean(controller),
    pause: () => controller?.pause(),
    resume: () => controller?.resume(),
    skip: () => controller?.skipCurrent(),
    stop: () => controller?.stop(),
    backToChats,
    discardInterrupted,
    reviewInterrupted,
    setSetting,
    resetSettings,
    exportHistory,
    downloadFriendBackup,
    clearHistory,
    setView,
    setStatus,
    describeScope: () => {
      try {
        return describeScope(normalizeScope(state.scope));
      } catch (error) {
        return error.message;
      }
    },
  };
  return api;
}

return Object.freeze({ DEFAULT_SETTINGS, REASON_TEXT, createApp });
})();
localModules["src/ui/dom.js"] = (() => {

// Tiny DOM helpers. Text always goes in through textContent, never HTML.

const SVG_NS = 'http://www.w3.org/2000/svg';

function h(doc, tag, props, ...children) {
  const element = doc.createElement(tag);
  applyProps(element, props);
  append(element, children);
  return element;
}

function applyProps(element, props) {
  if (!props) return;
  for (const [key, value] of Object.entries(props)) {
    if (value === undefined || value === null || value === false) continue;
    if (key === 'class') element.className = value;
    else if (key === 'text') element.textContent = String(value);
    else if (key === 'on') for (const [type, handler] of Object.entries(value)) element.addEventListener(type, handler);
    else if (key === 'dataset') Object.assign(element.dataset, value);
    else if (key === 'style') {
      for (const [name, entry] of Object.entries(value)) {
        if (name.startsWith('--')) element.style.setProperty(name, entry);
        else element.style[name] = entry;
      }
    }
    else if (key in element && typeof value !== 'string') element[key] = value;
    else element.setAttribute(key, value === true ? '' : String(value));
  }
}

function append(element, children) {
  for (const child of children.flat(Infinity)) {
    if (child === null || child === undefined || child === false) continue;
    element.append(typeof child === 'string' || typeof child === 'number' ? String(child) : child);
  }
  return element;
}

function replace(element, ...children) {
  element.replaceChildren();
  return append(element, children);
}

function setText(element, value) {
  const text = String(value ?? '');
  if (element && element.textContent !== text) element.textContent = text;
}

function svg(doc, attributes, ...children) {
  const element = doc.createElementNS(SVG_NS, 'svg');
  for (const [key, value] of Object.entries(attributes)) element.setAttribute(key, String(value));
  for (const child of children) element.append(child);
  return element;
}

function svgNode(doc, tag, attributes) {
  const element = doc.createElementNS(SVG_NS, tag);
  for (const [key, value] of Object.entries(attributes)) element.setAttribute(key, String(value));
  return element;
}

let uid = 0;
function nextId(prefix = 'dt') {
  uid += 1;
  return `${prefix}-${uid}`;
}

return Object.freeze({ h, append, replace, setText, svg, svgNode, nextId });
})();
localModules["src/ui/confirm-sheet.js"] = (() => {
const { h, replace } = localModules["src/ui/dom.js"];
const { describeScope } = localModules["src/engine/filters.js"];
const { formatDuration } = localModules["src/engine/pacer.js"];
const { formatCount } = localModules["src/engine/review.js"];
// The one confirm before anything changes, as in Insta Toolbox's "Unsend
// DMs?": what goes, where, what happens after and on which account. It sits
// over the panel, so nothing behind it can be clicked while it is open.





// The confirm button stays off for a moment after the sheet opens, so a
// double click on the button that opened it can't land on it.
const ARM_DELAY_MS = 700;

const plural = (count, one, many = `${one}s`) => `${formatCount(count)} ${count === 1 ? one : many}`;

const ACTION_TITLES = Object.freeze({
  unfriend: (n) => `Unfriend ${plural(n, 'person', 'people')}`,
  block: (n) => `Block ${plural(n, 'person', 'people')}`,
  unblock: (n) => `Unblock ${plural(n, 'person', 'people')}`,
  ignore: (n) => `Ignore ${plural(n, 'person', 'people')}`,
  unignore: (n) => `Stop ignoring ${plural(n, 'person', 'people')}`,
  'cancel-request': (n) => `Cancel ${plural(n, 'friend request')}`,
  'decline-request': (n) => `Decline ${plural(n, 'friend request')}`,
  'clear-note': (n) => `Clear ${plural(n, 'note')}`,
  'clear-nickname': (n) => `Remove ${plural(n, 'nickname')}`,
  close: (n) => `Close ${plural(n, 'DM')}`,
  leave: (n) => `Leave ${plural(n, 'group chat')}`,
  'leave-silent': (n) => `Leave ${plural(n, 'group chat')}`,
  mute: (n) => `Mute ${plural(n, 'chat')}`,
  reopen: (n) => `Reopen ${plural(n, 'DM')}`,
  refriend: (n) => `Send ${plural(n, 'friend request')}`,
  'reject-request': (n) => `Clear ${plural(n, 'message request')}`,
  'mark-read': (n) => `Mark ${plural(n, 'chat')} read`,
});
const RISKY = new Set(['unfriend', 'block', 'leave', 'leave-silent', 'refriend']);

// "Ada, Ben, Big Chat and 4 more"
function nameList(items, shown = 3) {
  const names = items.map((item) => item.name || 'Unknown');
  if (names.length <= shown) return names.length === 2 ? names.join(' and ') : names.join(', ');
  return `${names.slice(0, shown).join(', ')} and ${formatCount(names.length - shown)} more`;
}

function afterLine(totals) {
  return [
    totals.closes ? `${plural(totals.closes, 'chat')} closed` : null,
    totals.unfriends ? `${plural(totals.unfriends, 'person', 'people')} unfriended` : null,
    totals.blocks ? `${plural(totals.blocks, 'person', 'people')} blocked` : null,
    totals.ignores ? `${plural(totals.ignores, 'person', 'people')} ignored` : null,
    totals.leaves ? `${plural(totals.leaves, 'group')} left` : null,
    totals.mutes ? `${plural(totals.mutes, 'chat')} muted` : null,
  ].filter(Boolean).join(', ') || 'Nothing else';
}

// Words for the sheet. Pure, so it can be tested without a browser.
function confirmCopy(review) {
  const totals = review.totals;
  if (review.tool === 'dm-cleaner') {
    const deleting = review.scope?.deleteMessages !== false;
    const count = totals.known && totals.messages > 0 ? formatCount(totals.messages) : null;
    const notes = [deleting ? 'Deleted messages can’t be recovered. Their messages stay.' : 'Nothing is deleted.', 'Stop stays available while it runs.'];
    if (totals.unfriends) notes.push('Your friend list is saved and downloaded first.');
    if (review.scope?.backup) notes.push('A copy of each chat downloads before it is wiped.');
    return {
      title: deleting ? 'Delete your messages?' : 'Start this run?',
      facts: [
        [review.items.length === 1 ? 'Chat' : `Chats (${formatCount(review.items.length)})`, nameList(review.items)],
        ['What goes', review.scope ? describeScope(review.scope) : 'All my messages.'],
        ['My messages', !deleting ? 'None' : totals.known ? `about ${formatCount(totals.messages)}` : 'Counted as it goes'],
        ['Then', afterLine(totals)],
        totals.known && review.estimateMs > 60_000 ? ['Time', `about ${formatDuration(review.estimateMs)}`] : null,
        ['Account', review.accountName || 'This account'],
      ].filter(Boolean),
      notes,
      confirm: !deleting ? 'Start' : count ? `Delete ${count} messages` : 'Delete my messages',
      risky: deleting || Boolean(totals.unfriends || totals.blocks),
    };
  }
  const counts = {};
  for (const item of review.items) counts[item.action] = (counts[item.action] ?? 0) + 1;
  const actions = Object.keys(counts);
  const label = actions.length === 1 && ACTION_TITLES[actions[0]]
    ? ACTION_TITLES[actions[0]](review.items.length)
    : `Make ${plural(review.items.length, 'change')}`;
  const notes = [];
  if (counts.unfriend) notes.push('Your friend list is saved and downloaded first.');
  if (counts.block) notes.push('Blocking also removes them as a friend.');
  if (counts.leave || counts['leave-silent']) notes.push('Getting back into a group needs a new invite.');
  if (counts.refriend) notes.push('Nobody becomes your friend until they accept.');
  notes.push('Stop stays available while it runs.');
  return {
    title: `${label}?`,
    facts: [
      [review.items[0]?.channelId && !review.items[0]?.userId ? 'Chats' : 'Who', nameList(review.items)],
      review.estimateMs > 60_000 ? ['Time', `about ${formatDuration(review.estimateMs)}`] : null,
      ['Account', review.accountName || 'This account'],
    ].filter(Boolean),
    notes,
    confirm: label,
    risky: actions.some((action) => RISKY.has(action)),
  };
}

function createConfirmSheet({ doc, app }) {
  const element = h(doc, 'div', { class: 'scrim', hidden: true });
  let shownId = null;
  let parts = null;

  element.addEventListener('click', (event) => {
    if (event.target === element) app.cancelConfirm();
  });
  element.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      event.stopPropagation();
      app.cancelConfirm();
      return;
    }
    if (event.key !== 'Tab' || !parts) return;
    // Focus stays in the sheet while it is open.
    const stops = [parts.cancel, parts.go].filter((button) => !button.disabled);
    const index = stops.indexOf(element.getRootNode().activeElement);
    event.preventDefault();
    stops[(index + (event.shiftKey ? -1 : 1) + stops.length) % stops.length]?.focus();
  });

  function build(pending) {
    const copy = confirmCopy(pending.review);
    const titleId = 'dt-confirm-title';
    const cancel = h(doc, 'button', { class: 'btn', type: 'button', text: 'Cancel' });
    cancel.addEventListener('click', () => app.cancelConfirm());
    const go = h(doc, 'button', { class: `btn ${copy.risky ? 'danger' : 'primary'}`, type: 'button', text: copy.confirm, disabled: true });
    const armed = { value: false };
    go.addEventListener('click', () => { if (armed.value) app.confirmRun(); });
    doc.defaultView?.setTimeout(() => {
      armed.value = true;
      if (parts?.go === go) go.disabled = false;
    }, ARM_DELAY_MS);
    const sheet = h(doc, 'div', { class: 'sheet', role: 'alertdialog', 'aria-modal': 'true', 'aria-labelledby': titleId, 'aria-describedby': 'dt-confirm-notes' },
      h(doc, 'h2', { id: titleId, text: copy.title }),
      h(doc, 'dl', { class: 'sheet-facts' }, copy.facts.map(([label, value]) => h(doc, 'div', {}, h(doc, 'dt', { text: label }), h(doc, 'dd', { text: value })))),
      h(doc, 'p', { class: 'sheet-notes', id: 'dt-confirm-notes', text: copy.notes.join(' ') }),
      h(doc, 'div', { class: 'sheet-actions' }, cancel, go));
    replace(element, sheet);
    parts = { cancel, go };
    // Focus starts on Cancel: Enter never deletes by accident.
    cancel.focus();
  }

  return {
    element,
    update(state) {
      const pending = state.confirm;
      const id = pending ? `${pending.tool}:${pending.review.id}:${pending.review.reviewedAt}` : null;
      if (id === shownId) return;
      shownId = id;
      element.hidden = !pending;
      if (pending) build(pending);
      else {
        replace(element);
        parts = null;
      }
    },
  };
}

return Object.freeze({ ARM_DELAY_MS, nameList, afterLine, confirmCopy, createConfirmSheet });
})();
localModules["src/ui/icons.js"] = (() => {
const { svg, svgNode } = localModules["src/ui/dom.js"];
// One authored icon set: 24 px grid, 1.75 px round strokes.


const PATHS = Object.freeze({
  close: ['M6 6l12 12', 'M18 6L6 18'],
  chevronDown: ['M6 9l6 6 6-6'],
  chevronLeft: ['M15 6l-6 6 6 6'],
  chevronRight: ['M9 6l6 6-6 6'],
  search: ['M10.5 4a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13z', 'M15.5 15.5L20 20'],
  filter: ['M4 6h16', 'M7 12h10', 'M10 18h4'],
  star: ['M12 3.8l2.5 5.1 5.6.8-4 3.9.9 5.6-5-2.6-5 2.6.9-5.6-4-3.9 5.6-.8z'],
  grip: ['M9 6h.01', 'M15 6h.01', 'M9 12h.01', 'M15 12h.01', 'M9 18h.01', 'M15 18h.01'],
  pause: ['M8 5v14', 'M16 5v14'],
  play: ['M7 5l12 7-12 7z'],
  skip: ['M6 5l9 7-9 7z', 'M18 5v14'],
  stop: ['M6.5 6.5h11v11h-11z'],
  download: ['M12 4v11', 'M7 10l5 5 5-5', 'M5 20h14'],
  upload: ['M12 20V9', 'M7 14l5-5 5 5', 'M5 4h14'],
  refresh: ['M19 8a8 8 0 1 0 1 6', 'M20 4v5h-5'],
  check: ['M5 12.5l4.5 4.5L19 7.5'],
  sliders: ['M4 7h10', 'M18 7h2', 'M16 5v4', 'M4 17h4', 'M12 17h8', 'M10 15v4'],
  users: ['M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z', 'M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6', 'M16 4.5a3.5 3.5 0 0 1 0 6.5', 'M18 14.5c1.8.8 3 2.6 3 5.5'],
  undo: ['M9 7L4 12l5 5', 'M4 12h10a6 6 0 0 1 0 12h-2'],
  alert: ['M12 4l9 16H3z', 'M12 10v4', 'M12 17h.01'],
  info: ['M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z', 'M12 11v6', 'M12 7.5h.01'],
  resize: ['M20 14l-6 6', 'M20 8L8 20'],
  move: ['M12 3v18', 'M3 12h18', 'M12 3l-3 3', 'M12 3l3 3', 'M12 21l-3-3', 'M12 21l3-3', 'M3 12l3-3', 'M3 12l3 3', 'M21 12l-3-3', 'M21 12l-3 3'],
});

const ICON_NAMES = Object.freeze(Object.keys(PATHS));

function icon(doc, name, { size = 20, filled = false } = {}) {
  const paths = PATHS[name];
  if (!paths) throw new Error(`Unknown icon: ${name}`);
  const element = svg(doc, {
    viewBox: '0 0 24 24', width: size, height: size, fill: 'none', stroke: 'currentColor',
    'stroke-width': '1.75', 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'aria-hidden': 'true', focusable: 'false',
    class: `icon icon-${name}`,
  }, ...paths.map((d) => svgNode(doc, 'path', { d, ...(filled ? { fill: 'currentColor' } : {}) })));
  return element;
}

// The pixel-block "DT" mark: a 7 x 5 grid per letter, one gap column.
const D = ['111100', '100010', '100001', '100001', '100001', '100010', '111100'];
const T = ['11111', '00100', '00100', '00100', '00100', '00100', '00100'];

function markCells() {
  const cells = [];
  D.forEach((row, y) => [...row].forEach((on, x) => { if (on === '1') cells.push({ x, y, part: 'd' }); }));
  T.forEach((row, y) => [...row].forEach((on, x) => { if (on === '1') cells.push({ x: x + 7, y, part: 't' }); }));
  return cells;
}

// cell: CSS pixels per block (whole numbers keep the blocks crisp).
function logoMark(doc, { cell = 2 } = {}) {
  const element = svg(doc, {
    viewBox: '0 0 12 7', width: 12 * cell, height: 7 * cell, 'aria-hidden': 'true', focusable: 'false',
    class: 'mark', 'shape-rendering': 'crispEdges',
  });
  for (const block of markCells()) {
    element.append(svgNode(doc, 'rect', { x: block.x, y: block.y, width: 1, height: 1, class: `mark-${block.part}` }));
  }
  return element;
}

// The same mark as a data URI for the userscript @icon.
function markDataUri(background = '#17191c', d = '#52c2cb', t = '#eceef0') {
  const rects = markCells().map((cell) => `<rect x="${cell.x + 2}" y="${cell.y + 5}" width="1" height="1" fill="${cell.part === 'd' ? d : t}"/>`).join('');
  const body = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" shape-rendering="crispEdges"><rect width="16" height="16" rx="3" fill="${background}"/>${rects}</svg>`;
  return `data:image/svg+xml,${encodeURIComponent(body)}`;
}

return Object.freeze({ ICON_NAMES, icon, markCells, logoMark, markDataUri });
})();
localModules["src/ui/layout.js"] = (() => {

// Panel and launcher layout: where they sit, how big the panel is, and the
// look choices. Pure functions so they can be tested without a browser.

const INSET = 8;
const SNAP = 18;
const WIDTH = Object.freeze({ min: 340, max: 680 });
const HEIGHT = Object.freeze({ min: 360, max: 1200 });
const DOCK = Object.freeze({ right: 16, top: 48, bottom: 16 });

const LOOK_OPTIONS = Object.freeze({
  density: ['comfortable', 'compact'],
  accent: ['teal', 'ocean', 'rose', 'slate'],
  blur: ['none', 'soft', 'strong'],
  launcherSize: ['standard', 'large'],
});

const SIZE_PRESETS = Object.freeze({
  compact: { width: 360, height: 560 },
  standard: { width: 420, height: null },
  wide: { width: 540, height: null },
});

const DEFAULT_LOOK = Object.freeze({ density: 'comfortable', accent: 'teal', blur: 'soft', launcherSize: 'standard', opacity: 1 });

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
const point = (value) => (value && Number.isFinite(Number(value.x)) && Number.isFinite(Number(value.y))
  ? { x: Math.round(Number(value.x)), y: Math.round(Number(value.y)) } : null);

function normalizeLayout(saved = {}) {
  const source = saved && typeof saved === 'object' ? saved : {};
  const look = { ...DEFAULT_LOOK };
  for (const [key, options] of Object.entries(LOOK_OPTIONS)) {
    if (options.includes(source.look?.[key])) look[key] = source.look[key];
  }
  const opacity = Number(source.look?.opacity);
  look.opacity = Number.isFinite(opacity) ? Math.round(clamp(opacity, 0.7, 1) * 100) / 100 : 1;
  // Version 2 stores a height only when the user resized. Older layouts always
  // stored one, so theirs counts only when they say the user set it.
  const keepHeight = source.userHeight === true || (source.version === 2 && source.userHeight !== false);
  const rawHeight = source.height === null || source.height === undefined ? NaN : Number(source.height);
  const height = keepHeight && Number.isFinite(rawHeight) ? rawHeight : null;
  return {
    version: 2,
    open: source.open === true,
    width: Math.round(clamp(Number(source.width) || 420, WIDTH.min, WIDTH.max)),
    height: height === null ? null : Math.round(clamp(Number(height), HEIGHT.min, HEIGHT.max)),
    panel: point(source.panel),
    launcher: point(source.launcher),
    look,
  };
}

// The panel's width for this viewport.
function panelWidth(layout, viewport) {
  return Math.round(Math.min(layout.width, viewport.width - INSET * 2));
}

// Docked: the full height under Discord's title bar, or the user's height.
// Floating: the same, but never past the bottom of the window.
function panelHeight(layout, viewport, top = null) {
  const fit = viewport.height - DOCK.top - DOCK.bottom;
  let height = layout.height === null ? fit : Math.min(layout.height, viewport.height - INSET * 2);
  if (top !== null) height = Math.min(height, viewport.height - top - INSET);
  return Math.round(Math.max(Math.min(HEIGHT.min, viewport.height - INSET * 2), height));
}

// Keeps a box inside the viewport.
function constrain(position, size, viewport) {
  return {
    x: Math.round(clamp(position.x, INSET, Math.max(INSET, viewport.width - size.width - INSET))),
    y: Math.round(clamp(position.y, INSET, Math.max(INSET, viewport.height - Math.min(size.height, HEIGHT.min) - INSET))),
  };
}

// Pulls a box onto the nearest viewport edge when it ends close to one.
function snap(position, size, viewport) {
  let { x, y } = position;
  if (Math.abs(x - INSET) <= SNAP) x = INSET;
  if (Math.abs(viewport.width - INSET - (x + size.width)) <= SNAP) x = viewport.width - INSET - size.width;
  if (Math.abs(y - INSET) <= SNAP) y = INSET;
  if (Math.abs(y - DOCK.top) <= SNAP) y = DOCK.top;
  return { x: Math.round(x), y: Math.round(y) };
}

// The panel's box for this layout and viewport (docked when panel is null).
function panelBox(layout, viewport) {
  const width = panelWidth(layout, viewport);
  if (!layout.panel) {
    const height = panelHeight(layout, viewport);
    return { x: viewport.width - DOCK.right - width, y: DOCK.top, width, height, docked: true };
  }
  const provisional = { width, height: panelHeight(layout, viewport) };
  const position = constrain(layout.panel, provisional, viewport);
  return { ...position, width, height: panelHeight(layout, viewport, position.y), docked: false };
}

function applyPreset(layout, name) {
  const preset = SIZE_PRESETS[name];
  if (!preset) return layout;
  return { ...layout, width: preset.width, height: preset.height };
}

// The preset the layout's size matches, or null after a free resize.
function currentPreset(layout) {
  for (const [name, preset] of Object.entries(SIZE_PRESETS)) {
    if (layout.width === preset.width && layout.height === preset.height) return name;
  }
  return null;
}

// Back on the right at full height. The width the user chose is kept.
function dock(layout) {
  return { ...layout, panel: null, height: null };
}

return Object.freeze({ INSET, SNAP, WIDTH, HEIGHT, DOCK, LOOK_OPTIONS, SIZE_PRESETS, DEFAULT_LOOK, normalizeLayout, panelWidth, panelHeight, constrain, snap, panelBox, applyPreset, currentPreset, dock });
})();
localModules["src/ui/styles.js"] = (() => {

// The panel's stylesheet, scoped to its shadow root.

const PANEL_CSS = `
:host {
  all: initial;
  --dt-font: "Segoe UI Variable Text", "Segoe UI", system-ui, -apple-system, "Helvetica Neue", Arial, sans-serif;
  --dt-bg: #fbfbfa;
  --dt-raised: #ffffff;
  --dt-sunken: #f1f2f1;
  --dt-line: #dcdfe2;
  --dt-line-strong: #8a9199;
  --dt-text: #16181b;
  --dt-muted: #59606a;
  --dt-accent: #0d7480;
  --dt-accent-strong: #0a5e68;
  --dt-on-accent: #ffffff;
  --dt-accent-soft: #e2f1f2;
  --dt-danger: #b42d34;
  --dt-danger-fill: #b42d34;
  --dt-on-danger: #ffffff;
  --dt-danger-soft: #fbe9ea;
  --dt-warning: #865700;
  --dt-warning-soft: #fbf1dc;
  --dt-success: #1d7a45;
  --dt-success-soft: #e3f2e9;
  --dt-uncertain: #6b4fb8;
  --dt-uncertain-soft: #eee9fb;
  --dt-focus: #0d7480;
  --dt-shadow: 0 14px 36px rgba(18, 24, 30, .16), 0 2px 6px rgba(18, 24, 30, .08);
  --dt-selection: rgba(13, 116, 128, .22);
  --dt-r-sm: 6px;
  --dt-r-md: 8px;
  --dt-r-lg: 14px;
  --dt-ease: cubic-bezier(.2, .7, .3, 1);
  --dt-width: 420px;
  color-scheme: light;
}
:host([data-theme="dark"]) {
  --dt-bg: #17191c;
  --dt-raised: #1f2226;
  --dt-sunken: #121416;
  --dt-line: #30343a;
  --dt-line-strong: #6f767f;
  --dt-text: #eceef0;
  --dt-muted: #a6adb5;
  --dt-accent: #52c2cb;
  --dt-accent-strong: #79d4da;
  --dt-on-accent: #062a2e;
  --dt-accent-soft: #15363a;
  --dt-danger: #f08085;
  --dt-danger-fill: #c43c43;
  --dt-on-danger: #ffffff;
  --dt-danger-soft: #3a1c1e;
  --dt-warning: #e7b450;
  --dt-warning-soft: #352a12;
  --dt-success: #55c487;
  --dt-success-soft: #163126;
  --dt-uncertain: #b6a0f5;
  --dt-uncertain-soft: #2b2442;
  --dt-focus: #79d4da;
  --dt-shadow: 0 16px 40px rgba(0, 0, 0, .42), 0 2px 8px rgba(0, 0, 0, .3);
  --dt-selection: rgba(82, 194, 203, .3);
  color-scheme: dark;
}
* { box-sizing: border-box; }
.root { font: 400 14px/20px var(--dt-font); color: var(--dt-text); -webkit-font-smoothing: antialiased; }
::selection { background: var(--dt-selection); }
[hidden] { display: none !important; }
.num { font-variant-numeric: tabular-nums; }
.muted { color: var(--dt-muted); }
.small { font-size: 12px; line-height: 16px; }
.sr-only { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
:focus-visible { outline: 2px solid var(--dt-focus); outline-offset: 2px; }

/* Launcher */
.launcher {
  position: fixed; right: 16px; bottom: 96px; z-index: 2147482900;
  width: 48px; height: 48px; display: grid; place-items: center; padding: 0;
  border: 1px solid var(--dt-line); border-radius: 12px; background: var(--dt-bg); color: var(--dt-text);
  box-shadow: var(--dt-shadow); cursor: pointer; touch-action: none;
  transition: transform 120ms var(--dt-ease), border-color 120ms var(--dt-ease);
}
.launcher:hover { border-color: var(--dt-line-strong); }
.launcher:active { transform: scale(.96); }
.launcher[data-floating="true"] { right: auto; bottom: auto; left: var(--dt-launcher-x); top: var(--dt-launcher-y); }
.launcher .badge {
  position: absolute; top: -6px; right: -6px; min-width: 20px; height: 20px; padding: 0 6px; border-radius: 10px; display: grid; place-items: center;
  background: var(--dt-accent); color: var(--dt-on-accent); font: 600 11px/20px var(--dt-font);
}
.mark { flex: none; display: block; }
.mark .mark-d { fill: var(--dt-accent); }
.mark .mark-t { fill: currentColor; }

/* Panel */
.panel {
  position: fixed; z-index: 2147482901;
  left: var(--dt-panel-x, calc(100vw - 436px)); top: var(--dt-panel-y, 48px);
  width: var(--dt-panel-w, 420px); height: var(--dt-panel-h, calc(100dvh - 64px));
  display: flex; flex-direction: column; overflow: hidden;
  background: color-mix(in srgb, var(--dt-bg) var(--dt-alpha, 100%), transparent);
  border: 1px solid var(--dt-line); border-radius: var(--dt-r-lg); box-shadow: var(--dt-shadow);
  container-type: inline-size;
}
:host([data-blur="soft"]) .panel { backdrop-filter: blur(10px) saturate(.95); }
:host([data-blur="strong"]) .panel { backdrop-filter: blur(18px) saturate(.9); }
:host([data-interaction]) .panel, :host([data-interaction]) .launcher { user-select: none; transition: none; }
:host([data-interaction="move"]) .header, :host([data-interaction="move"]) .handle { cursor: grabbing; }
.panel.opening { animation: dt-in 180ms var(--dt-ease); }
@keyframes dt-in { from { opacity: 0; transform: translateY(-6px); } to { opacity: 1; transform: none; } }
.header {
  display: grid; grid-template-columns: 44px minmax(0, 1fr) 44px 44px; align-items: center; gap: 2px;
  min-height: 56px; padding: 0 4px; border-bottom: 1px solid var(--dt-line); cursor: grab; user-select: none; touch-action: none;
}
.brand { display: flex; align-items: center; gap: 10px; min-width: 0; padding-left: 2px; }
.brand-text { min-width: 0; }
.handle { cursor: grab; touch-action: none; }
.header h1 { margin: 0; font: 600 15px/20px var(--dt-font); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.header .account { display: block; font: 400 12px/16px var(--dt-font); color: var(--dt-muted); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.tabs { flex: none; display: flex; padding: 0 8px; border-bottom: 1px solid var(--dt-line); background: var(--dt-sunken); overflow-x: auto; scrollbar-width: none; }
.tabs::-webkit-scrollbar { display: none; }
.tab {
  flex: 1 0 auto; min-height: 44px; padding: 0 10px; border: 0; border-bottom: 2px solid transparent; background: transparent;
  color: var(--dt-muted); font: 600 13px/18px var(--dt-font); cursor: pointer; white-space: nowrap;
  transition: color 120ms var(--dt-ease), border-color 180ms var(--dt-ease);
}
.tab:hover { color: var(--dt-text); }
.tab[aria-selected="true"] { color: var(--dt-text); border-bottom-color: var(--dt-accent); background: var(--dt-bg); }
.tab:focus-visible { outline-offset: -3px; }
.status { min-height: 0; padding: 0 16px; font-size: 13px; line-height: 18px; color: var(--dt-muted); }
.status:not(:empty) { padding: 8px 16px; border-bottom: 1px solid var(--dt-line); }
.status[data-tone="error"] { color: var(--dt-danger); }
.status[data-tone="ok"] { color: var(--dt-success); }
.scroll { flex: 1 1 auto; overflow: auto; overscroll-behavior: contain; scrollbar-width: thin; scrollbar-color: var(--dt-line-strong) transparent; display: flex; flex-direction: column; }
.scroll > * { flex: 1 0 auto; }
.stage, .view.flush { display: flex; flex-direction: column; flex: 1 0 auto; }
.footer-bar { margin-top: auto; }
.seg-full { display: grid; grid-auto-flow: unset; grid-template-columns: repeat(4, minmax(0, 1fr)); }
.seg-full button { padding: 2px 4px; font-size: 12px; line-height: 14px; white-space: normal; text-wrap: balance; }
.seg-full .seg-count { display: inline-block; margin-left: 4px; }
.seg-full .seg-count { opacity: .8; }
.task-hint { margin-top: -2px; }
.view { padding: 16px; display: grid; gap: 12px; align-content: start; }
.view.flush { padding: 0; gap: 0; }
.view p:empty, .view ul:empty { display: none; }
.footer-bar { position: sticky; bottom: 0; z-index: 1; display: flex; flex-wrap: wrap; justify-content: flex-end; gap: 8px; align-items: center; padding: 12px 16px; border-top: 1px solid var(--dt-line); background: var(--dt-bg); }
.footer-bar .grow { flex: 1 1 0; min-width: 0; }
.footer-bar .reason { flex: 1 1 100%; font-size: 12px; line-height: 16px; color: var(--dt-muted); text-align: right; }
.credit { display: flex; justify-content: center; padding: 0 48px; border-top: 1px solid var(--dt-line); background: var(--dt-sunken); }
.credit a { display: inline-flex; align-items: center; min-height: 44px; color: var(--dt-muted); font-size: 12px; line-height: 16px; text-decoration: none; padding: 0 8px; border-radius: var(--dt-r-sm); }
.credit a:hover { color: var(--dt-text); text-decoration: underline; text-underline-offset: 3px; }
.resize { position: absolute; bottom: 0; width: 44px; height: 44px; border: 0; padding: 0; background: transparent; color: var(--dt-muted); display: grid; place-items: center; touch-action: none; }
.resize.start { left: 0; cursor: nesw-resize; }
.resize.end { right: 0; cursor: nwse-resize; }
.resize.end .icon { transform: scaleX(-1); }
.resize:hover { color: var(--dt-text); }

/* Accents (all hold 4.5:1 in both themes) */
:host([data-accent="ocean"]) { --dt-accent: #1f63a6; --dt-accent-strong: #184f86; --dt-accent-soft: #e3edf7; --dt-on-accent: #ffffff; --dt-focus: #1f63a6; --dt-selection: rgba(31, 99, 166, .22); }
:host([data-accent="rose"]) { --dt-accent: #ad3560; --dt-accent-strong: #8e2b4e; --dt-accent-soft: #f8e6ec; --dt-on-accent: #ffffff; --dt-focus: #ad3560; --dt-selection: rgba(173, 53, 96, .2); }
:host([data-accent="slate"]) { --dt-accent: #4a5563; --dt-accent-strong: #374151; --dt-accent-soft: #e8ebef; --dt-on-accent: #ffffff; --dt-focus: #4a5563; --dt-selection: rgba(74, 85, 99, .22); }
:host([data-theme="dark"][data-accent="ocean"]) { --dt-accent: #6fa9e6; --dt-accent-strong: #92bdec; --dt-accent-soft: #172a3d; --dt-on-accent: #0a2238; --dt-focus: #92bdec; --dt-selection: rgba(111, 169, 230, .3); }
:host([data-theme="dark"][data-accent="rose"]) { --dt-accent: #ef8aab; --dt-accent-strong: #f4a8c0; --dt-accent-soft: #3a1a26; --dt-on-accent: #3a0a1c; --dt-focus: #f4a8c0; --dt-selection: rgba(239, 138, 171, .28); }
:host([data-theme="dark"][data-accent="slate"]) { --dt-accent: #b4bdc8; --dt-accent-strong: #cfd6de; --dt-accent-soft: #262b31; --dt-on-accent: #14181d; --dt-focus: #cfd6de; --dt-selection: rgba(180, 189, 200, .28); }

/* Compact density trims padding, never targets (44 px stays). */
:host([data-density="compact"]) .header { min-height: 50px; }
:host([data-density="compact"]) .view { padding: 12px; gap: 12px; }
:host([data-density="compact"]) .view.tight { gap: 6px; padding: 10px 12px; }
:host([data-density="compact"]) .chat { min-height: 48px; padding-top: 2px; padding-bottom: 2px; }
:host([data-density="compact"]) .select-bar { padding-right: 12px; }
:host([data-density="compact"]) .plan-item { padding: 8px 16px; gap: 6px; }
:host([data-density="compact"]) .footer-bar { padding: 8px 12px; }
:host([data-density="compact"]) .steps { padding: 8px 12px 0; }

/* Large launcher */
:host([data-launcher-size="large"]) .launcher { width: 56px; height: 56px; border-radius: 14px; }
:host([data-launcher-size="large"]) .launcher .mark { width: 48px; height: 28px; }

/* Customize popover */
.popover {
  position: absolute; top: 60px; right: 8px; left: 8px; z-index: 3; max-height: calc(100% - 68px); overflow: auto;
  display: grid; gap: 14px; padding: 4px 16px 16px; border: 1px solid var(--dt-line); border-radius: var(--dt-r-md);
  background: var(--dt-raised); box-shadow: var(--dt-shadow);
}
.pop-head { display: flex; align-items: center; justify-content: space-between; min-height: 48px; margin-right: -12px; }
.pop-head h2 { font-size: 15px; line-height: 20px; }
.pop-field { display: grid; gap: 6px; }
.pop-field[data-muted="true"] .seg { opacity: .6; }
.pop-note { display: none; margin: 0; color: var(--dt-muted); font-size: 12px; line-height: 16px; }
.pop-field[data-muted="true"] .pop-note { display: block; }
.pop-label { font-size: 12px; line-height: 16px; font-weight: 600; color: var(--dt-muted); }
.pop-foot { display: grid; gap: 8px; justify-items: start; padding-top: 4px; border-top: 1px solid var(--dt-line); }
.pop-foot .hint { padding-top: 8px; }
.seg-fill { display: grid; grid-auto-flow: column; grid-auto-columns: minmax(0, 1fr); width: 100%; }
.seg-fill button { padding: 0 6px; white-space: normal; line-height: 15px; }
.swatches { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 6px; }
.swatch {
  display: flex; align-items: center; justify-content: center; gap: 6px; min-height: 44px; padding: 0 6px;
  border: 1px solid var(--dt-line-strong); border-radius: var(--dt-r-md); background: var(--dt-raised); color: var(--dt-text);
  font: 600 12px/16px var(--dt-font); cursor: pointer;
}
.swatch[aria-checked="true"] { border-color: var(--dt-text); box-shadow: inset 0 0 0 1px var(--dt-text); }
.btn.preset[aria-pressed="true"] { border-color: var(--dt-text); box-shadow: inset 0 0 0 1px var(--dt-text); }
.swatch-dot { width: 14px; height: 14px; border-radius: 50%; flex: none; }
.swatch[data-accent="teal"] .swatch-dot { background: #0d7480; }
.swatch[data-accent="ocean"] .swatch-dot { background: #1f63a6; }
.swatch[data-accent="rose"] .swatch-dot { background: #ad3560; }
.swatch[data-accent="slate"] .swatch-dot { background: #4a5563; }
:host([data-theme="dark"]) .swatch[data-accent="teal"] .swatch-dot { background: #52c2cb; }
:host([data-theme="dark"]) .swatch[data-accent="ocean"] .swatch-dot { background: #6fa9e6; }
:host([data-theme="dark"]) .swatch[data-accent="rose"] .swatch-dot { background: #ef8aab; }
:host([data-theme="dark"]) .swatch[data-accent="slate"] .swatch-dot { background: #b4bdc8; }
.range-row { display: grid; grid-template-columns: minmax(0, 1fr) 48px; align-items: center; gap: 10px; min-height: 44px; }
.range-row input { width: 100%; accent-color: var(--dt-accent); height: 44px; margin: 0; cursor: pointer; }
.range-row output { text-align: right; font-weight: 600; font-size: 13px; }

/* Type */
h2 { margin: 0; font: 600 16px/22px var(--dt-font); letter-spacing: -0.005em; }
h3 { margin: 0; font: 600 14px/20px var(--dt-font); }
p { margin: 0; }
.lede { color: var(--dt-muted); font-size: 13px; line-height: 18px; }
.stack { display: grid; gap: 8px; }
.stack-lg { display: grid; gap: 16px; }
.row-flex { display: flex; gap: 8px; align-items: center; flex-wrap: wrap; }

/* Controls */
.btn {
  display: inline-flex; align-items: center; justify-content: center; gap: 8px;
  min-height: 44px; padding: 0 16px; border: 1px solid var(--dt-line-strong); border-radius: var(--dt-r-md);
  background: var(--dt-raised); color: var(--dt-text); font: 600 14px/20px var(--dt-font); cursor: pointer; white-space: nowrap;
  transition: background 120ms var(--dt-ease), border-color 120ms var(--dt-ease), color 120ms var(--dt-ease);
}
.btn:hover { border-color: var(--dt-text); }
.btn.primary { background: var(--dt-accent); border-color: var(--dt-accent); color: var(--dt-on-accent); }
.btn.primary:hover { background: var(--dt-accent-strong); border-color: var(--dt-accent-strong); }
.btn.danger { background: var(--dt-danger-fill); border-color: var(--dt-danger-fill); color: var(--dt-on-danger); }
.btn.danger:hover { filter: brightness(1.08); }
.btn.quiet { background: transparent; border-color: transparent; color: var(--dt-muted); padding: 0 12px; }
.btn.quiet:hover { color: var(--dt-text); background: var(--dt-sunken); }
.btn.small { min-height: 44px; padding: 0 12px; font-size: 13px; }
.btn[disabled], .btn[aria-disabled="true"] { opacity: .45; cursor: not-allowed; filter: none; }
.icon-btn {
  display: inline-grid; place-items: center; width: 44px; height: 44px; padding: 0; border: 0; border-radius: var(--dt-r-md);
  background: transparent; color: var(--dt-muted); cursor: pointer;
}
.icon-btn:hover { color: var(--dt-text); background: var(--dt-sunken); }
.icon-btn[aria-pressed="true"] { color: var(--dt-accent); }
.input, select.input {
  min-height: 44px; width: 100%; padding: 0 12px; border: 1px solid var(--dt-line-strong); border-radius: var(--dt-r-sm);
  background: var(--dt-raised); color: var(--dt-text); font: 400 14px/20px var(--dt-font);
}
.input::placeholder { color: var(--dt-muted); }
.input:hover { border-color: var(--dt-text); }
.input[aria-invalid="true"] { border-color: var(--dt-danger); }
textarea.input { min-height: 88px; padding: 10px 12px; resize: vertical; }
.input.num-input { width: 96px; }
.search { position: relative; flex: 1 1 200px; }
.search .icon { position: absolute; left: 12px; top: 12px; color: var(--dt-muted); pointer-events: none; }
.search .input { padding-left: 40px; }
.check {
  display: grid; grid-template-columns: 20px minmax(0, 1fr); gap: 12px; align-items: center; min-height: 44px; cursor: pointer;
}
.check input, .radio input {
  appearance: none; margin: 0; width: 20px; height: 20px; border: 1.5px solid var(--dt-line-strong); border-radius: 5px;
  background: var(--dt-raised); display: grid; place-items: center; cursor: pointer;
}
.radio input { border-radius: 50%; }
.check input:checked, .radio input:checked { background: var(--dt-accent); border-color: var(--dt-accent); }
.check input:checked::after { content: ""; width: 10px; height: 5px; border: 2px solid var(--dt-on-accent); border-top: 0; border-right: 0; transform: translateY(-1px) rotate(-45deg); }
.radio input:checked::after { content: ""; width: 8px; height: 8px; border-radius: 50%; background: var(--dt-on-accent); }
.check input:disabled { opacity: .45; cursor: not-allowed; }
.radio { display: grid; grid-template-columns: 20px minmax(0, 1fr); gap: 12px; align-items: start; min-height: 44px; padding: 12px 0; cursor: pointer; }
.radio input { margin-top: 0; }
.hint { display: block; color: var(--dt-muted); font-size: 12px; line-height: 16px; margin-top: 2px; }
.field { display: grid; gap: 6px; }
.field label { font-weight: 600; font-size: 13px; line-height: 18px; }
fieldset { margin: 0; padding: 0; border: 0; min-width: 0; }
legend { padding: 0; font: 600 14px/20px var(--dt-font); margin-bottom: 4px; }
details.disclosure { border: 1px solid var(--dt-line); border-radius: var(--dt-r-md); background: var(--dt-raised); }
details.disclosure > summary {
  list-style: none; display: flex; align-items: center; justify-content: space-between; gap: 8px; min-height: 44px; padding: 0 12px;
  cursor: pointer; font-weight: 600; border-radius: var(--dt-r-md);
}
details.disclosure > summary::-webkit-details-marker { display: none; }
details.disclosure > summary .icon { transition: transform 180ms var(--dt-ease); color: var(--dt-muted); }
details.disclosure[open] > summary .icon { transform: rotate(180deg); }
details.disclosure > .body { padding: 4px 12px 12px; display: grid; gap: 4px; border-top: 1px solid var(--dt-line); }

/* Chats: the quiet tool row and its panels */
.view.tight { gap: 8px; padding: 12px 16px; }
.tool-row { display: flex; flex-wrap: wrap; gap: 0 2px; margin: -4px -10px -6px; }
.toggle {
  display: inline-flex; align-items: center; gap: 6px; min-height: 44px; padding: 0 10px; border: 0; border-radius: var(--dt-r-md);
  background: transparent; color: var(--dt-muted); font: 600 13px/18px var(--dt-font); cursor: pointer; white-space: nowrap;
  transition: color 120ms var(--dt-ease), background 120ms var(--dt-ease);
}
.toggle .icon { flex: none; }
.toggle:hover { color: var(--dt-text); background: var(--dt-sunken); }
.toggle[aria-expanded="true"] { color: var(--dt-text); background: var(--dt-accent-soft); }
.toggle[aria-expanded="true"] .icon { color: var(--dt-accent); }
.toggle-count { min-width: 18px; height: 18px; padding: 0 5px; border-radius: 9px; background: var(--dt-accent); color: var(--dt-on-accent); font-size: 11px; line-height: 18px; text-align: center; }
.panel-body { display: grid; gap: 4px; padding: 8px 12px 12px; border: 1px solid var(--dt-line); border-radius: var(--dt-r-md); background: var(--dt-raised); }
.panel-body .lede { padding: 4px 0 8px; }
.pick-group { margin: 8px 0 0; font-size: 12px; line-height: 16px; color: var(--dt-muted); font-weight: 600; }
.pick-option {
  display: grid; grid-template-columns: 18px minmax(0, 1fr); gap: 10px; align-items: start; width: 100%; min-height: 44px; padding: 10px 8px;
  margin: 0 -8px; width: calc(100% + 16px); border: 0; border-radius: var(--dt-r-sm); background: transparent; color: inherit; font: inherit; text-align: left; cursor: pointer;
}
.pick-option .icon { color: var(--dt-muted); margin-top: 1px; }
.pick-option strong { font-weight: 600; display: block; }
.pick-option:hover { background: var(--dt-sunken); }
.pick-option[aria-pressed="true"] { background: var(--dt-accent-soft); }
.pick-option[aria-pressed="true"] .icon { color: var(--dt-accent); }

/* Notices */
.notice { display: grid; grid-template-columns: 20px minmax(0, 1fr); gap: 10px; padding: 12px; border-radius: var(--dt-r-md); border: 1px solid var(--dt-line); background: var(--dt-sunken); font-size: 13px; line-height: 18px; }
.notice .icon { color: var(--dt-muted); }
.notice.warning { background: var(--dt-warning-soft); border-color: color-mix(in srgb, var(--dt-warning) 35%, transparent); }
.notice.warning .icon { color: var(--dt-warning); }
.notice.danger { background: var(--dt-danger-soft); border-color: color-mix(in srgb, var(--dt-danger) 35%, transparent); }
.notice.danger .icon { color: var(--dt-danger); }
.notice.ok { background: var(--dt-success-soft); border-color: color-mix(in srgb, var(--dt-success) 35%, transparent); }
.notice.ok .icon { color: var(--dt-success); }
.notice strong { font-weight: 600; }

/* Who to show */
.show-seg { display: flex; }
.show-seg button { flex: 1 1 auto; display: flex; align-items: center; justify-content: center; gap: 5px; padding: 0 8px; white-space: nowrap; }
.show-seg .seg-count { font-weight: 400; opacity: .85; }
.inline-note { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px; }
.inline-note .hint { margin: 0; flex: 1 1 180px; }

/* Action bar: how much goes, what happens after, Delete */
.action-bar { display: grid; gap: 8px; justify-content: stretch; }
.action-fields { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; }
.field { display: grid; gap: 4px; min-width: 0; }
.field-label { font-size: 12px; line-height: 16px; font-weight: 600; color: var(--dt-muted); }
.action-hint { margin: 0; font-size: 12px; line-height: 16px; color: var(--dt-muted); }
.action-buttons { display: flex; align-items: center; gap: 4px; margin-left: -12px; }
.action-buttons .grow { flex: 1 1 0; }
.btn.go { padding: 0 18px; }

/* Progress */
.progress { display: grid; gap: 6px; }
.bar { height: 6px; border-radius: 3px; background: var(--dt-line); overflow: hidden; }
.bar > span { display: block; height: 100%; width: 0; background: var(--dt-accent); border-radius: 3px; transition: width 240ms var(--dt-ease); }
.bar[data-indeterminate="true"] > span { width: 30%; animation: dt-slide 1.4s var(--dt-ease) infinite; }
@keyframes dt-slide { from { transform: translateX(-100%); } to { transform: translateX(340%); } }

/* Select bar + list: the select-all box lines up with the rows' boxes */
.select-bar {
  position: sticky; top: 0; z-index: 1; display: flex; align-items: center; gap: 8px; min-height: 44px; padding: 0 16px 0 8px;
  border-top: 1px solid var(--dt-line); border-bottom: 1px solid var(--dt-line); background: var(--dt-bg);
}
.select-all { display: flex; align-items: center; gap: 10px; min-height: 44px; min-width: 0; cursor: pointer; font-size: 13px; line-height: 18px; font-weight: 600; color: var(--dt-muted); }
.select-all:hover { color: var(--dt-text); }
.select-all .pick { display: grid; place-items: center; width: 44px; height: 44px; flex: none; }
.select-all input { appearance: none; margin: 0; width: 20px; height: 20px; border: 1.5px solid var(--dt-line-strong); border-radius: 5px; background: var(--dt-raised); display: grid; place-items: center; cursor: pointer; }
.select-all input:checked, .select-all input:indeterminate { background: var(--dt-accent); border-color: var(--dt-accent); }
.select-all input:checked::after { content: ""; width: 10px; height: 5px; border: 2px solid var(--dt-on-accent); border-top: 0; border-right: 0; transform: translateY(-1px) rotate(-45deg); }
.select-all input:indeterminate::after { content: ""; width: 10px; height: 2px; border-radius: 1px; background: var(--dt-on-accent); }
.select-all input:disabled { opacity: .35; cursor: not-allowed; }
.select-bar .count { margin-left: auto; font-size: 13px; line-height: 18px; color: var(--dt-muted); text-align: right; white-space: nowrap; }
.list { list-style: none; margin: 0; padding: 0; }
.chat {
  display: grid; grid-template-columns: 44px 32px minmax(0, 1fr) auto 44px; align-items: center; gap: 0 10px;
  min-height: 56px; padding: 2px 4px 2px 8px; border-bottom: 1px solid var(--dt-line);
}
.chat { cursor: pointer; }
.chat:hover { background: var(--dt-sunken); }
.chat[data-selected="true"] { background: var(--dt-accent-soft); }
.chat[data-protected="true"] .name { color: var(--dt-muted); }
.chat .pick { display: grid; place-items: center; width: 44px; height: 44px; cursor: pointer; }
.chat .pick input { appearance: none; margin: 0; width: 20px; height: 20px; border: 1.5px solid var(--dt-line-strong); border-radius: 5px; background: var(--dt-raised); display: grid; place-items: center; cursor: pointer; }
.chat .pick input:checked { background: var(--dt-accent); border-color: var(--dt-accent); }
.chat .pick input:checked::after { content: ""; width: 10px; height: 5px; border: 2px solid var(--dt-on-accent); border-top: 0; border-right: 0; transform: translateY(-1px) rotate(-45deg); }
.chat .pick input:disabled { opacity: .35; cursor: not-allowed; }
.avatar { width: 32px; height: 32px; border-radius: 50%; display: grid; place-items: center; font: 600 13px/1 var(--dt-font); color: #fff; background: var(--dt-avatar, var(--dt-accent)); overflow: hidden; }
.avatar img { width: 100%; height: 100%; object-fit: cover; }
.avatar.group { border-radius: 9px; }
.chat .main { min-width: 0; display: grid; gap: 2px; }
.chat .name { font-weight: 600; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.chat .meta { font-size: 12px; line-height: 16px; color: var(--dt-muted); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.chat .mine { text-align: right; font-size: 13px; line-height: 18px; }
.chat .mine strong { display: block; font-weight: 600; font-size: 14px; }
.tag { display: inline-flex; align-items: center; height: 18px; padding: 0 6px; border-radius: 4px; font-size: 11px; line-height: 16px; font-weight: 600; background: var(--dt-sunken); color: var(--dt-muted); border: 1px solid var(--dt-line); vertical-align: 1px; margin-right: 6px; }
.tag[data-status="blocked"] { color: var(--dt-danger); }
.tag[data-status="deleted"] { color: var(--dt-uncertain); }
.star { color: var(--dt-muted); }
.star[aria-pressed="true"] { color: var(--dt-warning); }
.empty { padding: 32px 16px; text-align: center; color: var(--dt-muted); display: grid; gap: 12px; justify-items: center; }

/* Pixel strip (signature) */
.strip { display: grid; grid-template-columns: repeat(24, 8px); gap: 2px; min-height: 8px; }
.strip i { display: block; width: 8px; height: 8px; border-radius: 2px; background: var(--dt-accent); transition: background 240ms var(--dt-ease), box-shadow 240ms var(--dt-ease); }
.strip i[data-s="kept"] { background: transparent; box-shadow: inset 0 0 0 1px var(--dt-line-strong); }
.strip i[data-s="done"] { background: transparent; box-shadow: inset 0 0 0 1px var(--dt-accent); }
.strip i[data-s="failed"] { background: var(--dt-danger); }
.strip i[data-s="uncertain"] { background: var(--dt-uncertain); }
.strip i[data-s="empty"] { background: var(--dt-line); }

/* Review + run */
.facts { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 1px; background: var(--dt-line); border: 1px solid var(--dt-line); border-radius: var(--dt-r-md); overflow: hidden; margin: 0; }
.facts div { background: var(--dt-raised); padding: 10px 12px; display: grid; gap: 2px; align-content: start; }
.facts div:last-child:nth-child(odd) { grid-column: 1 / -1; }
.facts dt { font-size: 12px; line-height: 16px; color: var(--dt-muted); }
.facts dd { margin: 0; font-weight: 600; font-size: 14px; line-height: 20px; font-variant-numeric: tabular-nums; }
.facts dd.danger { color: var(--dt-danger); }
.plan-item { display: grid; gap: 6px; padding: 10px 16px; border-bottom: 1px solid var(--dt-line); }
.plan-item .foot { display: flex; flex-wrap: wrap; align-items: baseline; gap: 2px 10px; }
.plan-item .top { display: flex; align-items: baseline; gap: 8px; }
.plan-item .top .name { font-weight: 600; flex: 1 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.plan-item .top .figure { font-size: 13px; color: var(--dt-muted); white-space: nowrap; }
.plan-item .after { font-size: 12px; line-height: 16px; color: var(--dt-muted); }
.plan-item[data-state="running"] { background: var(--dt-accent-soft); }
.plan-item select.input { min-height: 44px; width: auto; max-width: 100%; font-size: 13px; }
.result { font-size: 12px; font-weight: 600; }
.result[data-tone="ok"] { color: var(--dt-success); }
.result[data-tone="warn"] { color: var(--dt-warning); }
.result[data-tone="bad"] { color: var(--dt-danger); }
.result[data-tone="unsure"] { color: var(--dt-uncertain); }

/* The one confirm before a run */
.scrim {
  position: absolute; inset: 0; z-index: 5; display: grid; place-items: center; padding: 16px;
  background: rgba(10, 12, 14, .38); border-radius: inherit;
}
:host([data-theme="dark"]) .scrim { background: rgba(0, 0, 0, .5); }
.sheet {
  width: 100%; max-width: 400px; max-height: 100%; overflow: auto; display: grid; gap: 14px; padding: 20px;
  border: 1px solid var(--dt-line); border-radius: 12px; background: var(--dt-raised); box-shadow: var(--dt-shadow);
  animation: dt-sheet 160ms var(--dt-ease);
}
@keyframes dt-sheet { from { opacity: 0; transform: translateY(8px) scale(.985); } to { opacity: 1; transform: none; } }
.sheet h2 { font-size: 17px; line-height: 22px; }
.sheet-facts { display: grid; gap: 8px; margin: 0; }
.sheet-facts div { display: grid; grid-template-columns: 92px minmax(0, 1fr); gap: 12px; }
.sheet-facts dt { color: var(--dt-muted); font-size: 13px; line-height: 18px; }
.sheet-facts dd { margin: 0; font-size: 13px; line-height: 18px; font-weight: 600; overflow-wrap: anywhere; }
.sheet-notes { font-size: 13px; line-height: 18px; color: var(--dt-muted); }
.sheet-actions { display: flex; flex-wrap: wrap; justify-content: flex-end; gap: 8px; padding-top: 2px; }
.run-head { display: grid; gap: 10px; padding: 16px 16px 12px; border-bottom: 1px solid var(--dt-line); }
.run-line { display: flex; flex-wrap: wrap; gap: 4px 16px; font-size: 13px; line-height: 18px; color: var(--dt-muted); }
.run-line strong { color: var(--dt-text); font-weight: 600; }
.run-line .bad { color: var(--dt-danger); }
.after-list { padding: 12px 16px; }
.run-controls { display: flex; flex-wrap: wrap; gap: 8px; }
.kv { display: flex; justify-content: space-between; gap: 12px; font-size: 13px; line-height: 18px; color: var(--dt-muted); }
.kv strong { color: var(--dt-text); font-weight: 600; }
.legend { display: flex; flex-wrap: wrap; gap: 4px 14px; font-size: 12px; line-height: 16px; color: var(--dt-muted); }
.legend span { display: inline-flex; align-items: center; gap: 6px; }
.legend i { width: 8px; height: 8px; border-radius: 2px; display: inline-block; background: var(--dt-accent); }
.legend i[data-s="done"] { background: transparent; box-shadow: inset 0 0 0 1px var(--dt-accent); }
.legend i[data-s="kept"] { background: transparent; box-shadow: inset 0 0 0 1px var(--dt-line-strong); }
.legend i[data-s="failed"] { background: var(--dt-danger); }
.legend i[data-s="uncertain"] { background: var(--dt-uncertain); }

/* First run */
.first-run { padding: 20px 16px; display: grid; gap: 16px; }
.first-run ul { margin: 0; padding: 0; list-style: none; display: grid; gap: 12px; }
.first-run li { display: grid; grid-template-columns: 20px minmax(0, 1fr); gap: 10px; font-size: 14px; line-height: 20px; }
.first-run li .icon { color: var(--dt-accent); margin-top: 0; }
.first-run li.risk .icon { color: var(--dt-danger); }

/* Settings + history */
.section { display: grid; gap: 8px; padding-bottom: 16px; border-bottom: 1px solid var(--dt-line); }
.section:last-child { border-bottom: 0; padding-bottom: 0; }
.seg { display: inline-grid; grid-auto-flow: column; border: 1px solid var(--dt-line-strong); border-radius: var(--dt-r-md); overflow: hidden; }
.seg button { min-height: 44px; padding: 0 14px; border: 0; background: var(--dt-raised); color: var(--dt-muted); font: 600 13px/18px var(--dt-font); cursor: pointer; }
.seg button + button { border-left: 1px solid var(--dt-line-strong); }
.seg button[aria-checked="true"] { background: var(--dt-accent); color: var(--dt-on-accent); }
.log { list-style: none; margin: 0; padding: 0; }
.log li { padding: 12px 16px; border-bottom: 1px solid var(--dt-line); display: grid; gap: 4px; }
.log .when { font-size: 12px; color: var(--dt-muted); }

@container (max-width: 400px) {
  .seg-full .seg-count, .show-seg .seg-count { display: none; }
  .tab { padding: 0 6px; }
  .options .label { display: none; }
}
@container (max-width: 380px) {
  .chat { grid-template-columns: 44px minmax(0, 1fr) auto 44px; }
  .chat .avatar { display: none; }
  .tab { font-size: 12px; }
  .sheet { padding: 16px; }
  .sheet-facts div { grid-template-columns: minmax(0, 1fr); gap: 0; }
  .facts { grid-template-columns: minmax(0, 1fr); }
  .strip { grid-template-columns: repeat(24, 7px); gap: 2px; }
  .strip i { width: 7px; height: 7px; }
}
@media (max-width: 600px) {
  .panel { left: 0; right: 0; top: auto; bottom: 0; width: 100vw; height: min(82dvh, 760px); border-radius: var(--dt-r-lg) var(--dt-r-lg) 0 0; border-bottom: 0; }
  .handle { display: none; }
  .header { grid-template-columns: minmax(0, 1fr) 44px 44px; padding-left: 12px; }
  .header { cursor: default; }
  .resize { display: none; }
}
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { animation-duration: 1ms !important; animation-iteration-count: 1 !important; transition-duration: 1ms !important; }
}
@media (forced-colors: active) {
  .panel, .launcher, .btn, .input, .chat, details.disclosure { border: 1px solid CanvasText; }
  .strip i, .legend i { forced-color-adjust: none; }
  .tab[aria-selected="true"] { border-bottom-color: Highlight; }
  :focus-visible { outline-color: Highlight; }
}
`;

return Object.freeze({ PANEL_CSS });
})();
localModules["src/ui/shell.js"] = (() => {
const { createConfirmSheet } = localModules["src/ui/confirm-sheet.js"];
const { h, replace, setText } = localModules["src/ui/dom.js"];
const { icon, logoMark } = localModules["src/ui/icons.js"];
const { applyPreset, constrain, currentPreset, DEFAULT_LOOK, dock, HEIGHT, INSET, LOOK_OPTIONS, normalizeLayout, panelBox, snap, WIDTH } = localModules["src/ui/layout.js"];
const { PANEL_CSS } = localModules["src/ui/styles.js"];
// The floating toolbox: launcher, panel, top tabs, status line and credit.
// Everything lives in one shadow root so Discord's styles never reach it.
// Drag and resize follow Insta Toolbox: window-level pointer tracking, a
// visible move handle, both bottom corners resize, and everything works with
// the keyboard too.






const ROOT_ID = 'discord-toolbox-root';
const TABS = Object.freeze([
  { id: 'cleaner', label: 'DM Cleaner' },
  { id: 'people', label: 'People' },
  { id: 'tidy', label: 'Tidy up' },
  { id: 'history', label: 'History' },
  { id: 'settings', label: 'Settings' },
]);

const ACCENT_NAMES = Object.freeze({ teal: 'Teal', ocean: 'Ocean', rose: 'Rose', slate: 'Slate' });
const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

function createShell({ doc, app, platform, views, layout: savedLayout = {}, saveLayout = () => {} }) {
  const win = doc.defaultView;
  const host = h(doc, 'div', { id: ROOT_ID });
  const shadow = host.attachShadow({ mode: 'open' });
  let layout = normalizeLayout(savedLayout);
  const viewport = () => ({ width: win.innerWidth, height: win.innerHeight });
  const narrow = () => win.innerWidth <= 600;

  // ---- markup -----------------------------------------------------------------
  const badge = h(doc, 'span', { class: 'badge num', 'aria-hidden': 'true', hidden: true });
  const launcher = h(doc, 'button', {
    class: 'launcher', type: 'button', 'aria-label': 'Open Discord Toolbox. Arrow keys move it.', 'aria-expanded': 'false',
    title: 'Discord Toolbox (Alt+Shift+D). Drag to move.',
  }, logoMark(doc, { cell: 3 }), badge);

  const accountLine = h(doc, 'span', { class: 'account' });
  const moveHandle = h(doc, 'button', {
    class: 'icon-btn handle', type: 'button', 'aria-label': 'Move the panel. Arrow keys move it; Shift moves further.',
    title: 'Drag to move. Double-click the header to dock it again.',
  }, icon(doc, 'move', { size: 18 }));
  const customizeButton = h(doc, 'button', {
    class: 'icon-btn', type: 'button', 'aria-label': 'Customize the panel', 'aria-haspopup': 'dialog', 'aria-expanded': 'false',
    title: 'Customize: theme, size, accent, opacity',
  }, icon(doc, 'sliders', { size: 18 }));
  const collapse = h(doc, 'button', { class: 'icon-btn', type: 'button', 'aria-label': 'Collapse Discord Toolbox', title: 'Collapse (Alt+Shift+D)' }, icon(doc, 'chevronDown'));
  const header = h(doc, 'header', { class: 'header' },
    moveHandle,
    h(doc, 'div', { class: 'brand' }, logoMark(doc, { cell: 2 }), h(doc, 'div', { class: 'brand-text' }, h(doc, 'h1', { text: 'Discord Toolbox' }), accountLine)),
    customizeButton, collapse);

  const tabButtons = TABS.map((tab, index) => h(doc, 'button', {
    class: 'tab', type: 'button', role: 'tab', id: `dt-tab-${tab.id}`, 'aria-controls': `dt-panel-${tab.id}`,
    'aria-selected': index === 0 ? 'true' : 'false', tabIndex: index === 0 ? 0 : -1, dataset: { view: tab.id }, text: tab.label,
  }));
  const tablist = h(doc, 'nav', { class: 'tabs', role: 'tablist', 'aria-label': 'Discord Toolbox tools' }, tabButtons);
  const status = h(doc, 'div', { class: 'status', role: 'status', 'aria-live': 'polite', 'aria-atomic': 'true' });
  const sections = TABS.map((tab) => h(doc, 'section', {
    class: 'scroll', id: `dt-panel-${tab.id}`, role: 'tabpanel', 'aria-labelledby': `dt-tab-${tab.id}`, hidden: tab.id !== 'cleaner', dataset: { panel: tab.id },
  }, views[tab.id].element));
  const firstRun = h(doc, 'section', { class: 'scroll', hidden: true, 'aria-label': 'Before you start' }, views.firstRun.element);
  const gate = h(doc, 'section', { class: 'scroll', hidden: true }, views.gate.element);
  const body = h(doc, 'div', { class: 'body-wrap', style: { display: 'contents' } }, sections);
  const resizeStart = h(doc, 'button', { class: 'resize start', type: 'button', 'aria-label': 'Resize from the left corner. Arrow keys resize.', title: 'Drag to resize' }, icon(doc, 'resize', { size: 14 }));
  const resizeEnd = h(doc, 'button', { class: 'resize end', type: 'button', 'aria-label': 'Resize from the right corner. Arrow keys resize.', title: 'Drag to resize' }, icon(doc, 'resize', { size: 14 }));
  const credit = h(doc, 'footer', { class: 'credit' },
    h(doc, 'a', { href: 'https://github.com/cel3bi', target: '_blank', rel: 'noopener noreferrer', text: 'created by @cel3bi' }));

  // Customize popover (non-modal: the panel stays usable behind it).
  const segment = (label, key, options, names) => {
    const buttons = options.map((value) => {
      const button = h(doc, 'button', { type: 'button', role: 'radio', dataset: { value }, text: names[value] });
      button.addEventListener('click', () => setLook({ [key]: value }));
      return button;
    });
    const group = h(doc, 'div', { class: 'seg seg-fill', role: 'radiogroup', 'aria-label': label }, buttons);
    group.addEventListener('keydown', (event) => {
      const step = event.key === 'ArrowRight' || event.key === 'ArrowDown' ? 1 : event.key === 'ArrowLeft' || event.key === 'ArrowUp' ? -1 : 0;
      if (!step) return;
      event.preventDefault();
      const index = buttons.findIndex((button) => button.getAttribute('aria-checked') === 'true');
      const next = buttons[(index + step + buttons.length) % buttons.length];
      next.click();
      next.focus();
    });
    return { group, buttons, key };
  };
  const themeButtons = ['auto', 'light', 'dark'].map((value) => {
    const button = h(doc, 'button', { type: 'button', role: 'radio', dataset: { value }, text: { auto: 'Follow Discord', light: 'Light', dark: 'Dark' }[value] });
    button.addEventListener('click', () => app.setSetting('theme', value));
    return button;
  });
  const themeGroup = h(doc, 'div', { class: 'seg seg-fill', role: 'radiogroup', 'aria-label': 'Theme' }, themeButtons);
  const density = segment('Density', 'density', LOOK_OPTIONS.density, { comfortable: 'Comfortable', compact: 'Compact' });
  const blur = segment('Background blur', 'blur', LOOK_OPTIONS.blur, { none: 'Off', soft: 'Soft', strong: 'Strong' });
  const launcherSize = segment('Launcher size', 'launcherSize', LOOK_OPTIONS.launcherSize, { standard: 'Standard', large: 'Large' });
  const accentButtons = LOOK_OPTIONS.accent.map((value) => {
    const button = h(doc, 'button', { class: 'swatch', type: 'button', role: 'radio', dataset: { value, accent: value }, 'aria-label': ACCENT_NAMES[value] },
      h(doc, 'span', { class: 'swatch-dot', 'aria-hidden': 'true' }), h(doc, 'span', { text: ACCENT_NAMES[value] }));
    button.addEventListener('click', () => setLook({ accent: value }));
    return button;
  });
  const accentGroup = h(doc, 'div', { class: 'swatches', role: 'radiogroup', 'aria-label': 'Accent' }, accentButtons);
  const opacityInput = h(doc, 'input', { type: 'range', min: '70', max: '100', step: '1', 'aria-label': 'Panel opacity' });
  const opacityOutput = h(doc, 'output', { class: 'num' });
  opacityInput.addEventListener('input', () => setLook({ opacity: Number(opacityInput.value) / 100 }, { save: false }));
  opacityInput.addEventListener('change', () => setLook({ opacity: Number(opacityInput.value) / 100 }));
  const presetButtons = [['compact', 'Compact'], ['standard', 'Standard'], ['wide', 'Wide']].map(([value, label]) => {
    const button = h(doc, 'button', { class: 'btn small preset', type: 'button', text: label, dataset: { preset: value }, 'aria-pressed': 'false' });
    button.addEventListener('click', () => { layout = applyPreset(layout, value); commit(); });
    return button;
  });
  const dockButton = h(doc, 'button', { class: 'btn small preset', type: 'button', text: 'Dock to the right', 'aria-pressed': 'false' });
  dockButton.addEventListener('click', () => { layout = dock(layout); commit(); });
  const resetLook = h(doc, 'button', { class: 'btn small quiet', type: 'button', text: 'Reset look' });
  resetLook.addEventListener('click', () => setLook({ ...DEFAULT_LOOK }));
  const closeCustomize = h(doc, 'button', { class: 'icon-btn', type: 'button', 'aria-label': 'Close customize' }, icon(doc, 'close', { size: 18 }));
  const field = (label, control, note = null) => h(doc, 'div', { class: 'pop-field' }, h(doc, 'span', { class: 'pop-label', text: label }), control, note);
  const blurNote = h(doc, 'p', { class: 'pop-note', id: 'dt-blur-note', text: 'Blur shows once opacity is below 100%.' });
  blur.group.setAttribute('aria-describedby', 'dt-blur-note');
  const popover = h(doc, 'div', { class: 'popover', role: 'dialog', 'aria-label': 'Customize', hidden: true },
    h(doc, 'div', { class: 'pop-head' }, h(doc, 'h2', { text: 'Customize' }), closeCustomize),
    field('Theme', themeGroup),
    field('Accent', accentGroup),
    field('Density', density.group),
    field('Opacity', h(doc, 'div', { class: 'range-row' }, opacityInput, opacityOutput)),
    field('Background blur', blur.group, blurNote),
    field('Size', h(doc, 'div', { class: 'row-flex' }, presetButtons, dockButton)),
    field('Launcher', launcherSize.group),
    h(doc, 'div', { class: 'pop-foot' }, h(doc, 'p', { class: 'hint', text: 'Drag the header or the move handle to move the panel, and either bottom corner to resize it. Double-click the header to dock it again.' }), resetLook));

  const sheet = createConfirmSheet({ doc, app });
  const panel = h(doc, 'aside', { class: 'panel', 'aria-label': 'Discord Toolbox', hidden: true },
    header, tablist, status, firstRun, gate, body, credit, resizeStart, resizeEnd, popover, sheet.element);
  const behindSheet = [header, tablist, status, firstRun, gate, body, credit, resizeStart, resizeEnd, popover];
  const root = h(doc, 'div', { class: 'root' }, launcher, panel);
  shadow.append(h(doc, 'style', { text: PANEL_CSS }), root);

  let lastFocus = null;

  // ---- layout -----------------------------------------------------------------
  function applyTheme() {
    const preference = app.state.settings.theme;
    host.dataset.theme = preference === 'auto' ? platform.theme() : preference;
  }

  function applyLook() {
    const look = layout.look;
    host.dataset.density = look.density;
    host.dataset.accent = look.accent;
    host.dataset.blur = look.opacity < 1 ? look.blur : 'none';
    host.dataset.launcherSize = look.launcherSize;
    host.style.setProperty('--dt-alpha', `${Math.round(look.opacity * 100)}%`);
    opacityOutput.textContent = `${Math.round(look.opacity * 100)}%`;
    if (shadow.activeElement !== opacityInput) opacityInput.value = String(Math.round(look.opacity * 100));
    for (const group of [density, blur, launcherSize]) {
      for (const button of group.buttons) {
        const on = button.dataset.value === look[group.key];
        button.setAttribute('aria-checked', String(on));
        button.tabIndex = on ? 0 : -1;
      }
    }
    for (const button of accentButtons) {
      const on = button.dataset.value === look.accent;
      button.setAttribute('aria-checked', String(on));
      button.tabIndex = on ? 0 : -1;
    }
    blur.group.closest('.pop-field').dataset.muted = String(look.opacity >= 1);
  }

  function applyLayout() {
    const view = viewport();
    if (!narrow()) {
      const box = panelBox(layout, view);
      panel.style.setProperty('--dt-panel-x', `${box.x}px`);
      panel.style.setProperty('--dt-panel-y', `${box.y}px`);
      panel.style.setProperty('--dt-panel-w', `${box.width}px`);
      panel.style.setProperty('--dt-panel-h', `${box.height}px`);
      panel.dataset.docked = String(box.docked);
    }
    if (layout.launcher) {
      const size = layout.look.launcherSize === 'large' ? 56 : 48;
      const position = constrain(layout.launcher, { width: size, height: size }, view);
      launcher.dataset.floating = 'true';
      launcher.style.setProperty('--dt-launcher-x', `${position.x}px`);
      launcher.style.setProperty('--dt-launcher-y', `${position.y}px`);
    } else delete launcher.dataset.floating;
    const preset = currentPreset(layout);
    for (const button of presetButtons) button.setAttribute('aria-pressed', String(button.dataset.preset === preset));
    dockButton.setAttribute('aria-pressed', String(!layout.panel && layout.height === null));
    applyLook();
  }

  function commit() {
    layout = normalizeLayout({ ...layout, userHeight: layout.height !== null });
    applyLayout();
    saveLayout(structuredClone(layout));
  }

  function setLook(patch, { save = true } = {}) {
    layout = { ...layout, look: { ...layout.look, ...patch } };
    if (save) commit();
    else applyLayout();
  }

  function setOpen(open, { focus = true } = {}) {
    layout = { ...layout, open };
    panel.hidden = !open;
    launcher.hidden = open;
    launcher.setAttribute('aria-expanded', String(open));
    if (!open) setCustomize(false, { focus: false });
    if (open) {
      lastFocus = doc.activeElement;
      panel.classList.remove('opening');
      void panel.offsetWidth;
      panel.classList.add('opening');
      if (focus) win.requestAnimationFrame(() => (tablist.hidden ? panel.querySelector('button, input') : tabButtons.find((b) => b.tabIndex === 0))?.focus());
    } else if (focus) {
      win.setTimeout(() => launcher.focus(), 0);
    }
    applyLayout();
    saveLayout(structuredClone(layout));
  }

  function setCustomize(open, { focus = true } = {}) {
    popover.hidden = !open;
    customizeButton.setAttribute('aria-expanded', String(open));
    if (open && focus) win.requestAnimationFrame(() => themeButtons.find((button) => button.getAttribute('aria-checked') === 'true')?.focus());
    else if (!open && focus) customizeButton.focus();
  }

  function selectTab(id, { focus = false, ...open } = {}) {
    app.setView(id);
    tabButtons.forEach((button) => {
      const selected = button.dataset.view === id;
      button.setAttribute('aria-selected', String(selected));
      button.tabIndex = selected ? 0 : -1;
      if (selected && focus) button.focus();
    });
    sections.forEach((section) => { section.hidden = section.dataset.panel !== id; });
    views[id].shown?.(open);
  }

  // ---- events: tabs, buttons, keys ----------------------------------------------
  tablist.addEventListener('click', (event) => {
    const button = event.target.closest('[data-view]');
    if (button) selectTab(button.dataset.view);
  });
  tablist.addEventListener('keydown', (event) => {
    const index = tabButtons.findIndex((button) => button.tabIndex === 0);
    let next = null;
    if (event.key === 'ArrowRight') next = (index + 1) % tabButtons.length;
    if (event.key === 'ArrowLeft') next = (index - 1 + tabButtons.length) % tabButtons.length;
    if (event.key === 'Home') next = 0;
    if (event.key === 'End') next = tabButtons.length - 1;
    if (next === null) return;
    event.preventDefault();
    selectTab(tabButtons[next].dataset.view, { focus: true });
  });
  // Escape cancels the confirm wherever focus is in the panel.
  panel.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && app.state.confirm) {
      event.stopPropagation();
      app.cancelConfirm();
    }
  });
  collapse.addEventListener('click', () => setOpen(false));
  customizeButton.addEventListener('click', () => setCustomize(popover.hidden));
  closeCustomize.addEventListener('click', () => setCustomize(false));
  popover.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      event.stopPropagation();
      setCustomize(false);
    }
  });

  // ---- drag and resize (window-level, so a fast drag never drops) --------------
  let interaction = null;
  let suppressLauncherClick = false;

  function begin(event, kind) {
    if (event.button !== 0 || (kind !== 'launcher' && narrow())) return;
    const box = kind === 'launcher' ? launcher.getBoundingClientRect() : panel.getBoundingClientRect();
    interaction = { kind, x: event.clientX, y: event.clientY, box, moved: false, pointerId: event.pointerId };
    host.dataset.interaction = kind;
    event.currentTarget.setPointerCapture?.(event.pointerId);
    if (kind !== 'launcher') event.preventDefault();
  }

  function patchFor(event) {
    const dx = event.clientX - interaction.x;
    const dy = event.clientY - interaction.y;
    interaction.moved ||= Math.hypot(dx, dy) >= 4;
    const view = viewport();
    const { box } = interaction;
    if (interaction.kind === 'launcher') {
      const size = { width: box.width, height: box.height };
      return { launcher: constrain({ x: box.left + dx, y: box.top + dy }, size, view) };
    }
    if (interaction.kind === 'move') {
      const size = { width: box.width, height: box.height };
      return { panel: constrain({ x: box.left + dx, y: box.top + dy }, size, view) };
    }
    const fromStart = interaction.kind === 'resize-start';
    const width = Math.round(clamp(box.width + (fromStart ? -dx : dx), WIDTH.min, Math.min(WIDTH.max, view.width - INSET * 2)));
    const height = Math.round(clamp(box.height + dy, HEIGHT.min, Math.min(HEIGHT.max, view.height - box.top - INSET)));
    return { width, height, panel: { x: fromStart ? box.right - width : box.left, y: box.top } };
  }

  function move(event) {
    if (!interaction || event.pointerId !== interaction.pointerId) return;
    layout = { ...layout, ...patchFor(event) };
    applyLayout();
    event.preventDefault();
  }

  function end(event) {
    if (!interaction || event.pointerId !== interaction.pointerId) return;
    const patch = patchFor(event);
    const finished = interaction;
    interaction = null;
    delete host.dataset.interaction;
    if (finished.kind === 'launcher' && !finished.moved) return;
    if (finished.kind === 'launcher') suppressLauncherClick = true;
    if (!finished.moved && finished.kind === 'move') return;
    layout = { ...layout, ...patch };
    if (finished.kind === 'move') {
      const box = panel.getBoundingClientRect();
      layout.panel = snap(layout.panel, { width: box.width, height: box.height }, viewport());
    }
    commit();
  }

  function keyboard(event, kind) {
    if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(event.key)) return;
    event.preventDefault();
    const step = event.shiftKey ? 40 : 12;
    const dx = event.key === 'ArrowLeft' ? -step : event.key === 'ArrowRight' ? step : 0;
    const dy = event.key === 'ArrowUp' ? -step : event.key === 'ArrowDown' ? step : 0;
    const view = viewport();
    if (kind === 'launcher') {
      const box = launcher.getBoundingClientRect();
      layout = { ...layout, launcher: constrain({ x: box.left + dx, y: box.top + dy }, { width: box.width, height: box.height }, view) };
    } else if (kind === 'move') {
      const box = panel.getBoundingClientRect();
      layout = { ...layout, panel: constrain({ x: box.left + dx, y: box.top + dy }, { width: box.width, height: box.height }, view) };
    } else {
      const box = panel.getBoundingClientRect();
      const fromStart = kind === 'resize-start';
      const width = Math.round(clamp(box.width + (fromStart ? -dx : dx), WIDTH.min, Math.min(WIDTH.max, view.width - INSET * 2)));
      const height = Math.round(clamp(box.height + dy, HEIGHT.min, Math.min(HEIGHT.max, view.height - box.top - INSET)));
      layout = { ...layout, width, height, panel: { x: fromStart ? box.right - width : box.left, y: box.top } };
    }
    commit();
  }

  launcher.addEventListener('pointerdown', (event) => begin(event, 'launcher'));
  launcher.addEventListener('keydown', (event) => keyboard(event, 'launcher'));
  launcher.addEventListener('click', () => {
    if (suppressLauncherClick) {
      suppressLauncherClick = false;
      return;
    }
    setOpen(true);
  });
  moveHandle.addEventListener('pointerdown', (event) => begin(event, 'move'));
  moveHandle.addEventListener('keydown', (event) => keyboard(event, 'move'));
  header.addEventListener('pointerdown', (event) => {
    if (event.target.closest('button, a, input, select, label')) return;
    begin(event, 'move');
  });
  header.addEventListener('dblclick', (event) => {
    if (event.target.closest('button, a, input, select, label') || narrow()) return;
    layout = dock(layout);
    commit();
    app.setStatus('Docked to the right.', 'ok');
  });
  for (const [handle, kind] of [[resizeStart, 'resize-start'], [resizeEnd, 'resize-end']]) {
    handle.addEventListener('pointerdown', (event) => begin(event, kind));
    handle.addEventListener('keydown', (event) => keyboard(event, kind));
  }
  win.addEventListener('pointermove', move, { passive: false });
  win.addEventListener('pointerup', end);
  win.addEventListener('pointercancel', end);

  function onShortcut(event) {
    // While the confirm is open, Escape cancels it even if focus left the panel.
    if (event.key === 'Escape' && app.state.confirm && !panel.hidden) {
      event.preventDefault();
      event.stopPropagation();
      app.cancelConfirm();
      return;
    }
    if (!app.state.settings.shortcut) return;
    if (event.altKey && event.shiftKey && !event.ctrlKey && !event.metaKey && event.code === 'KeyD') {
      event.preventDefault();
      event.stopPropagation();
      setOpen(panel.hidden);
    }
  }
  win.addEventListener('keydown', onShortcut, true);
  win.addEventListener('resize', applyLayout);
  const stopTheme = platform.watchTheme(() => applyTheme());

  // ---- render -------------------------------------------------------------------
  function render(state, reason) {
    applyTheme();
    for (const button of themeButtons) {
      const on = button.dataset.value === state.settings.theme;
      button.setAttribute('aria-checked', String(on));
      button.tabIndex = on ? 0 : -1;
    }
    const phase = state.phase;
    const gated = phase !== 'ready';
    firstRun.hidden = phase !== 'first-run';
    gate.hidden = !(phase === 'loading' || phase === 'signed-out' || phase === 'error' || phase === 'starting');
    tablist.hidden = gated;
    body.hidden = gated;
    for (const section of sections) section.hidden = gated || section.dataset.panel !== state.view;
    setText(accountLine, state.account ? `Signed in as ${state.account.globalName || state.account.username}` : '');
    setText(status, state.status.text);
    status.dataset.tone = state.status.tone;
    // The one confirm before a run sits over everything else in the panel.
    const confirming = Boolean(state.confirm);
    if (confirming && panel.hidden) setOpen(true, { focus: false });
    for (const node of behindSheet) node.inert = confirming;
    sheet.update(state);
    const run = state.run;
    if (run && (run.status === 'running' || run.status === 'paused')) {
      badge.hidden = false;
      if (run.status === 'paused') replace(badge, icon(doc, 'pause', { size: 12 }));
      else setText(badge, `${run.percent ?? 0}%`);
      launcher.setAttribute('aria-label', `Open Discord Toolbox. Run ${run.status}.`);
    } else {
      badge.hidden = true;
      launcher.setAttribute('aria-label', 'Open Discord Toolbox. Arrow keys move it.');
    }
    // Only the tab on screen is kept up to date; the others catch up when shown.
    // Rebuilding hidden lists on every background tick made clicks and open
    // dropdowns drop.
    views.firstRun.update?.(state, reason);
    views.gate.update?.(state, reason);
    if (!gated) views[state.view]?.update?.(state, reason);
  }

  // Background ticks (counting, the closed-DM search, slow-down notices) are
  // batched to one render per frame. Anything the user did renders at once.
  const BACKGROUND = new Set(['discovery', 'status']);
  let pendingFrame = null;
  function schedule(state, reason) {
    if (BACKGROUND.has(reason)) {
      if (pendingFrame === null) {
        pendingFrame = win.requestAnimationFrame(() => {
          pendingFrame = null;
          render(app.state, reason);
        });
      }
      return;
    }
    if (pendingFrame !== null) {
      win.cancelAnimationFrame(pendingFrame);
      pendingFrame = null;
    }
    render(state, reason);
  }

  applyLayout();
  applyTheme();
  setOpen(layout.open, { focus: false });
  const unsubscribe = app.subscribe(schedule);

  return {
    host,
    shadow,
    open: () => setOpen(true),
    close: () => setOpen(false),
    customize: (open = true) => setCustomize(open, { focus: false }),
    selectTab,
    layout: () => structuredClone(layout),
    render: () => render(app.state, 'init'),
    destroy() {
      unsubscribe();
      stopTheme();
      win.removeEventListener('keydown', onShortcut, true);
      win.removeEventListener('resize', applyLayout);
      win.removeEventListener('pointermove', move);
      win.removeEventListener('pointerup', end);
      win.removeEventListener('pointercancel', end);
      host.remove();
    },
  };
}

return Object.freeze({ ROOT_ID, TABS, createShell });
})();
localModules["src/ui/cleaner-choices.js"] = (() => {
const { resolveAfterAction } = localModules["src/engine/review.js"];
// The DM Cleaner's everyday choices: which chats to show, how much of your
// side goes, and what happens to each chat afterwards. Pure, so they can be
// tested without a browser.


const SHOW = Object.freeze([
  { id: 'all', label: 'All', statuses: [] },
  { id: 'friends', label: 'Friends', statuses: ['friend'] },
  { id: 'not-friends', label: 'Not friends', statuses: ['none', 'blocked', 'deleted', 'incoming', 'outgoing'] },
  { id: 'groups', label: 'Groups', statuses: ['group'] },
]);

const sameSet = (a, b) => a.length === b.length && a.every((value) => b.includes(value));

// The chip that matches the filter's statuses, or null for a custom mix.
function showFor(statuses = []) {
  return SHOW.find((entry) => sameSet(entry.statuses, statuses))?.id ?? null;
}

function showCount(entry, conversations) {
  if (!entry.statuses.length) return conversations.length;
  return conversations.filter((conversation) => entry.statuses.includes(conversation.status)).length;
}

const DELETE_CHOICES = Object.freeze([
  { id: 'all', label: 'All my messages', range: { mode: 'all' } },
  { id: 'older-30', label: 'Older than 30 days', range: { mode: 'older-than', olderThanDays: 30 } },
  { id: 'older-365', label: 'Older than a year', range: { mode: 'older-than', olderThanDays: 365 } },
  { id: 'keep-50', label: 'All but my newest 50', range: { mode: 'keep-last', keepLast: 50 } },
]);

// Which everyday choice the scope matches; anything else is 'custom', set on
// the options page.
function deleteChoice(scope) {
  if (scope.deleteMessages === false) return 'custom';
  if (Object.values(scope.kinds ?? {}).some(Boolean)) return 'custom';
  const range = scope.range ?? { mode: 'all' };
  const match = DELETE_CHOICES.find((choice) => choice.range.mode === range.mode
    && (choice.range.olderThanDays === undefined || choice.range.olderThanDays === range.olderThanDays)
    && (choice.range.keepLast === undefined || choice.range.keepLast === range.keepLast));
  return match?.id ?? 'custom';
}

const THEN_CHOICES = Object.freeze([
  { id: 'keep', label: 'Nothing else' },
  { id: 'close', label: 'Close the chat' },
  { id: 'unfriend-close', label: 'Unfriend, then close' },
  { id: 'block-close', label: 'Block, then close' },
  { id: 'ignore-close', label: 'Ignore, then close' },
  { id: 'mute', label: 'Mute the chat' },
  { id: 'leave-silent', label: 'Close, and leave groups quietly' },
]);

const DONE = Object.freeze({
  keep: 'stay open',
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
function afterSummary(conversations, after) {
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
    const verb = action === 'keep' ? (count === 1 ? 'stays open' : DONE.keep) : DONE[action] ?? action;
    parts.push(`${count} ${noun} ${verb}`);
  }
  return parts.join(', ');
}

return Object.freeze({ SHOW, showFor, showCount, DELETE_CHOICES, deleteChoice, THEN_CHOICES, afterSummary });
})();
localModules["src/ui/select-bar.js"] = (() => {
const { h, setText } = localModules["src/ui/dom.js"];
// The bar above a list: one box that ticks or clears every row shown, lined
// up with the rows' own boxes, and the count on the right. Part-ticked shows
// as a dash; pressing it then ticks the rest.


function createSelectBar(doc, { onChange }) {
  const box = h(doc, 'input', { type: 'checkbox' });
  const text = h(doc, 'span', { class: 'select-text', text: 'Select all' });
  const count = h(doc, 'span', { class: 'count num', 'aria-live': 'polite' });
  box.addEventListener('change', () => onChange(box.checked));
  const element = h(doc, 'div', { class: 'select-bar', role: 'group', 'aria-label': 'Selection' },
    h(doc, 'label', { class: 'select-all' }, h(doc, 'span', { class: 'pick' }, box), text), count);
  return {
    element,
    box,
    update({ selected, selectable, label, countText }) {
      const all = selectable > 0 && selected >= selectable;
      box.checked = all;
      box.indeterminate = selected > 0 && !all;
      box.disabled = selectable === 0;
      setText(text, label);
      setText(count, countText);
    },
  };
}

return Object.freeze({ createSelectBar });
})();
localModules["src/ui/stable-list.js"] = (() => {

// Keeps a list steady while background work updates it. Rows already on
// screen keep their place, new rows join at the end and rows that no longer
// match leave. A full re-sort happens only when the caller asks for one (a new
// filter, search or pick), so nothing jumps under the pointer while counting.

function stableOrder(previous, next, { reset = false } = {}) {
  if (reset || previous.length === 0) return next.slice();
  const wanted = new Set(next);
  const kept = previous.filter((id) => wanted.has(id));
  const have = new Set(kept);
  return kept.concat(next.filter((id) => !have.has(id)));
}

// Puts a list's children in this order, moving only what has to move. With
// append-only changes nothing already on screen is touched, so the scroll
// position and any focus stay where they are.
function syncChildren(list, nodes) {
  const wanted = new Set(nodes);
  for (const child of [...list.children]) if (!wanted.has(child)) child.remove();
  let cursor = list.firstElementChild;
  for (const node of nodes) {
    if (node === cursor) {
      cursor = cursor.nextElementSibling;
      continue;
    }
    list.insertBefore(node, cursor);
  }
}

// Runs build() only when key differs from the last key used for this element,
// so frequent updates do not replace nodes the pointer may be pressing.
const lastKeys = new WeakMap();
function renderIfChanged(element, key, build) {
  if (lastKeys.get(element) === key) return false;
  lastKeys.set(element, key);
  build();
  return true;
}

return Object.freeze({ stableOrder, syncChildren, renderIfChanged });
})();
localModules["src/ui/views/dm-cleaner.js"] = (() => {
const { h, replace, setText } = localModules["src/ui/dom.js"];
const { icon } = localModules["src/ui/icons.js"];
const { STATUS_LABELS } = localModules["src/engine/conversations.js"];
const { formatDuration } = localModules["src/engine/pacer.js"];
const { QUICK_PICKS } = localModules["src/engine/presets.js"];
const { AFTER_ACTIONS, formatCount } = localModules["src/engine/review.js"];
const { REASON_TEXT } = localModules["src/ui/app.js"];
const { afterSummary, DELETE_CHOICES, deleteChoice, SHOW, showCount, showFor, THEN_CHOICES } = localModules["src/ui/cleaner-choices.js"];
const { ARM_DELAY_MS, afterLine } = localModules["src/ui/confirm-sheet.js"];
const { createSelectBar } = localModules["src/ui/select-bar.js"];
const { renderIfChanged, stableOrder, syncChildren } = localModules["src/ui/stable-list.js"];
// DM Cleaner: find and tick chats, choose what goes and what happens after,
// then Delete: one confirm and it runs, as in Insta Toolbox. The dry run is
// an optional look first. Forms are built once per step so typing never loses
// focus; live parts (counts, progress, strips) update in place.












const STRIP_CELLS = 24;
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

const monthYear = (ms) => {
  if (!ms) return '';
  const date = new Date(ms);
  return `${MONTHS[date.getUTCMonth()]} ${date.getUTCFullYear()}`;
};

// Muted fills kept away from the state colours (green, amber, red, violet) and
// from the teal accent; white initials stay above 4.5:1 on each.
const AVATAR_COLORS = Object.freeze(['#4a5f80', '#7a5646', '#7e4f68', '#56606f', '#665a86', '#3f6470', '#6e5a3d', '#5b4f6e']);

function avatarColor(id) {
  let hash = 0x811c9dc5;
  for (const ch of String(id)) hash = Math.imul(hash ^ ch.charCodeAt(0), 0x01000193) >>> 0;
  return AVATAR_COLORS[hash % AVATAR_COLORS.length];
}

function avatarFor(doc, conversation) {
  const user = conversation.kind === 'dm' ? conversation.recipients[0] : null;
  const element = h(doc, 'span', {
    class: `avatar${conversation.kind === 'group' ? ' group' : ''}`, 'aria-hidden': 'true',
    style: { '--dt-avatar': avatarColor(conversation.userId ?? conversation.id) },
  });
  if (user?.avatar && /^[a-f0-9_]{8,40}$/i.test(user.avatar)) {
    const image = h(doc, 'img', { alt: '', loading: 'lazy', referrerpolicy: 'no-referrer', src: `https://cdn.discordapp.com/avatars/${user.id}/${user.avatar}.png?size=64` });
    image.addEventListener('error', () => image.remove());
    element.append(image);
  } else {
    element.textContent = (conversation.name || '?').trim().charAt(0).toUpperCase() || '?';
  }
  return element;
}

function strip(doc, cells) {
  const element = h(doc, 'div', { class: 'strip', 'aria-hidden': 'true' });
  for (const value of cells) element.append(h(doc, 'i', { dataset: { s: value } }));
  return element;
}

function updateStrip(element, cells) {
  while (element.children.length < cells.length) element.append(element.ownerDocument.createElement('i'));
  while (element.children.length > cells.length) element.lastChild.remove();
  const nodes = element.children;
  cells.forEach((value, index) => { if (nodes[index].dataset.s !== value) nodes[index].dataset.s = value; });
}

// Review: how much of the chat's own messages go (filled) vs stay (outlined).
function reviewCells(expected) {
  const total = expected.messages + expected.kept;
  if (total === 0) return ['empty'];
  if (total <= STRIP_CELLS) {
    return Array.from({ length: total }, (_, index) => (index < expected.messages ? 'go' : 'kept'));
  }
  const go = Math.max(expected.messages > 0 ? 1 : 0, Math.round((expected.messages / total) * STRIP_CELLS));
  return Array.from({ length: STRIP_CELLS }, (_, index) => (index < go ? 'go' : 'kept'));
}

// Run: cleared blocks outlined, failures red, uncertain violet, the rest filled.
function runCells(task, expected) {
  const total = Math.max(1, expected, task.deleted + task.alreadyGone + task.failed + task.uncertain);
  const length = total <= STRIP_CELLS ? total : STRIP_CELLS;
  const scale = (value) => (total <= STRIP_CELLS ? value : Math.round((value / total) * STRIP_CELLS));
  const done = scale(task.deleted + task.alreadyGone);
  const failed = task.failed ? Math.max(1, scale(task.failed)) : 0;
  const uncertain = task.uncertain ? Math.max(1, scale(task.uncertain)) : 0;
  return Array.from({ length }, (_, index) => {
    if (index < done) return 'done';
    if (index < done + failed) return 'failed';
    if (index < done + failed + uncertain) return 'uncertain';
    if (task.status === 'verified' || task.status === 'skipped') return 'kept';
    return 'go';
  });
}

function taskResult(task) {
  if (task.status === 'verified') {
    if (task.after?.status === 'failed') return { text: 'Wiped; after-action failed', tone: 'bad' };
    return { text: 'Verified', tone: 'ok' };
  }
  if (task.status === 'partial') return { text: task.after?.status === 'held' ? 'Partly wiped; after-action held' : 'Partly wiped', tone: 'warn' };
  if (task.status === 'skipped') return { text: task.reason === 'backup-failed' ? 'Skipped: backup failed' : 'Skipped', tone: 'warn' };
  if (task.status === 'failed') return { text: task.reason === 'no-access' ? 'No access' : 'Failed', tone: 'bad' };
  if (task.status === 'running') return { text: 'Cleaning…', tone: 'info' };
  return { text: 'Waiting', tone: 'info' };
}

function createDmCleanerView({ doc, app }) {
  const element = h(doc, 'div', { class: 'view flush' });
  const stage = h(doc, 'div', { class: 'stage' });
  element.append(stage);
  let current = null;
  let parts = {};

  // ---- chats ----------------------------------------------------------------
  // One screen: who to show, tick the chats, choose how much goes and what
  // happens after, then the dry run. The detailed options are one click away.
  function buildChats(state) {
    const search = h(doc, 'input', { class: 'input', type: 'search', placeholder: 'Search by name', 'aria-label': 'Search chats', value: state.search });
    search.addEventListener('input', () => app.setSearch(search.value));

    const chips = SHOW.map((entry) => {
      const count = h(doc, 'span', { class: 'seg-count num' });
      const button = h(doc, 'button', { type: 'button', role: 'radio', dataset: { show: entry.id } }, entry.label, count);
      button.addEventListener('click', () => app.setFilter({ statuses: [...entry.statuses] }));
      return { entry, button, count };
    });
    const chipRow = h(doc, 'div', { class: 'seg seg-fill show-seg', role: 'radiogroup', 'aria-label': 'Show' }, chips.map((chip) => chip.button));
    chipRow.addEventListener('keydown', (event) => {
      const step = event.key === 'ArrowRight' || event.key === 'ArrowDown' ? 1 : event.key === 'ArrowLeft' || event.key === 'ArrowUp' ? -1 : 0;
      if (!step) return;
      event.preventDefault();
      const index = Math.max(0, chips.findIndex((chip) => chip.button.getAttribute('aria-checked') === 'true'));
      const next = chips[(index + step + chips.length) % chips.length].button;
      next.click();
      next.focus();
    });
    const tidyLink = h(doc, 'button', { class: 'btn small', type: 'button', text: 'Open Tidy up' });
    tidyLink.addEventListener('click', () => app.openTab?.('tidy', { task: 'groups' }));
    const groupsHint = h(doc, 'div', { class: 'inline-note', hidden: true },
      h(doc, 'p', { class: 'hint', text: 'To leave groups without deleting anything, use Tidy up.' }), tidyLink);

    const numberFilter = (label, key, hint) => {
      const input = h(doc, 'input', { class: 'input num-input num', type: 'number', min: '0', inputmode: 'numeric', value: state.filter[key] ?? '' });
      input.addEventListener('change', () => app.setFilter({ [key]: input.value === '' ? null : Math.max(0, Number(input.value)) }));
      return h(doc, 'label', { class: 'row-flex', style: { minHeight: '44px' } }, input, h(doc, 'span', {}, label, hint ? h(doc, 'span', { class: 'hint', text: hint }) : null));
    };
    const quiet = h(doc, 'input', { class: 'input num-input num', type: 'number', min: '0', value: state.filter.quietMonths || '' });
    quiet.addEventListener('change', () => app.setFilter({ quietMonths: Number(quiet.value) || 0 }));
    const onlyMe = h(doc, 'input', { type: 'checkbox', checked: state.filter.onlyITalked });
    onlyMe.addEventListener('change', () => {
      app.setFilter({ onlyITalked: onlyMe.checked });
      if (onlyMe.checked) app.countTheirsForVisible();
    });
    const filterBody = h(doc, 'div', { class: 'panel-body' },
      h(doc, 'label', { class: 'row-flex', style: { minHeight: '44px' } }, quiet, h(doc, 'span', { text: 'Quiet for more than this many months' })),
      numberFilter('At least this many of my messages', 'minMine'),
      numberFilter('At most this many of my messages', 'maxMine'),
      h(doc, 'label', { class: 'check' }, onlyMe, h(doc, 'span', {}, 'Only I talked', h(doc, 'span', { class: 'hint', text: 'They never replied. Counts their side first.' }))));

    const groups = [...new Set(QUICK_PICKS.map((pick) => pick.group))];
    const picksBody = h(doc, 'div', { class: 'panel-body' },
      h(doc, 'p', { class: 'lede', text: 'Ticks the chats and fills in the choices below. Nothing runs until you press Delete and confirm. Starred chats are never picked.' }),
      groups.map((group) => h(doc, 'div', { role: 'group', 'aria-label': group },
        h(doc, 'h3', { class: 'pick-group', text: group }),
        QUICK_PICKS.filter((pick) => pick.group === group).map((pick) => {
          const active = state.activePick === pick.id;
          const button = h(doc, 'button', { class: 'pick-option', type: 'button', 'aria-pressed': String(active), dataset: { pick: pick.id } },
            icon(doc, active ? 'check' : 'chevronRight', { size: 18 }),
            h(doc, 'span', {}, h(doc, 'strong', { text: pick.label }), h(doc, 'span', { class: 'hint', text: pick.summary })));
          button.addEventListener('click', () => app.applyPick(pick.id));
          return button;
        }))));

    const scanButton = h(doc, 'button', { class: 'btn small', type: 'button' }, icon(doc, 'search', { size: 16 }), 'Find every chat I wrote in');
    scanButton.addEventListener('click', () => app.scanAll());
    const fileInput = h(doc, 'input', { type: 'file', accept: '.zip,application/zip', class: 'sr-only', 'aria-label': 'Choose your Discord data package' });
    fileInput.addEventListener('change', () => { if (fileInput.files?.[0]) app.importPackage(fileInput.files[0]); fileInput.value = ''; });
    const importButton = h(doc, 'button', { class: 'btn small', type: 'button' }, icon(doc, 'upload', { size: 16 }), 'Import data package');
    importButton.addEventListener('click', () => fileInput.click());
    const moreBody = h(doc, 'div', { class: 'panel-body' },
      h(doc, 'p', { class: 'lede', text: 'Closed DMs with friends, blocked people and requests are found on their own. These find the rest, without reopening anything.' }),
      h(doc, 'div', { class: 'row-flex' }, scanButton, importButton, fileInput),
      h(doc, 'p', { class: 'hint', text: 'The package is read on this computer: only its chat list, never your messages. Request it in Discord under Settings, Data & Privacy.' }));

    // One row of toggles; at most one panel open at a time.
    const panels = [
      { id: 'filters', label: 'Filters', iconName: 'filter', body: filterBody },
      { id: 'picks', label: 'Presets', iconName: 'star', body: picksBody },
      { id: 'more', label: 'Find older', iconName: 'search', body: moreBody },
    ];
    const toggles = panels.map((entry) => {
      const bodyId = `dt-chats-${entry.id}`;
      entry.body.id = bodyId;
      entry.body.hidden = true;
      const button = h(doc, 'button', { class: 'toggle', type: 'button', 'aria-expanded': 'false', 'aria-controls': bodyId },
        icon(doc, entry.iconName, { size: 16 }), entry.label, h(doc, 'span', { class: 'toggle-count num', hidden: true }));
      button.addEventListener('click', () => openPanel(openId === entry.id ? null : entry.id));
      return button;
    });
    let openId = null;
    function openPanel(id) {
      openId = id;
      panels.forEach((entry, index) => {
        entry.body.hidden = entry.id !== id;
        toggles[index].setAttribute('aria-expanded', String(entry.id === id));
      });
    }

    const progressText = h(doc, 'span', { class: 'small muted' });
    const bar = h(doc, 'div', { class: 'bar', role: 'progressbar', 'aria-label': 'Counting your messages', 'aria-valuemin': '0', 'aria-valuemax': '100' }, h(doc, 'span'));
    const progress = h(doc, 'div', { class: 'progress', hidden: true }, progressText, bar);
    const pickNote = h(doc, 'div', { class: 'notice', hidden: true });
    const interrupted = h(doc, 'div', { hidden: true });

    const top = h(doc, 'div', { class: 'view tight' }, interrupted,
      h(doc, 'div', { class: 'search' }, icon(doc, 'search'), search),
      chipRow, groupsHint,
      h(doc, 'div', { class: 'tool-row' }, toggles),
      panels.map((entry) => entry.body), progress, pickNote);

    const selectBar = createSelectBar(doc, { onChange: (on) => app.selectVisible(on ? 'all' : 'none') });
    if (state.activePick) openPanel('picks');
    const list = h(doc, 'ul', { class: 'list', 'aria-label': 'Chats' });
    const empty = h(doc, 'div', { class: 'empty', hidden: true });

    // The action bar: how much goes, what happens after, and Delete.
    const deleteSelect = h(doc, 'select', { class: 'input', id: 'dt-delete-choice' },
      DELETE_CHOICES.map((choice) => h(doc, 'option', { value: choice.id, text: choice.label })),
      h(doc, 'option', { value: 'custom', text: 'Custom…' }));
    deleteSelect.addEventListener('change', () => {
      const choice = DELETE_CHOICES.find((entry) => entry.id === deleteSelect.value);
      if (choice) app.setScope({ deleteMessages: true, kinds: {}, range: structuredClone(choice.range) });
      else app.setStep('scope');
    });
    const thenSelect = h(doc, 'select', { class: 'input', id: 'dt-then-choice' },
      THEN_CHOICES.map((choice) => h(doc, 'option', { value: choice.id, text: choice.label })));
    thenSelect.addEventListener('change', () => app.setAfter({ default: thenSelect.value }));
    const actionHint = h(doc, 'p', { class: 'action-hint', 'aria-live': 'polite' });
    const options = h(doc, 'button', { class: 'btn quiet small options', type: 'button', 'aria-label': 'More options', title: 'More options: dates, kinds, backup, after-actions' },
      icon(doc, 'sliders', { size: 16 }), h(doc, 'span', { class: 'label', text: 'Options' }));
    options.addEventListener('click', () => app.setStep('scope'));
    const dryRun = h(doc, 'button', { class: 'btn quiet small', type: 'button', text: 'Dry run', title: 'Count exactly what would go first. Changes nothing.' });
    dryRun.addEventListener('click', () => app.setStep('review'));
    const next = h(doc, 'button', { class: 'btn danger go', type: 'button', text: 'Delete' });
    next.addEventListener('click', () => app.askToDelete());
    const footer = h(doc, 'div', { class: 'footer-bar action-bar' },
      h(doc, 'div', { class: 'action-fields' },
        h(doc, 'label', { class: 'field', for: 'dt-delete-choice' }, h(doc, 'span', { class: 'field-label', text: 'Delete' }), deleteSelect),
        h(doc, 'label', { class: 'field', for: 'dt-then-choice' }, h(doc, 'span', { class: 'field-label', text: 'Then' }), thenSelect)),
      actionHint,
      h(doc, 'div', { class: 'action-buttons' }, options, dryRun, h(doc, 'span', { class: 'grow' }), next));
    replace(stage, top, selectBar.element, list, empty, footer);
    parts = {
      progressText, bar, progress, pickNote, interrupted, selectBar, list, empty, next, dryRun, toggles, chips, groupsHint,
      deleteSelect, thenSelect, actionHint,
      pickButtons: [...picksBody.querySelectorAll('.pick-option')], rows: new Map(), order: [], pick: state.activePick,
    };
    updateChats(app.state, { reset: true });
  }

  function buildRow(conversation) {
    const checkbox = h(doc, 'input', { type: 'checkbox' });
    // No preventDefault: a cancelled click makes the browser put the old tick
    // back after the handler, so the box showed the opposite of the selection.
    // The render below sets the box to the real state instead.
    checkbox.addEventListener('click', (event) => {
      app.toggleSelect(conversation.id, { range: event.shiftKey });
    });
    const name = h(doc, 'span', { class: 'name' });
    const meta = h(doc, 'span', { class: 'meta' });
    const mine = h(doc, 'span', { class: 'mine num' });
    const star = h(doc, 'button', { class: 'icon-btn star', type: 'button' }, icon(doc, 'star'));
    star.addEventListener('click', (event) => {
      event.stopPropagation();
      app.toggleStar(conversation.id);
    });
    const li = h(doc, 'li', { class: 'chat', dataset: { id: conversation.id } },
      h(doc, 'label', { class: 'pick' }, checkbox), avatarFor(doc, conversation), h(doc, 'div', { class: 'main' }, name, meta), mine, star);
    // The whole row toggles, not just the small box.
    // The path is fixed when the click starts: the star's icon is redrawn
    // during the click, and a redrawn target no longer knows it was a star.
    li.addEventListener('click', (event) => {
      if (event.composedPath().some((node) => node.classList?.contains('star') || node.classList?.contains('pick'))) return;
      if (doc.defaultView?.getSelection?.()?.toString()) return;
      app.toggleSelect(conversation.id, { range: event.shiftKey });
    });
    return { li, checkbox, name, meta, mine, star };
  }

  function updateRow(row, conversation, state) {
    const isProtected = app.isProtected(conversation);
    const selected = state.selection.has(conversation.id);
    row.li.dataset.selected = String(selected);
    row.li.dataset.protected = String(isProtected);
    row.checkbox.checked = selected;
    row.checkbox.disabled = isProtected;
    row.checkbox.setAttribute('aria-label', isProtected ? `${conversation.name} is starred and never touched` : `Select ${conversation.name}`);
    setText(row.name, conversation.name);
    const status = STATUS_LABELS[conversation.status] ?? 'Not a friend';
    const counts = conversation.counts;
    const range = counts.firstMineAt ? (monthYear(counts.firstMineAt) === monthYear(counts.lastMineAt)
      ? monthYear(counts.lastMineAt) : `${monthYear(counts.firstMineAt)} to ${monthYear(counts.lastMineAt)}`) : '';
    const bits = [status, conversation.open ? null : 'closed', range].filter(Boolean);
    setText(row.meta, bits.join(' · '));
    const countText = { indexing: 'Not indexed yet', 'no-access': 'No access' }[counts.state];
    // Only touch the count and the star when they change, so a click that
    // lands during background counting is never lost.
    const mineKey = counts.state === 'counted' ? `n${counts.mine}` : counts.state;
    renderIfChanged(row.mine, mineKey, () => {
      if (counts.state === 'counted') replace(row.mine, h(doc, 'strong', { text: formatCount(counts.mine) }), h(doc, 'span', { class: 'small muted', text: 'mine' }));
      else if (countText) replace(row.mine, h(doc, 'span', { class: 'small muted', text: countText }));
      else replace(row.mine, h(doc, 'span', { class: 'small muted', title: 'Not counted yet', 'aria-label': 'Not counted yet', text: '–' }));
    });
    const starred = isProtected;
    renderIfChanged(row.star, `${starred}|${conversation.name}`, () => {
      row.star.setAttribute('aria-pressed', String(starred));
      row.star.setAttribute('aria-label', starred ? `Unstar ${conversation.name}` : `Star ${conversation.name}: never touch`);
      row.star.title = starred ? 'Starred: never touched' : 'Star to protect';
      replace(row.star, icon(doc, 'star', { filled: starred }));
    });
  }

  function updateChats(state, { reset = false } = {}) {
    const visible = app.visibleConversations();
    const progress = state.progress;
    const counted = state.conversations.filter((c) => c.counts.state === 'counted').length;
    const total = state.conversations.length;
    const working = progress.friends === 'running' || progress.counting === 'running' || progress.scan === 'running';
    let text;
    if (progress.scan === 'running') text = `Searching every chat you wrote in: page ${progress.scanPages}${progress.scanTotal ? ` of about ${Math.ceil(progress.scanTotal / 25)}` : ''}`;
    else if (progress.friends === 'running' && progress.counting === 'running') text = `Counting your messages: ${counted} of ${total} chats · checking ${progress.friendsDone} of ${progress.friendsTotal} people for closed chats`;
    else if (progress.friends === 'running') text = `Looking for closed chats: ${progress.friendsDone} of ${progress.friendsTotal} people`;
    else if (progress.counting === 'running') text = `Counting your messages: ${counted} of ${total} chats`;
    else text = `${formatCount(total)} chats · ${formatCount(counted)} counted`;
    if (working && state.waitNote && state.waitNote.until > Date.now()) text += ` · ${state.waitNote.text}`;
    setText(parts.progressText, text);
    const percent = progress.scan === 'running' && progress.scanTotal ? Math.min(100, (progress.scanPages * 25 / progress.scanTotal) * 100)
      : progress.friends === 'running' ? (progress.friendsDone / Math.max(1, progress.friendsTotal)) * 100
        : total ? (counted / total) * 100 : 0;
    parts.bar.firstChild.style.width = `${working || counted ? Math.round(percent) : 0}%`;
    parts.bar.setAttribute('aria-valuenow', String(Math.round(percent)));
    parts.bar.dataset.indeterminate = String(working && percent === 0);
    parts.progress.hidden = !working;

    if (state.pickNote) {
      parts.pickNote.hidden = false;
      const children = [icon(doc, 'info'), h(doc, 'div', { class: 'stack' }, h(doc, 'span', { text: state.pickNote.text }))];
      if (state.pickNote.needsTheirs) {
        const count = h(doc, 'button', { class: 'btn small', type: 'button', text: 'Count their side now' });
        count.addEventListener('click', () => app.countTheirsForVisible());
        children[1].append(count);
      }
      replace(parts.pickNote, children);
    } else parts.pickNote.hidden = true;

    if (state.interrupted) {
      parts.interrupted.hidden = false;
      const job = state.interrupted;
      const review = h(doc, 'button', { class: 'btn small primary', type: 'button', text: 'Finish the rest' });
      review.addEventListener('click', () => app.reviewInterrupted());
      const discard = h(doc, 'button', { class: 'btn small quiet', type: 'button', text: 'Discard' });
      discard.addEventListener('click', () => app.discardInterrupted());
      replace(parts.interrupted, h(doc, 'div', { class: 'notice warning' }, icon(doc, 'alert'),
        h(doc, 'div', { class: 'stack' },
          h(doc, 'span', {}, h(doc, 'strong', { text: 'A run was interrupted. ' }), `It covered ${job.review.items.length} chats. Finish the rest asks you once more before it runs. Nothing runs on its own.`),
          h(doc, 'div', { class: 'row-flex' }, review, discard))));
    } else parts.interrupted.hidden = true;

    for (const button of parts.pickButtons ?? []) {
      const active = button.dataset.pick === state.activePick;
      if (button.getAttribute('aria-pressed') === String(active)) continue;
      button.setAttribute('aria-pressed', String(active));
      button.firstChild.replaceWith(icon(doc, active ? 'check' : 'chevronRight', { size: 18 }));
    }
    const filterCount = (state.filter.quietMonths ? 1 : 0)
      + (state.filter.minMine ? 1 : 0) + (state.filter.maxMine !== null && state.filter.maxMine !== undefined ? 1 : 0) + (state.filter.onlyITalked ? 1 : 0);
    const badge = parts.toggles?.[0]?.querySelector('.toggle-count');
    if (badge) {
      badge.hidden = filterCount === 0;
      setText(badge, filterCount);
    }

    // Who to show.
    const shown = showFor(state.filter.statuses);
    for (const chip of parts.chips) {
      const on = chip.entry.id === shown;
      chip.button.setAttribute('aria-checked', String(on));
      chip.button.tabIndex = on || (shown === null && chip.entry.id === 'all') ? 0 : -1;
      const count = showCount(chip.entry, state.conversations);
      setText(chip.count, formatCount(count));
      chip.button.setAttribute('aria-label', `${chip.entry.label}, ${count}`);
    }
    parts.groupsHint.hidden = shown !== 'groups';

    // Rows keep their place while counting and the closed-DM search run; the
    // order is only rebuilt for a new filter, search or pick.
    const pickChanged = parts.pick !== state.activePick;
    parts.pick = state.activePick;
    if (state.activePick && pickChanged) {
      visible.sort((a, b) => Number(state.selection.has(b.id)) - Number(state.selection.has(a.id)));
    }
    const byId = new Map(visible.map((c) => [c.id, c]));
    const ids = stableOrder(parts.order, visible.map((c) => c.id), { reset: reset || pickChanged });
    for (const id of ids) {
      const conversation = byId.get(id);
      let row = parts.rows.get(id);
      if (!row) {
        row = buildRow(conversation);
        parts.rows.set(id, row);
      }
      updateRow(row, conversation, state);
    }
    if (ids.join() !== parts.order.join()) {
      syncChildren(parts.list, ids.map((id) => parts.rows.get(id).li));
      parts.order = ids;
    }

    const selected = app.selectedConversations();
    const hidden = selected.filter((c) => !byId.has(c.id)).length;
    const selectable = visible.filter((c) => !app.isProtected(c)).length;
    parts.selectBar.update({
      selected: selected.length - hidden,
      selectable,
      label: selectable === visible.length ? `Select all ${formatCount(visible.length)}` : `Select ${formatCount(selectable)} unstarred`,
      countText: `${formatCount(selected.length)} ticked${hidden ? ` · ${formatCount(hidden)} not shown` : ''}`,
    });

    // The action bar.
    const choice = deleteChoice(state.scope);
    if (parts.deleteSelect.value !== choice) parts.deleteSelect.value = choice;
    const then = THEN_CHOICES.some((entry) => entry.id === state.after.default) ? state.after.default : 'keep';
    if (parts.thenSelect.value !== then) parts.thenSelect.value = then;
    const mine = selected.reduce((sum, c) => sum + (c.counts.mine ?? 0), 0);
    const anyCounted = selected.some((c) => c.counts.state === 'counted');
    if (selected.length) {
      const what = `${formatCount(selected.length)} ${selected.length === 1 ? 'chat' : 'chats'} ticked${anyCounted ? `, about ${formatCount(mine)} of your messages` : ''}.`;
      const after = afterSummary(selected, state.after);
      setText(parts.actionHint, `${what} After cleaning: ${after}.`);
    } else {
      setText(parts.actionHint, 'Tick the chats to clean. Delete asks once before anything changes.');
    }
    setText(parts.next, selected.length ? `Delete in ${formatCount(selected.length)} ${selected.length === 1 ? 'chat' : 'chats'}` : 'Delete');
    parts.next.disabled = selected.length === 0 || app.isRunning();
    parts.dryRun.disabled = selected.length === 0;

    parts.empty.hidden = visible.length > 0;
    if (!visible.length) {
      replace(parts.empty, state.conversations.length
        ? h(doc, 'p', { text: shown && shown !== 'all' && !state.search ? 'No chats of this kind.' : 'No chats match. Clear the search or the filters.' })
        : h(doc, 'p', { text: progress.open === 'done' ? 'No DMs found yet. Try Find older.' : 'Loading your DMs…' }));
    }
  }

  // ---- what goes ----------------------------------------------------------
  function buildScope(state) {
    const scope = state.scope;
    const description = h(doc, 'p', { class: 'lede', 'aria-live': 'polite' });
    const error = h(doc, 'p', { class: 'small', style: { color: 'var(--dt-danger)' }, hidden: true });
    const dateInput = (key, value) => {
      const input = h(doc, 'input', { class: 'input', type: 'date', value: value ? new Date(value).toISOString().slice(0, 10) : '', 'aria-label': key === 'before' ? 'Before' : 'After' });
      input.addEventListener('change', () => app.setScope({ range: { ...app.state.scope.range, [key]: input.value ? Date.parse(`${input.value}T00:00:00Z`) : undefined } }));
      return input;
    };
    const numberInput = (key, value, label) => {
      const input = h(doc, 'input', { class: 'input num-input num', type: 'number', min: '1', value: value ?? '', 'aria-label': label });
      input.addEventListener('input', () => app.setScope({ range: { ...app.state.scope.range, [key]: Number(input.value) } }));
      return input;
    };
    const modes = [
      ['all', 'All my messages', null],
      ['before', 'Before a date', dateInput('before', scope.range.before)],
      ['after', 'After a date', dateInput('after', scope.range.after)],
      ['between', 'Between two dates', h(doc, 'div', { class: 'row-flex' }, dateInput('after', scope.range.after), dateInput('before', scope.range.before))],
      ['keep-last', 'Keep my last messages', h(doc, 'div', { class: 'row-flex' }, numberInput('keepLast', scope.range.keepLast ?? 50, 'How many to keep'), h(doc, 'span', { class: 'small muted', text: 'newest kept in each chat' }))],
      ['older-than', 'Older than', h(doc, 'div', { class: 'row-flex' }, numberInput('olderThanDays', scope.range.olderThanDays ?? 365, 'Days'), h(doc, 'span', { class: 'small muted', text: 'days' }))],
    ];
    const name = `dt-range-${Math.random().toString(36).slice(2, 8)}`;
    const rangeSet = h(doc, 'fieldset', {}, h(doc, 'legend', { text: 'How much' }),
      modes.map(([value, label, extra]) => {
        const input = h(doc, 'input', { type: 'radio', name, value, checked: scope.range.mode === value });
        input.addEventListener('change', () => {
          const range = { ...app.state.scope.range, mode: value };
          if (value === 'keep-last' && !range.keepLast) range.keepLast = 50;
          if (value === 'older-than' && !range.olderThanDays) range.olderThanDays = 365;
          app.setScope({ range });
        });
        return h(doc, 'div', {}, h(doc, 'label', { class: 'radio' }, input, h(doc, 'span', { text: label })),
          extra ? h(doc, 'div', { class: 'range-extra', dataset: { mode: value }, hidden: scope.range.mode !== value, style: { padding: '0 0 8px 32px' } }, extra) : null);
      }));

    const kindCheck = (key, label) => {
      const input = h(doc, 'input', { type: 'checkbox', checked: scope.kinds[key] === true });
      input.addEventListener('change', () => app.setScope({ kinds: { ...app.state.scope.kinds, [key]: input.checked } }));
      return h(doc, 'label', { class: 'check' }, input, h(doc, 'span', { text: label }));
    };
    const text = h(doc, 'input', { class: 'input', type: 'text', placeholder: 'Messages containing…', value: scope.kinds.text ?? '', 'aria-label': 'Messages containing this text' });
    text.addEventListener('input', () => app.setScope({ kinds: { ...app.state.scope.kinds, text: text.value } }));
    const regex = h(doc, 'input', { class: 'input', type: 'text', placeholder: 'Regular expression', value: scope.kinds.regex ?? '', 'aria-label': 'Messages matching this regular expression', spellcheck: 'false' });
    regex.addEventListener('input', () => app.setScope({ kinds: { ...app.state.scope.kinds, regex: regex.value } }));
    const kinds = h(doc, 'details', { class: 'disclosure', open: Object.values(scope.kinds).some(Boolean) },
      h(doc, 'summary', {}, h(doc, 'span', { text: 'Only some kinds (optional)' }), icon(doc, 'chevronDown')),
      h(doc, 'div', { class: 'body' },
        h(doc, 'p', { class: 'hint', text: 'Leave all of these empty to include every kind. When you choose some, a message goes if it matches any of them.' }),
        h(doc, 'div', { style: { paddingTop: '8px' } }, text),
        kindCheck('attachments', 'Anything with an attachment'),
        kindCheck('images', 'Images'), kindCheck('files', 'Files'), kindCheck('links', 'Links'), kindCheck('voice', 'Voice messages'),
        h(doc, 'details', {}, h(doc, 'summary', { class: 'small muted', text: 'Advanced', style: { minHeight: '44px', display: 'flex', alignItems: 'center', cursor: 'pointer' } }), regex)));

    const option = (key, label, hint) => {
      const input = h(doc, 'input', { type: 'checkbox', checked: scope[key] === true });
      input.addEventListener('change', () => app.setScope({ [key]: input.checked }));
      return h(doc, 'label', { class: 'check' }, input, h(doc, 'span', {}, label, hint ? h(doc, 'span', { class: 'hint', text: hint }) : null));
    };
    const keepMessages = h(doc, 'input', { type: 'checkbox', checked: scope.deleteMessages === false });
    keepMessages.addEventListener('change', () => app.setScope({ deleteMessages: !keepMessages.checked }));
    const options = h(doc, 'fieldset', {}, h(doc, 'legend', { text: 'Also' }),
      option('skipPinned', 'Skip pinned messages', 'Your pinned messages stay.'),
      option('reactions', 'Remove my reactions on their messages', 'Counted on its own. Reads the whole chat, so it is slower.'),
      option('unpin', 'Unpin everything in the chat', 'Happens after the wipe. Unpinning deletes nothing.'),
      option('backup', 'Save a copy first', 'Downloads each chat, both sides, as JSON and HTML before wiping it.'),
      option('thorough', 'Thorough', 'Search can miss messages. This ends each chat with a walk through its whole history.'),
      h(doc, 'label', { class: 'check' }, keepMessages, h(doc, 'span', {}, 'Keep my messages', h(doc, 'span', { class: 'hint', text: 'Only remove reactions or pins.' }))));

    const notice = h(doc, 'div', { class: 'notice' }, icon(doc, 'info'),
      h(doc, 'p', { text: 'Deleting removes your messages for both of you. Their messages stay. Closing a DM only hides it on your side. Deleted messages can’t be recovered.' }));
    const back = h(doc, 'button', { class: 'btn quiet', type: 'button' }, icon(doc, 'chevronLeft', { size: 18 }), 'Chats');
    back.addEventListener('click', () => app.setStep('chats'));
    const next = h(doc, 'button', { class: 'btn primary', type: 'button' }, 'Next: after', icon(doc, 'chevronRight', { size: 18 }));
    next.addEventListener('click', () => app.setStep('after'));
    replace(stage, h(doc, 'div', { class: 'view' }, h(doc, 'h2', { text: 'What goes' }), description, error, rangeSet, kinds, options, notice),
      h(doc, 'div', { class: 'footer-bar' }, back, h(doc, 'span', { class: 'grow' }), next));
    parts = { description, error, next, extras: [...rangeSet.querySelectorAll('.range-extra')] };
    updateScope(state);
  }

  function updateScope(state) {
    for (const extra of parts.extras ?? []) extra.hidden = extra.dataset.mode !== state.scope.range.mode;
    setText(parts.description, app.describeScope());
    parts.error.hidden = !state.scopeError;
    setText(parts.error, state.scopeError ?? '');
    parts.next.disabled = Boolean(state.scopeError);
  }

  // ---- after ---------------------------------------------------------------
  function afterOptions(kind) {
    return Object.entries(AFTER_ACTIONS).filter(([, spec]) => spec.kinds.includes(kind));
  }

  function buildAfter(state) {
    const name = `dt-after-${Math.random().toString(36).slice(2, 8)}`;
    const hints = {
      keep: 'Nothing else changes.',
      close: 'Hides the DM on your side. They are not told.',
      'unfriend-close': 'Removes the friend, then closes. People who are not friends are only closed.',
      'block-close': 'Blocks the person, then closes the DM.',
      'ignore-close': 'Ignores the person (Discord mutes them for you), then closes.',
      mute: 'Mutes the DM and keeps it open.',
      leave: 'Group DMs only. Others see that you left.',
      'leave-silent': 'Group DMs only. Leaves without the “left the group” notice.',
    };
    const defaults = h(doc, 'fieldset', {}, h(doc, 'legend', { text: 'After each chat is wiped' }),
      Object.entries(AFTER_ACTIONS).map(([value, spec]) => {
        const input = h(doc, 'input', { type: 'radio', name, value, checked: state.after.default === value });
        input.addEventListener('change', () => app.setAfter({ default: value }));
        return h(doc, 'label', { class: 'radio' }, input, h(doc, 'span', {}, spec.label, h(doc, 'span', { class: 'hint', text: hints[value] })));
      }));
    const extra = (key, label, hint) => {
      const input = h(doc, 'input', { type: 'checkbox', checked: state.after[key] === true });
      input.addEventListener('change', () => app.setAfter({ [key]: input.checked }));
      return h(doc, 'label', { class: 'check' }, input, h(doc, 'span', {}, label, hint ? h(doc, 'span', { class: 'hint', text: hint }) : null));
    };
    const extras = h(doc, 'fieldset', {}, h(doc, 'legend', { text: 'Extras per person' }),
      extra('clearNote', 'Clear my private note on them'),
      extra('clearNickname', 'Remove the friend nickname I gave them'),
      extra('allowPartial', 'Run after-actions even if some messages couldn’t be deleted', 'Off by default: after-actions wait for a verified wipe.'));

    const selected = app.selectedConversations();
    const overrides = h(doc, 'details', { class: 'disclosure' },
      h(doc, 'summary', {}, h(doc, 'span', { text: `Change it for one chat (${selected.length})` }), icon(doc, 'chevronDown')),
      h(doc, 'ul', { class: 'list body', style: { padding: '0' } }, selected.map((conversation) => {
        const select = h(doc, 'select', { class: 'input', 'aria-label': `After-action for ${conversation.name}` },
          h(doc, 'option', { value: 'default', text: 'Use the default' }),
          afterOptions(conversation.kind).map(([value, spec]) => h(doc, 'option', { value, text: spec.label })));
        select.value = state.after.overrides[conversation.id] ?? 'default';
        select.addEventListener('change', () => app.setOverride(conversation.id, select.value));
        return h(doc, 'li', { class: 'plan-item', style: { padding: '8px 0' } },
          h(doc, 'div', { class: 'top' }, h(doc, 'span', { class: 'name', text: conversation.name }), h(doc, 'span', { class: 'figure', text: STATUS_LABELS[conversation.status] ?? '' })), select);
      })));
    const back = h(doc, 'button', { class: 'btn quiet', type: 'button' }, icon(doc, 'chevronLeft', { size: 18 }), 'What goes');
    back.addEventListener('click', () => app.setStep('scope'));
    const dryRun = h(doc, 'button', { class: 'btn quiet', type: 'button', text: 'Dry run' });
    dryRun.addEventListener('click', () => app.setStep('review'));
    const go = h(doc, 'button', { class: 'btn danger', type: 'button', text: `Delete in ${formatCount(selected.length)} ${selected.length === 1 ? 'chat' : 'chats'}` });
    go.addEventListener('click', () => app.askToDelete());
    replace(stage, h(doc, 'div', { class: 'view' }, h(doc, 'h2', { text: 'What happens after' }),
      h(doc, 'p', { class: 'lede', text: 'After-actions only run once a chat’s wipe has finished and been verified.' }), defaults, extras, overrides),
    h(doc, 'div', { class: 'footer-bar' }, back, h(doc, 'span', { class: 'grow' }), dryRun, go));
    parts = {};
  }

  // ---- review --------------------------------------------------------------------
  function buildReview(state) {
    const holder = h(doc, 'div');
    const footer = h(doc, 'div', { class: 'footer-bar' });
    replace(stage, holder, footer);
    parts = { holder, footer, built: null };
    updateReview(state);
  }

  function updateReview(state) {
    const dry = state.dryRun;
    const review = state.review;
    const key = review ? review.id : `dry-${dry.status}`;
    if (!review) {
      if (parts.built !== key) {
        const text = h(doc, 'span', { class: 'small muted' });
        const bar = h(doc, 'div', { class: 'bar', role: 'progressbar', 'aria-label': 'Dry run', 'aria-valuemin': '0', 'aria-valuemax': '100' }, h(doc, 'span'));
        const error = h(doc, 'div', { class: 'notice danger', hidden: true });
        replace(parts.holder, h(doc, 'div', { class: 'view' }, h(doc, 'h2', { text: 'Dry run' }),
          h(doc, 'p', { class: 'lede', text: 'Counting what would go. Nothing is changed. You don’t have to wait: Delete now asks once and starts.' }),
          h(doc, 'div', { class: 'progress' }, text, bar), error));
        const back = h(doc, 'button', { class: 'btn quiet', type: 'button' }, icon(doc, 'chevronLeft', { size: 18 }), 'Chats');
        back.addEventListener('click', () => app.setStep('chats'));
        const retry = h(doc, 'button', { class: 'btn', type: 'button', text: 'Try again', hidden: true });
        retry.addEventListener('click', () => app.startDryRun());
        const now = h(doc, 'button', { class: 'btn danger', type: 'button', text: 'Delete now' });
        now.addEventListener('click', () => app.askToDelete());
        replace(parts.footer, back, h(doc, 'span', { class: 'grow' }), retry, now);
        Object.assign(parts, { built: key, text, bar, error, retry });
      }
      setText(parts.text, `${dry.done} of ${dry.total} chats counted`);
      parts.bar.firstChild.style.width = `${dry.total ? Math.round((dry.done / dry.total) * 100) : 0}%`;
      parts.error.hidden = dry.status !== 'failed';
      if (dry.status === 'failed') replace(parts.error, icon(doc, 'alert'), h(doc, 'p', { text: dry.error ?? 'The dry run stopped.' }));
      parts.retry.hidden = dry.status !== 'failed';
      return;
    }
    if (parts.built !== key) {
      const totals = review.totals;
      const fact = (label, value, danger = false) => h(doc, 'div', {}, h(doc, 'dt', { text: label }), h(doc, 'dd', { class: danger ? 'danger' : '', text: value }));
      const anyEstimate = review.items.some((item) => !item.expected.exact);
      const facts = h(doc, 'dl', { class: 'facts' },
        fact('Chats', formatCount(totals.conversations)),
        fact('My messages to delete', `${anyEstimate ? 'about ' : ''}${formatCount(totals.messages)}`, totals.messages > 0),
        totals.reactions ? fact('My reactions to remove', formatCount(totals.reactions)) : null,
        fact('Time, at this speed', review.estimateMs ? `about ${formatDuration(review.estimateMs)}` : 'under a minute'),
        fact('After', afterLine(totals)),
        fact('Account', review.accountName || 'This account'));
      const items = h(doc, 'ul', { class: 'list', 'aria-label': 'Chats in this run' }, review.items.map((item) => {
        const after = AFTER_ACTIONS[item.after]?.label ?? item.after;
        const extras = [item.extras.clearNote ? 'clear note' : null, item.extras.clearNickname ? 'remove nickname' : null].filter(Boolean);
        return h(doc, 'li', { class: 'plan-item' },
          h(doc, 'div', { class: 'top' }, h(doc, 'span', { class: 'name', text: item.name }),
            h(doc, 'span', { class: 'figure num', text: `${item.expected.exact ? '' : '~'}${formatCount(item.expected.messages)} go · ${formatCount(item.expected.kept)} stay` })),
          strip(doc, reviewCells(item.expected)),
          h(doc, 'span', { class: 'after', text: [after, ...extras].join(' · ') + (item.expected.reactions ? ` · ${item.expected.reactions} reactions` : '') }));
      }));
      const legend = h(doc, 'div', { class: 'legend', 'aria-hidden': 'true' },
        h(doc, 'span', {}, h(doc, 'i'), 'one of my messages that goes'), h(doc, 'span', {}, h(doc, 'i', { dataset: { s: 'kept' } }), 'stays'));
      const until = new Date(review.expiresAt).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
      const expires = h(doc, 'p', { class: 'small muted', text: `Only this plan can run, on this account, until ${until}. Change anything and it needs a new dry run.` });
      replace(parts.holder, h(doc, 'div', { class: 'view' }, h(doc, 'h2', { text: 'Review' }),
        h(doc, 'p', { class: 'lede', text: app.describeScope() }), facts, expires, legend), items);
      const back = h(doc, 'button', { class: 'btn quiet', type: 'button' }, icon(doc, 'chevronLeft', { size: 18 }), 'Chats');
      back.addEventListener('click', () => app.setStep('chats'));
      const label = totals.messages > 0 ? `Delete ${formatCount(totals.messages)} messages` : 'Run';
      const start = h(doc, 'button', { class: `btn ${totals.messages > 0 || totals.blocks || totals.unfriends ? 'danger' : 'primary'}`, type: 'button', text: label });
      // The start button sits near where "Dry run" was. It stays off for a
      // moment so a double click on "Dry run" can't land on it.
      const arming = { armed: false };
      start.addEventListener('click', () => { if (arming.armed) app.startRun(); });
      doc.defaultView?.setTimeout(() => {
        arming.armed = true;
        if (parts.start === start) start.disabled = !app.canStart();
      }, ARM_DELAY_MS);
      const reason = h(doc, 'span', { class: 'reason', 'aria-live': 'polite' });
      replace(parts.footer, reason, back, h(doc, 'span', { class: 'grow' }), start);
      Object.assign(parts, { built: key, start, reason, arming });
    }
    const ready = app.canStart();
    parts.start.disabled = !ready || !parts.arming.armed;
    let why = '';
    if (!ready && Date.now() >= review.expiresAt) why = 'This dry run is over 30 minutes old. Go back and press Delete.';
    setText(parts.reason, why);
    parts.reason.hidden = !why;
  }

  // ---- run and summary -----------------------------------------------------------
  function runRow(item) {
    const result = h(doc, 'span', { class: 'result' });
    const figure = h(doc, 'span', { class: 'figure num' });
    const cells = strip(doc, runCells({ deleted: 0, alreadyGone: 0, failed: 0, uncertain: 0, status: 'pending' }, item.expected.messages));
    const li = h(doc, 'li', { class: 'plan-item' },
      h(doc, 'div', { class: 'top' }, h(doc, 'span', { class: 'name', text: item.name }), figure), cells, result);
    return { li, result, figure, cells, item };
  }

  function buildRun(state) {
    const review = state.review;
    const title = h(doc, 'h2', { text: 'Running' });
    const line = h(doc, 'p', { class: 'run-line num', 'aria-live': 'off' });
    const waiting = h(doc, 'div', { class: 'notice warning', hidden: true, role: 'status' });
    const legend = h(doc, 'div', { class: 'legend', 'aria-hidden': 'true' },
      h(doc, 'span', {}, h(doc, 'i'), 'to go'), h(doc, 'span', {}, h(doc, 'i', { dataset: { s: 'done' } }), 'deleted'),
      h(doc, 'span', {}, h(doc, 'i', { dataset: { s: 'failed' } }), 'failed'), h(doc, 'span', {}, h(doc, 'i', { dataset: { s: 'uncertain' } }), 'uncertain'));
    const rows = review.items.map(runRow);
    const watch = h(doc, 'input', { type: 'checkbox', checked: state.settings.watch });
    watch.addEventListener('change', () => app.setSetting('watch', watch.checked));
    const pause = h(doc, 'button', { class: 'btn', type: 'button' });
    pause.addEventListener('click', () => (app.state.run?.status === 'paused' ? app.resume() : app.pause()));
    const skip = h(doc, 'button', { class: 'btn', type: 'button' }, icon(doc, 'skip', { size: 18 }), 'Skip chat');
    skip.addEventListener('click', () => app.skip());
    const stop = h(doc, 'button', { class: 'btn', type: 'button' }, icon(doc, 'stop', { size: 18 }), 'Stop');
    stop.addEventListener('click', () => app.stop());
    replace(stage,
      h(doc, 'div', { class: 'run-head' }, title, line, waiting, legend),
      h(doc, 'ul', { class: 'list', 'aria-label': 'Progress per chat' }, rows.map((row) => row.li)),
      h(doc, 'div', { class: 'after-list' }, h(doc, 'label', { class: 'check' }, watch,
        h(doc, 'span', {}, 'Watch it', h(doc, 'span', { class: 'hint', text: 'Opens each chat in Discord while it is cleaned. Discord marks it read.' })))),
      h(doc, 'div', { class: 'footer-bar' }, pause, skip, stop));
    parts = { title, line, waiting, pause, skip, stop, rows };
    updateRun(state);
  }

  function updateRun(state) {
    const run = state.run;
    if (!run || !parts.rows) return;
    const t = run.totals ?? {};
    const paused = run.status === 'paused';
    setText(parts.title, paused ? (run.need === 'captcha' ? 'Paused: Discord wants a captcha' : run.need === 'verification' ? 'Paused: verify your account' : 'Paused') : 'Running');
    const known = state.review.totals.known !== false;
    const expected = state.review.totals.messages;
    const done = (t.deleted ?? 0) + (t.alreadyGone ?? 0);
    const remaining = known ? Math.max(0, expected - done) : 0;
    const chatsLeft = run.tasks.filter((task) => ['pending', 'running'].includes(task.status)).length;
    const eta = !known ? `${formatCount(chatsLeft)} ${chatsLeft === 1 ? 'chat' : 'chats'} to go`
      : run.pace > 0 ? `about ${formatDuration((remaining / run.pace) * 60_000)} left` : 'working out the time left';
    const bad = (t.failed ?? 0) + (t.uncertain ?? 0);
    replace(parts.line,
      h(doc, 'span', {}, h(doc, 'strong', { text: formatCount(t.deleted ?? 0) }), ' deleted'),
      t.alreadyGone ? h(doc, 'span', {}, h(doc, 'strong', { text: formatCount(t.alreadyGone) }), ' already gone') : null,
      (t.skipped || t.kept) ? h(doc, 'span', {}, h(doc, 'strong', { text: formatCount((t.skipped ?? 0) + (t.kept ?? 0)) }), ' skipped or kept') : null,
      bad ? h(doc, 'span', { class: 'bad' }, h(doc, 'strong', { text: formatCount(bad) }), ' failed or uncertain') : null,
      h(doc, 'span', { text: paused ? 'paused' : `${run.pace} a minute, ${!known || remaining ? eta : 'nearly done'}` }),
      // Short slow-downs show here, in the line, so the list below never jumps.
      !paused && run.waiting?.reason?.startsWith('rate-limited') ? h(doc, 'span', { text: `waiting ${formatDuration(run.waiting.ms)}: Discord asked to slow down` }) : null);
    replace(parts.pause, icon(doc, paused ? 'play' : 'pause', { size: 18 }), paused ? 'Resume' : 'Pause');
    parts.pause.className = paused ? 'btn primary' : 'btn';
    let notice = null;
    if (run.need === 'captcha' && paused) notice = 'In Discord, delete one of your messages by hand and finish the captcha it shows, then press Resume. The toolbox never solves captchas.';
    else if (run.need === 'verification' && paused) notice = 'Discord wants you to verify your account. Do that in Discord, then press Resume.';
    else if (run.waiting?.reason === 'indexing') notice = `Waiting for Discord’s search to index this chat (${formatDuration(run.waiting.ms)}).`;
    parts.waiting.hidden = !notice;
    if (notice) replace(parts.waiting, icon(doc, 'alert'), h(doc, 'p', { text: notice }));
    parts.rows.forEach((row, index) => {
      const task = run.tasks[index];
      if (!task) return;
      row.li.dataset.state = task.status;
      if (task.status === 'running') row.li.setAttribute('aria-current', 'true'); else row.li.removeAttribute('aria-current');
      updateStrip(row.cells, runCells(task, row.item.expected.messages));
      const cleared = formatCount(task.deleted + task.alreadyGone);
      setText(row.figure, row.item.expected.known === false ? `${cleared} deleted` : `${cleared} of ${row.item.expected.exact ? '' : '~'}${formatCount(row.item.expected.messages)}`);
      const result = taskResult(task);
      setText(row.result, result.text + (task.reactions ? ` · ${task.reactions} reactions removed` : ''));
      row.result.dataset.tone = result.tone;
    });
  }

  function summarySentence(summary) {
    const t = summary.totals;
    const plural = (count, word) => `${formatCount(count)} ${word}${count === 1 ? '' : 's'}`;
    const chats = summary.tasks.length;
    const verified = summary.tasks.filter((task) => task.status === 'verified');
    const partial = summary.tasks.filter((task) => task.status !== 'verified');
    const afterRan = summary.tasks.filter((task) => task.afterDone.length).length;
    const parts = [];
    if (partial.length === 0) {
      parts.push(`${plural(t.deleted, 'message')} deleted and verified in ${plural(chats, 'chat')}.`);
      if (afterRan) parts.push(`After-actions ran for ${plural(afterRan, 'chat')}.`);
    } else if (partial.length === 1 && chats === 1) {
      const task = partial[0];
      const bits = [`${formatCount(task.deleted)} deleted`, task.failed ? `${formatCount(task.failed)} failed` : null, task.uncertain ? `${formatCount(task.uncertain)} uncertain` : null].filter(Boolean);
      parts.push(`${task.name} was ${task.status === 'skipped' ? 'skipped' : 'partly wiped'}: ${bits.join(', ')}.`);
      if (task.afterStatus === 'held') parts.push('Its after-action was held.');
    } else {
      parts.push(`${plural(t.deleted, 'message')} deleted in ${plural(chats, 'chat')}. ${formatCount(verified.length)} verified, ${formatCount(partial.length)} not fully cleaned.`);
      const held = summary.tasks.filter((task) => task.afterStatus === 'held').length;
      if (held) parts.push(`${plural(held, 'after-action')} held.`);
    }
    if (summary.status === 'stopped' && REASON_TEXT[summary.reason]) parts.push(REASON_TEXT[summary.reason]);
    return parts.join(' ');
  }

  function buildSummary(state) {
    const summary = state.summary;
    const t = summary.totals;
    const ok = summary.status === 'completed';
    const fact = (label, value, tone) => (value ? h(doc, 'div', {}, h(doc, 'dt', { text: label }), h(doc, 'dd', { class: tone ?? '', text: formatCount(value) })) : null);
    const download = h(doc, 'button', { class: 'btn', type: 'button' }, icon(doc, 'download', { size: 18 }), 'Download report');
    download.addEventListener('click', () => app.exportHistory('csv'));
    const done = h(doc, 'button', { class: 'btn primary', type: 'button', text: 'Back to chats' });
    done.addEventListener('click', () => app.backToChats());
    const items = h(doc, 'ul', { class: 'list', 'aria-label': 'Results per chat' }, summary.tasks.map((task, index) => {
      const result = taskResult(task);
      const expected = state.review?.items[index]?.expected.messages ?? task.deleted;
      const afterText = task.afterDone.length ? `After: ${task.afterDone.join(', ')}` : task.afterStatus === 'held' ? 'After-action held: the wipe was not verified' : '';
      return h(doc, 'li', { class: 'plan-item' },
        h(doc, 'div', { class: 'top' }, h(doc, 'span', { class: 'name', text: task.name }),
          h(doc, 'span', { class: 'figure num', text: `${formatCount(task.deleted)} deleted${task.failed ? ` · ${task.failed} failed` : ''}${task.uncertain ? ` · ${task.uncertain} uncertain` : ''}` })),
        strip(doc, runCells(task, expected)),
        h(doc, 'div', { class: 'foot' }, h(doc, 'span', { class: 'result', dataset: { tone: result.tone }, text: result.text }),
          afterText ? h(doc, 'span', { class: 'after', text: afterText }) : null));
    }));
    const facts = [fact('Already gone', t.alreadyGone), fact('Skipped or kept', t.skipped + t.kept), fact('Failed or uncertain', t.failed + t.uncertain, 'danger'),
      fact('Reactions removed', t.reactions), fact('Unpinned', t.unpinned)].filter(Boolean);
    replace(stage,
      h(doc, 'div', { class: 'view' }, h(doc, 'h2', { text: ok ? 'Done' : 'Run ended' }),
        h(doc, 'div', { class: `notice ${ok ? 'ok' : 'warning'}` }, icon(doc, ok ? 'check' : 'alert'), h(doc, 'p', { text: summarySentence(summary) })),
        facts.length ? h(doc, 'dl', { class: 'facts' }, facts) : null),
      items,
      h(doc, 'div', { class: 'footer-bar' }, download, h(doc, 'span', { class: 'grow' }), done));
    parts = {};
  }

  const builders = { chats: buildChats, scope: buildScope, after: buildAfter, review: buildReview, run: buildRun, summary: buildSummary };
  const updaters = { chats: updateChats, scope: updateScope, review: updateReview, run: updateRun };

  function update(state, reason) {
    if (state.phase !== 'ready') return;
    const step = state.step;
    if (current !== step || (step === 'chats' && reason === 'step')) {
      current = step;
      builders[step](state);
      return;
    }
    if (step === 'chats') updateChats(state, { reset: reason === 'filter' });
    else updaters[step]?.(state);
  }

  return { element, update };
}

return Object.freeze({ monthYear, AVATAR_COLORS, avatarColor, avatarFor, strip, updateStrip, reviewCells, runCells, taskResult, createDmCleanerView });
})();
localModules["src/ui/views/action-flow.js"] = (() => {
const { h, replace, setText } = localModules["src/ui/dom.js"];
const { icon } = localModules["src/ui/icons.js"];
const { formatDuration } = localModules["src/engine/pacer.js"];
const { formatCount } = localModules["src/engine/review.js"];
const { REASON_TEXT } = localModules["src/ui/app.js"];
// The run and summary shared by People, Tidy up and History undo. The one
// confirm before the run is the panel's confirm sheet.






const ACTION_LABELS = Object.freeze({
  unfriend: 'Unfriend',
  block: 'Block',
  unblock: 'Unblock',
  ignore: 'Ignore',
  unignore: 'Unignore',
  'cancel-request': 'Cancel the request',
  'decline-request': 'Decline the request',
  'clear-note': 'Clear my note',
  'clear-nickname': 'Remove the nickname',
  close: 'Close the DM',
  leave: 'Leave the group',
  'leave-silent': 'Leave the group silently',
  mute: 'Mute',
  reopen: 'Reopen the DM',
  refriend: 'Send a friend request',
  'reject-request': 'Clear the message request',
  'mark-read': 'Mark read',
});


function resultFor(task) {
  if (task.status === 'running') return { text: 'Working…', tone: 'info' };
  if (task.status === 'pending') return { text: 'Waiting', tone: 'info' };
  if (task.status === 'skipped') return { text: 'Skipped', tone: 'warn' };
  if (task.after?.status === 'failed') return { text: `Failed${task.reason ? ` (${task.reason.replace(/^after-/, '')})` : ''}`, tone: 'bad' };
  if (task.after?.status === 'done') return { text: 'Done', tone: 'ok' };
  return { text: 'Not done', tone: 'warn' };
}

function createActionFlow({ doc, app, tool, backLabel = 'Back' }) {
  const element = h(doc, 'div', { class: 'stage' });
  let built = null;
  let parts = {};

  function buildRun(review) {
    const title = h(doc, 'h2', { text: 'Working' });
    const line = h(doc, 'p', { class: 'run-line num' });
    const waiting = h(doc, 'div', { class: 'notice warning', hidden: true, role: 'status' });
    const rows = review.items.map((item) => {
      const result = h(doc, 'span', { class: 'result' });
      const li = h(doc, 'li', { class: 'plan-item' }, h(doc, 'div', { class: 'top' },
        h(doc, 'span', { class: 'name', text: item.name }), h(doc, 'span', { class: 'figure', text: ACTION_LABELS[item.action] ?? item.action })), result);
      return { li, result };
    });
    const pause = h(doc, 'button', { class: 'btn', type: 'button' });
    pause.addEventListener('click', () => (app.state.run?.status === 'paused' ? app.resume() : app.pause()));
    const skip = h(doc, 'button', { class: 'btn', type: 'button' }, icon(doc, 'skip', { size: 18 }), 'Skip');
    skip.addEventListener('click', () => app.skip());
    const stop = h(doc, 'button', { class: 'btn', type: 'button' }, icon(doc, 'stop', { size: 18 }), 'Stop');
    stop.addEventListener('click', () => app.stop());
    replace(element, h(doc, 'div', { class: 'run-head' }, title, line, waiting),
      h(doc, 'ul', { class: 'list', 'aria-label': 'Progress' }, rows.map((row) => row.li)),
      h(doc, 'div', { class: 'footer-bar' }, pause, skip, stop));
    parts = { title, line, waiting, rows, pause };
  }

  function updateRun(run) {
    if (!run) return;
    const paused = run.status === 'paused';
    setText(parts.title, paused ? (run.need === 'captcha' ? 'Paused: Discord wants a captcha' : run.need === 'verification' ? 'Paused: verify your account' : 'Paused') : 'Working');
    const done = run.tasks.filter((task) => task.after?.status === 'done').length;
    const slow = !paused && run.waiting?.reason?.startsWith('rate-limited') ? ` · waiting ${formatDuration(run.waiting.ms)}: Discord asked to slow down` : '';
    setText(parts.line, `${formatCount(done)} of ${formatCount(run.tasks.length)} done${paused ? ' · paused' : ''}${slow}`);
    replace(parts.pause, icon(doc, paused ? 'play' : 'pause', { size: 18 }), paused ? 'Resume' : 'Pause');
    parts.pause.className = paused ? 'btn primary' : 'btn';
    let notice = null;
    if (run.need === 'captcha' && paused) notice = 'Do one of these steps by hand in Discord and finish the captcha it shows, then press Resume. The toolbox never solves captchas.';
    else if (run.need === 'verification' && paused) notice = 'Discord wants you to verify your account. Do that in Discord, then press Resume.';
    parts.waiting.hidden = !notice;
    if (notice) replace(parts.waiting, icon(doc, 'alert'), h(doc, 'p', { text: notice }));
    parts.rows.forEach((row, index) => {
      const task = run.tasks[index];
      if (!task) return;
      const result = resultFor(task);
      setText(row.result, result.text);
      row.result.dataset.tone = result.tone;
      row.li.dataset.state = task.status;
    });
  }

  function buildSummary(review, summary) {
    const done = summary.tasks.filter((task) => task.afterStatus === 'done').length;
    const ok = summary.status === 'completed' && done === summary.tasks.length;
    const sentence = `${formatCount(done)} of ${formatCount(summary.tasks.length)} change${summary.tasks.length === 1 ? '' : 's'} done.${ok ? '' : ` ${REASON_TEXT[summary.reason] ?? ''}`}`;
    const list = h(doc, 'ul', { class: 'list', 'aria-label': 'Results' }, summary.tasks.map((task, index) => {
      const result = resultFor({ ...task, after: { status: task.afterStatus } });
      return h(doc, 'li', { class: 'plan-item' },
        h(doc, 'div', { class: 'top' }, h(doc, 'span', { class: 'name', text: task.name }), h(doc, 'span', { class: 'figure', text: ACTION_LABELS[review.items[index]?.action] ?? '' })),
        h(doc, 'span', { class: 'result', dataset: { tone: result.tone }, text: result.text }));
    }));
    const download = h(doc, 'button', { class: 'btn', type: 'button' }, icon(doc, 'download', { size: 18 }), 'Download report');
    download.addEventListener('click', () => app.exportHistory('csv'));
    const close = h(doc, 'button', { class: 'btn primary', type: 'button', text: 'Done' });
    close.addEventListener('click', () => app.closeActionFlow(tool));
    replace(element,
      h(doc, 'div', { class: 'view' }, h(doc, 'h2', { text: ok ? 'Done' : 'Run ended' }),
        h(doc, 'div', { class: `notice ${ok ? 'ok' : 'warning'}` }, icon(doc, ok ? 'check' : 'alert'), h(doc, 'p', { text: sentence.trim() }))),
      list, h(doc, 'div', { class: 'footer-bar' }, download, h(doc, 'span', { class: 'grow' }), close));
    parts = {};
  }

  return {
    element,
    active: (state) => state.actions[tool]?.step !== 'pick',
    update(state) {
      const flow = state.actions[tool];
      if (!flow || flow.step === 'pick') {
        built = null;
        return;
      }
      const key = `${flow.step}:${flow.review?.id}`;
      if (built !== key) {
        built = key;
        if (flow.step === 'run') buildRun(flow.review);
        else if (flow.step === 'summary') buildSummary(flow.review, flow.summary ?? state.summary);
      }
      if (flow.step === 'run') updateRun(state.runTool === tool ? state.run : null);
    },
  };
}

return Object.freeze({ ACTION_LABELS, createActionFlow });
})();
localModules["src/ui/views/basic.js"] = (() => {
const { h, replace } = localModules["src/ui/dom.js"];
const { icon } = localModules["src/ui/icons.js"];
const { formatCount } = localModules["src/engine/review.js"];
const { REASON_TEXT } = localModules["src/ui/app.js"];
const { THEN_CHOICES } = localModules["src/ui/cleaner-choices.js"];
const { createActionFlow } = localModules["src/ui/views/action-flow.js"];
// First run, the loading/sign-in gate, Settings and History.







function createFirstRunView({ doc, app }) {
  const accept = h(doc, 'button', { class: 'btn primary', type: 'button', text: 'I understand' });
  accept.addEventListener('click', () => app.acknowledgeFirstRun());
  const point = (name, text, risk = false) => h(doc, 'li', { class: risk ? 'risk' : '' }, icon(doc, name), h(doc, 'span', { text }));
  const element = h(doc, 'div', { class: 'stage' }, h(doc, 'div', { class: 'first-run' },
    h(doc, 'h2', { text: 'Before you start' }),
    h(doc, 'ul', {},
      point('check', 'Discord Toolbox deletes your own messages in the DMs you pick, then can close, unfriend, block, ignore or leave. Each run shows what goes and asks once before it starts.'),
      point('alert', 'Deleted messages can’t be recovered, by you or by Discord.', true),
      point('alert', 'Discord’s terms don’t allow automating user accounts. Using this tool puts your account at risk.', true),
      point('info', 'It keeps to Discord’s rate limits and stops for captchas, but it can’t remove that risk.'),
      point('check', 'Nothing leaves your browser. Your sign-in stays in memory and is only ever sent to Discord.'))),
    h(doc, 'div', { class: 'footer-bar' }, accept));
  return { element, update() {} };
}

function createGateView({ doc, app }) {
  const element = h(doc, 'div', { class: 'view' });
  let last = null;
  return {
    element,
    update(state) {
      const key = `${state.phase}:${state.error}`;
      if (key === last) return;
      last = key;
      if (state.phase === 'loading' || state.phase === 'starting') {
        replace(element, h(doc, 'h2', { text: 'Loading your DMs' }),
          h(doc, 'div', { class: 'bar', 'data-indeterminate': 'true', role: 'progressbar', 'aria-label': 'Loading' }, h(doc, 'span')));
      } else if (state.phase === 'signed-out') {
        const retry = h(doc, 'button', { class: 'btn', type: 'button', text: 'Try again' });
        retry.addEventListener('click', () => app.retry());
        replace(element, h(doc, 'h2', { text: 'Not signed in' }),
          h(doc, 'p', { class: 'lede', text: 'Sign in to Discord in this tab, then reload the page. Discord Toolbox only works in Discord in the browser, not in the desktop app.' }), retry);
      } else if (state.phase === 'error') {
        const retry = h(doc, 'button', { class: 'btn', type: 'button', text: 'Try again' });
        retry.addEventListener('click', () => app.retry());
        replace(element, h(doc, 'h2', { text: 'Discord didn’t answer' }), h(doc, 'p', { class: 'lede', text: state.error ?? 'Something went wrong while loading.' }), retry);
      }
    },
  };
}

function segmented(doc, label, options, value, onChange) {
  const group = h(doc, 'div', { class: 'seg', role: 'radiogroup', 'aria-label': label });
  const buttons = options.map(([key, text]) => {
    const button = h(doc, 'button', { type: 'button', role: 'radio', 'aria-checked': String(key === value), tabIndex: key === value ? 0 : -1, text });
    button.addEventListener('click', () => onChange(key));
    return button;
  });
  group.addEventListener('keydown', (event) => {
    const index = buttons.findIndex((button) => button.tabIndex === 0);
    const step = event.key === 'ArrowRight' || event.key === 'ArrowDown' ? 1 : event.key === 'ArrowLeft' || event.key === 'ArrowUp' ? -1 : 0;
    if (!step) return;
    event.preventDefault();
    const next = buttons[(index + step + buttons.length) % buttons.length];
    next.click();
  });
  group.append(...buttons);
  return { group, set(next) { buttons.forEach((button, index) => { const on = options[index][0] === next; button.setAttribute('aria-checked', String(on)); button.tabIndex = on ? 0 : -1; }); } };
}

function createSettingsView({ doc, app }) {
  const s = app.state.settings;
  const speed = segmented(doc, 'Speed', [['careful', 'Careful'], ['normal', 'Normal']], s.speed, (value) => app.setSetting('speed', value));
  const theme = segmented(doc, 'Theme', [['auto', 'Follow Discord'], ['light', 'Light'], ['dark', 'Dark']], s.theme, (value) => app.setSetting('theme', value));
  const check = (key, label, hint) => {
    const input = h(doc, 'input', { type: 'checkbox', checked: s[key] === true });
    input.addEventListener('change', () => app.setSetting(key, input.checked));
    return { input, node: h(doc, 'label', { class: 'check' }, input, h(doc, 'span', {}, label, hint ? h(doc, 'span', { class: 'hint', text: hint }) : null)) };
  };
  // Same choices and words as DM Cleaner's "Then".
  const thenValue = (value) => (THEN_CHOICES.some((choice) => choice.id === value) ? value : 'keep');
  const after = h(doc, 'select', { class: 'input', id: 'dt-default-then' },
    THEN_CHOICES.map((choice) => h(doc, 'option', { value: choice.id, text: choice.label })));
  after.value = thenValue(s.defaultAfter);
  after.addEventListener('change', () => app.setSetting('defaultAfter', after.value));
  const skip = check('skipPinned', 'Skip pinned messages by default');
  const notes = check('notifications', 'Notify me when a run ends', 'A Tampermonkey notification.');
  const keys = check('shortcut', 'Alt+Shift+D opens and closes the panel');
  const reset = h(doc, 'button', { class: 'btn', type: 'button', text: 'Reset settings' });
  reset.addEventListener('click', () => app.resetSettings());
  const pasted = h(doc, 'textarea', { class: 'input', placeholder: 'Usernames or user IDs, one per line', 'aria-label': 'People to star' });
  const starPasted = h(doc, 'button', { class: 'btn small', type: 'button', text: 'Star these people' });
  const starResult = h(doc, 'p', { class: 'small muted', 'aria-live': 'polite' });
  starPasted.addEventListener('click', async () => {
    const result = await app.starPasted(pasted.value);
    starResult.textContent = `Starred ${result.matched}.${result.unknown.length ? ` Not found: ${result.unknown.slice(0, 5).join(', ')}${result.unknown.length > 5 ? '…' : ''}.` : ''}`;
    if (result.matched) pasted.value = '';
  });
  const starFriends = h(doc, 'button', { class: 'btn small', type: 'button', text: 'Star all my current friends' });
  starFriends.addEventListener('click', async () => { starResult.textContent = `Starred ${await app.starAllFriends()} friends.`; });
  const starredList = h(doc, 'ul', { class: 'list' });
  const autoList = h(doc, 'ul', { class: 'list' });
  const autoDays = h(doc, 'input', { class: 'input num-input num', type: 'number', min: '1', value: '30', 'aria-label': 'Days to keep' });
  const autoAdd = h(doc, 'button', { class: 'btn small', type: 'button', text: 'Add the chats selected in DM Cleaner' });
  autoAdd.addEventListener('click', async () => {
    const chats = app.selectedConversations();
    if (!chats.length) {
      app.setStatus('Select chats in DM Cleaner first, then add them here.', 'error');
      return;
    }
    for (const chat of chats) await app.setAutoClean(chat.id, chat.name, Number(autoDays.value) || 30);
    app.setStatus(`Auto-clean set for ${chats.length} chat${chats.length === 1 ? '' : 's'}.`, 'ok');
  });
  const autoNow = h(doc, 'button', { class: 'btn small', type: 'button', text: 'Check now' });
  autoNow.addEventListener('click', () => app.runAutoCleanIfDue({ force: true }));
  const element = h(doc, 'div', { class: 'view' },
    h(doc, 'div', { class: 'section' }, h(doc, 'h2', { text: 'Speed' }), speed.group,
      h(doc, 'p', { class: 'lede', text: 'Careful is the default. There is no faster setting: Discord limits deletes per chat, and going faster only earns waits.' })),
    h(doc, 'div', { class: 'section' }, h(doc, 'h2', { text: 'Starred' }),
      h(doc, 'p', { class: 'lede', text: 'Starred people and chats are never touched by any tool. Stars are kept for this Discord account only.' }),
      pasted, h(doc, 'div', { class: 'row-flex' }, starPasted, starFriends), starResult, starredList),
    h(doc, 'div', { class: 'section' }, h(doc, 'h2', { text: 'Defaults' }),
      h(doc, 'div', { class: 'field' }, h(doc, 'label', { for: 'dt-default-then', text: 'Then, in DM Cleaner' }), after), skip.node),
    h(doc, 'div', { class: 'section' }, h(doc, 'h2', { text: 'Rolling auto-clean' }),
      h(doc, 'p', { class: 'lede', text: 'Keeps only your last days of messages in the chats you choose. It checks at most once a day while Discord is open, deletes at most 500 messages a day, logs to History and shows a summary. It never closes, blocks or unfriends, and starred chats are skipped.' }),
      autoList, h(doc, 'div', { class: 'row-flex' }, h(doc, 'label', { class: 'row-flex' }, autoDays, h(doc, 'span', { class: 'small muted', text: 'days kept' })), autoAdd, autoNow)),
    h(doc, 'div', { class: 'section' }, h(doc, 'h2', { text: 'Look and keys' }), theme.group, notes.node, keys.node),
    h(doc, 'div', { class: 'section' }, reset));
  let lastWhitelist = null;
  let lastAuto = null;
  return {
    element,
    update(state) {
      if (state.autoClean !== lastAuto) {
        lastAuto = state.autoClean;
        const entries = Object.entries(state.autoClean ?? {});
        replace(autoList, entries.length ? entries.map(([channelId, entry]) => {
          const days = h(doc, 'input', { class: 'input num-input num', type: 'number', min: '1', value: String(entry.days), 'aria-label': `Days kept in ${entry.name}` });
          days.addEventListener('change', () => app.setAutoClean(channelId, entry.name, Number(days.value) || entry.days));
          const remove = h(doc, 'button', { class: 'icon-btn', type: 'button', 'aria-label': `Stop auto-clean in ${entry.name}` }, icon(doc, 'close'));
          remove.addEventListener('click', () => app.setAutoClean(channelId, entry.name, null));
          const checked = entry.lastRunAt ? `checked ${new Date(entry.lastRunAt).toLocaleDateString()}` : 'not checked yet';
          return h(doc, 'li', { class: 'chat', style: { gridTemplateColumns: 'minmax(0,1fr) auto 44px', paddingLeft: '0' } },
            h(doc, 'div', { class: 'main' }, h(doc, 'span', { class: 'name', text: entry.name }), h(doc, 'span', { class: 'meta', text: checked })), days, remove);
        }) : h(doc, 'li', { class: 'small muted', text: 'No chats use auto-clean.', style: { padding: '8px 0' } }));
      }
      speed.set(state.settings.speed);
      theme.set(state.settings.theme);
      after.value = thenValue(state.settings.defaultAfter);
      skip.input.checked = state.settings.skipPinned;
      notes.input.checked = state.settings.notifications;
      keys.input.checked = state.settings.shortcut;
      if (state.whitelist !== lastWhitelist) {
        lastWhitelist = state.whitelist;
        const entries = [
          ...Object.entries(state.whitelist.users).map(([id, entry]) => ({ kind: 'user', id, label: entry.label || id })),
          ...Object.entries(state.whitelist.channels).map(([id, entry]) => ({ kind: 'channel', id, label: entry.label ? `Group: ${entry.label}` : id })),
        ];
        replace(starredList, entries.length ? entries.map((entry) => {
          const remove = h(doc, 'button', { class: 'icon-btn', type: 'button', 'aria-label': `Unstar ${entry.label}` }, icon(doc, 'close'));
          remove.addEventListener('click', () => app.unstar(entry.kind, entry.id));
          return h(doc, 'li', { class: 'chat', style: { gridTemplateColumns: 'minmax(0,1fr) 44px', paddingLeft: '0' } },
            h(doc, 'span', { class: 'name', text: entry.label }), remove);
        }) : h(doc, 'li', { class: 'small muted', text: 'Nobody is starred yet.', style: { padding: '8px 0' } }));
      }
    },
  };
}

function createHistoryView({ doc, app }) {
  const list = h(doc, 'ul', { class: 'log', 'aria-label': 'Runs' });
  const json = h(doc, 'button', { class: 'btn small', type: 'button' }, icon(doc, 'download', { size: 16 }), 'JSON');
  json.addEventListener('click', () => app.exportHistory('json'));
  const csv = h(doc, 'button', { class: 'btn small', type: 'button' }, icon(doc, 'download', { size: 16 }), 'CSV');
  csv.addEventListener('click', () => app.exportHistory('csv'));
  const clear = h(doc, 'button', { class: 'btn small quiet', type: 'button', text: 'Clear History' });
  let armed = false;
  clear.addEventListener('click', () => {
    if (!armed) {
      armed = true;
      clear.textContent = 'Press again to clear';
      setTimeout(() => { armed = false; clear.textContent = 'Clear History'; }, 4000);
      return;
    }
    armed = false;
    clear.textContent = 'Clear History';
    app.clearHistory();
  });
  const backups = h(doc, 'div', { class: 'stack' });
  const flow = createActionFlow({ doc, app, tool: 'undo', backLabel: 'History' });
  const picker = h(doc, 'div', { class: 'view flush' },
    h(doc, 'div', { class: 'view' },
      h(doc, 'p', { class: 'lede', text: 'Every run and dry run: what was picked, what was verified, and why it ended. Message text and your sign-in are never stored.' }),
      h(doc, 'div', { class: 'row-flex' }, json, csv, clear), backups),
    list);
  const element = h(doc, 'div', { class: 'stage' }, picker, flow.element);
  let last = null;
  return {
    element,
    update(state) {
      flow.update(state);
      const active = flow.active(state);
      picker.hidden = active;
      flow.element.hidden = !active;
      if (state.history === last) return;
      last = state.history;
      replace(backups, state.friendBackups.length ? (() => {
        const button = h(doc, 'button', { class: 'btn small', type: 'button' }, icon(doc, 'download', { size: 16 }), `Friend list saved ${new Date(state.friendBackups[0].savedAt).toLocaleDateString()}`);
        button.addEventListener('click', () => app.downloadFriendBackup(0));
        return h(doc, 'div', { class: 'row-flex' }, button, h(doc, 'span', { class: 'small muted', text: `${formatCount(state.friendBackups[0].friends.length)} friends` }));
      })() : null);
      replace(list, state.history.length ? state.history.map((run) => {
        const when = new Date(run.startedAt || run.endedAt).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' });
        const n = (count, word) => `${formatCount(count)} ${word}${count === 1 ? '' : 's'}`;
        const title = run.kind === 'dry-run' ? `Dry run: ${n(run.reviewed.conversations ?? 0, 'chat')}, ${n(run.reviewed.messages ?? 0, 'message')}`
          : `Run: ${formatCount(run.totals.deleted ?? 0)} deleted in ${n(run.results.length, 'chat')}`;
        const detail = run.kind === 'dry-run' ? 'Nothing was changed.'
          : `${REASON_TEXT[run.reason] ?? run.reason}${run.totals.failed || run.totals.uncertain ? ` ${formatCount((run.totals.failed ?? 0) + (run.totals.uncertain ?? 0))} failed or uncertain.` : ''}`;
        const undoable = run.kind !== 'dry-run' ? app.undoItems(run) : [];
        let undo = null;
        if (undoable.length) {
          undo = h(doc, 'button', { class: 'btn small', type: 'button' }, icon(doc, 'undo', { size: 16 }), `Undo ${formatCount(undoable.length)}…`);
          undo.addEventListener('click', () => app.prepareUndo(run.id));
        }
        const label = { 'dm-cleaner': 'DM Cleaner', people: 'People', tidy: 'Tidy up', undo: 'Undo', 'auto-clean': 'Auto-clean' }[run.tool] ?? run.tool;
        return h(doc, 'li', {}, h(doc, 'strong', { text: run.kind === 'dry-run' ? title : `${label}: ${title.replace(/^Run: /, '')}` }), h(doc, 'span', { class: 'when', text: when }),
          h(doc, 'span', { class: 'small muted', text: `${run.scope} ${detail}` }), undo ? h(doc, 'div', { class: 'row-flex' }, undo) : null);
      }) : h(doc, 'li', { class: 'small muted', text: 'No runs yet. Dry runs and runs appear here.' }));
    },
  };
}

return Object.freeze({ createFirstRunView, createGateView, createSettingsView, createHistoryView });
})();
localModules["src/ui/views/people.js"] = (() => {
const { h, replace, setText } = localModules["src/ui/dom.js"];
const { icon } = localModules["src/ui/icons.js"];
const { formatCount } = localModules["src/engine/review.js"];
const { createActionFlow, ACTION_LABELS } = localModules["src/ui/views/action-flow.js"];
const { createSelectBar } = localModules["src/ui/select-bar.js"];
const { avatarFor, monthYear } = localModules["src/ui/views/dm-cleaner.js"];
const { renderIfChanged, stableOrder, syncChildren } = localModules["src/ui/stable-list.js"];
// People: friends, requests, blocked and ignored, with bulk actions that ask
// once, in the same confirm sheet as DM Cleaner, then run.








const LISTS = [
  { id: 'friends', label: 'Friends', match: (row) => row.type === 1, actions: ['unfriend', 'block', 'ignore', 'clear-note', 'clear-nickname'] },
  { id: 'requests', label: 'Requests', match: (row) => row.type === 3 || row.type === 4, actions: ['cancel-or-decline', 'ignore', 'block'] },
  { id: 'blocked', label: 'Blocked', match: (row) => row.type === 2, actions: ['unblock', 'clear-note'] },
  { id: 'ignored', label: 'Ignored', match: (row) => row.ignored, actions: ['unignore', 'block'] },
];

function createPeopleView({ doc, app }) {
  const flow = createActionFlow({ doc, app, tool: 'people', backLabel: 'People' });
  const picker = h(doc, 'div', { class: 'view flush' });
  const element = h(doc, 'div', { class: 'stage' }, picker, flow.element);
  const local = { list: 'friends', search: '', neverMessaged: false, selection: new Set(), action: 'unfriend', last: null };
  let rowsByKey = new Map();
  let order = [];
  let resetOrder = true;

  const listCounts = [];
  const listButtons = LISTS.map((entry) => {
    const count = h(doc, 'span', { class: 'seg-count num' });
    listCounts.push(count);
    const button = h(doc, 'button', { type: 'button', role: 'radio', 'aria-checked': String(entry.id === local.list), tabIndex: entry.id === local.list ? 0 : -1 }, entry.label, count);
    button.addEventListener('click', () => {
      local.list = entry.id;
      local.selection.clear();
      local.action = entry.actions[0];
      resetOrder = true;
      rebuildActions();
      render(app.state);
    });
    return button;
  });
  const lists = h(doc, 'div', { class: 'seg seg-full', role: 'radiogroup', 'aria-label': 'Which people' }, listButtons);
  lists.addEventListener('keydown', (event) => {
    const step = event.key === 'ArrowRight' ? 1 : event.key === 'ArrowLeft' ? -1 : 0;
    if (!step) return;
    event.preventDefault();
    const index = LISTS.findIndex((entry) => entry.id === local.list);
    const next = listButtons[(index + step + LISTS.length) % LISTS.length];
    next.click();
    next.focus();
  });
  const search = h(doc, 'input', { class: 'input', type: 'search', placeholder: 'Search people', 'aria-label': 'Search people' });
  search.addEventListener('input', () => { local.search = search.value; resetOrder = true; render(app.state); });
  const never = h(doc, 'input', { type: 'checkbox' });
  never.addEventListener('change', () => { local.neverMessaged = never.checked; resetOrder = true; render(app.state); });
  const neverLabel = h(doc, 'label', { class: 'check' }, never, h(doc, 'span', {}, 'Never messaged', h(doc, 'span', { class: 'hint', text: 'You never sent them a message.' })));
  const mutuals = h(doc, 'button', { class: 'toggle', type: 'button' }, icon(doc, 'users', { size: 16 }), 'Mutual servers');
  mutuals.addEventListener('click', () => app.loadMutuals(visibleRows(app.state).map((row) => row.userId)));

  const unfriendNever = h(doc, 'button', { class: 'pick-option', type: 'button' }, icon(doc, 'chevronRight', { size: 18 }),
    h(doc, 'span', {}, h(doc, 'strong', { text: 'Unfriend people I’ve never messaged' }), h(doc, 'span', { class: 'hint', text: 'Ticks every friend you never wrote to. Nothing changes until you confirm.' })));
  unfriendNever.addEventListener('click', () => {
    local.list = 'friends';
    local.neverMessaged = true;
    never.checked = true;
    resetOrder = true;
    local.action = 'unfriend';
    rebuildActions();
    local.selection = new Set(visibleRows(app.state).filter((row) => !row.protected).map((row) => row.userId));
    render(app.state);
  });
  const cleanSlate = h(doc, 'button', { class: 'pick-option', type: 'button' }, icon(doc, 'chevronRight', { size: 18 }),
    h(doc, 'span', {}, h(doc, 'strong', { text: 'Clean slate' }), h(doc, 'span', { class: 'hint', text: 'Opens DM Cleaner with every chat except starred ones: wipe and close, friends kept.' })));
  cleanSlate.addEventListener('click', () => { app.applyPick('clean-slate'); app.openTab?.('cleaner'); });
  const exitPlan = h(doc, 'button', { class: 'pick-option', type: 'button' }, icon(doc, 'chevronRight', { size: 18 }),
    h(doc, 'span', {}, h(doc, 'strong', { text: 'Exit plan for one person' }), h(doc, 'span', { class: 'hint', text: 'Select one person first. Wipes your side of your DM, clears your note and nickname, blocks them and closes the DM.' })));
  exitPlan.addEventListener('click', () => {
    if (local.selection.size !== 1) {
      app.setStatus('Select exactly one person for an exit plan.', 'error');
      return;
    }
    app.exitPlan([...local.selection][0]);
  });
  const presets = h(doc, 'div', { class: 'panel-body', id: 'dt-people-presets', hidden: true }, unfriendNever, cleanSlate, exitPlan);
  const presetsToggle = h(doc, 'button', { class: 'toggle', type: 'button', 'aria-expanded': 'false', 'aria-controls': 'dt-people-presets' },
    icon(doc, 'star', { size: 16 }), 'Presets');
  presetsToggle.addEventListener('click', () => {
    presets.hidden = !presets.hidden;
    presetsToggle.setAttribute('aria-expanded', String(!presets.hidden));
  });

  const selectBar = createSelectBar(doc, {
    onChange: (on) => {
      const rows = visibleRows(app.state).filter((row) => !row.protected);
      if (on) rows.forEach((row) => local.selection.add(row.userId));
      else local.selection.clear();
      render(app.state);
    },
  });
  const list = h(doc, 'ul', { class: 'list', 'aria-label': 'People' });
  const empty = h(doc, 'p', { class: 'empty', hidden: true });
  const actionSelect = h(doc, 'select', { class: 'input', 'aria-label': 'Action for the ticked people' });
  actionSelect.addEventListener('change', () => { local.action = actionSelect.value; render(app.state); });
  const go = h(doc, 'button', { class: 'btn primary go', type: 'button', text: 'Apply' });
  go.addEventListener('click', () => startReview());
  replace(picker,
    h(doc, 'div', { class: 'view tight' }, lists,
      h(doc, 'div', { class: 'search' }, icon(doc, 'search'), search),
      h(doc, 'div', { class: 'tool-row' }, presetsToggle, mutuals), presets, neverLabel),
    selectBar.element, list, empty,
    h(doc, 'div', { class: 'footer-bar' }, h(doc, 'div', { class: 'grow' }, actionSelect), go));

  function rebuildActions() {
    const entry = LISTS.find((item) => item.id === local.list);
    replace(actionSelect, entry.actions.map((action) => h(doc, 'option', {
      value: action, text: action === 'cancel-or-decline' ? 'Cancel or decline the request' : ACTION_LABELS[action],
    })));
    if (!entry.actions.includes(local.action)) local.action = entry.actions[0];
    actionSelect.value = local.action;
    neverLabel.hidden = local.list !== 'friends';
  }

  function visibleRows(state) {
    const entry = LISTS.find((item) => item.id === local.list);
    const needle = local.search.trim().toLowerCase();
    return app.peopleRows().filter((row) => entry.match(row)
      && (!needle || `${row.name} ${row.username}`.toLowerCase().includes(needle))
      && (!local.neverMessaged || local.list !== 'friends' || row.mine === 0))
      .sort((a, b) => (b.lastActivityAt ?? 0) - (a.lastActivityAt ?? 0) || a.name.localeCompare(b.name));
  }

  function startReview() {
    const rows = visibleRows(app.state).filter((row) => local.selection.has(row.userId) && !row.protected);
    if (!rows.length) {
      app.setStatus('Select at least one person first.', 'error');
      return;
    }
    app.prepareActionReview('people', rows.map((row) => ({
      userId: row.userId,
      name: row.name,
      status: row.type === 1 ? 'friend' : row.type === 2 ? 'blocked' : 'none',
      action: local.action === 'cancel-or-decline' ? (row.type === 4 ? 'cancel-request' : 'decline-request') : local.action,
    })));
  }

  function buildRow(row) {
    const checkbox = h(doc, 'input', { type: 'checkbox' });
    // No preventDefault (it made the browser restore the old tick after the
    // render); the render sets the box to the real selection.
    const toggle = (event) => {
      const rows = visibleRows(app.state);
      const on = !local.selection.has(row.userId);
      if (event.shiftKey && local.last) {
        const ids = rows.map((entry) => entry.userId);
        const [a, b] = [ids.indexOf(local.last), ids.indexOf(row.userId)].sort((x, y) => x - y);
        if (a >= 0) rows.slice(a, b + 1).filter((entry) => !entry.protected).forEach((entry) => (on ? local.selection.add(entry.userId) : local.selection.delete(entry.userId)));
      } else if (on) local.selection.add(row.userId);
      else local.selection.delete(row.userId);
      local.last = row.userId;
      render(app.state);
    };
    checkbox.addEventListener('click', toggle);
    const name = h(doc, 'span', { class: 'name' });
    const meta = h(doc, 'span', { class: 'meta' });
    const figure = h(doc, 'span', { class: 'mine num' });
    const star = h(doc, 'button', { class: 'icon-btn star', type: 'button' });
    star.addEventListener('click', (event) => {
      event.stopPropagation();
      app.toggleStarUser(row.userId, row.name);
    });
    const li = h(doc, 'li', { class: 'chat' }, h(doc, 'label', { class: 'pick' }, checkbox),
      avatarFor(doc, { kind: 'dm', userId: row.userId, id: row.userId, name: row.name, recipients: [] }), h(doc, 'div', { class: 'main' }, name, meta), figure, star);
    // The path is fixed when the click starts: the star's icon is redrawn
    // during the click, and a redrawn target no longer knows it was a star.
    li.addEventListener('click', (event) => {
      if (event.composedPath().some((node) => node.classList?.contains('star') || node.classList?.contains('pick')) || checkbox.disabled) return;
      if (doc.defaultView?.getSelection?.()?.toString()) return;
      toggle(event);
    });
    return { li, checkbox, name, meta, figure, star };
  }

  function render(state) {
    if (flow.active(state)) return;
    const everyone = app.peopleRows();
    listButtons.forEach((button, index) => {
      const entry = LISTS[index];
      const on = entry.id === local.list;
      button.setAttribute('aria-checked', String(on));
      button.tabIndex = on ? 0 : -1;
      const total = everyone.filter(entry.match).length;
      setText(listCounts[index], formatCount(total));
      button.setAttribute('aria-label', `${entry.label}, ${total}`);
    });
    const rows = visibleRows(state);
    const byKey = new Map(rows.map((row) => [row.userId, row]));
    // People keep their place while background counting fills in figures.
    const keys = stableOrder(order, rows.map((row) => row.userId), { reset: resetOrder });
    resetOrder = false;
    for (const key of keys) {
      const row = byKey.get(key);
      let parts = rowsByKey.get(row.userId);
      if (!parts) {
        parts = buildRow(row);
        rowsByKey.set(row.userId, parts);
      }
      const selected = local.selection.has(row.userId) && !row.protected;
      parts.li.dataset.selected = String(selected);
      parts.li.dataset.protected = String(row.protected);
      parts.checkbox.checked = selected;
      parts.checkbox.disabled = row.protected;
      parts.checkbox.setAttribute('aria-label', row.protected ? `${row.name} is starred and never touched` : `Select ${row.name}`);
      setText(parts.name, row.name);
      const bits = [row.username ? `@${row.username}` : null,
        row.type === 3 ? 'sent you a request' : row.type === 4 ? `request sent${row.since ? ` ${monthYear(row.since)}` : ''}` : null,
        row.lastActivityAt ? `last DM ${monthYear(row.lastActivityAt)}` : 'no DM',
        row.hasNote ? 'note' : null, row.nickname ? `nickname “${row.nickname}”` : null,
        row.mutuals !== null ? `${row.mutuals} mutual server${row.mutuals === 1 ? '' : 's'}` : null].filter(Boolean);
      setText(parts.meta, bits.join(' · '));
      renderIfChanged(parts.figure, String(row.mine), () => {
        if (row.mine === 0) replace(parts.figure, h(doc, 'span', { class: 'small muted', text: 'never messaged' }));
        else if (Number.isInteger(row.mine)) replace(parts.figure, h(doc, 'strong', { text: formatCount(row.mine) }), h(doc, 'span', { class: 'small muted', text: 'mine' }));
        else replace(parts.figure, h(doc, 'span', { class: 'small muted', text: '' }));
      });
      renderIfChanged(parts.star, `${row.protected}|${row.name}`, () => {
        parts.star.setAttribute('aria-pressed', String(row.protected));
        parts.star.setAttribute('aria-label', row.protected ? `Unstar ${row.name}` : `Star ${row.name}: never touch`);
        replace(parts.star, icon(doc, 'star', { filled: row.protected }));
      });
    }
    if (keys.join() !== order.join()) {
      syncChildren(list, keys.map((key) => rowsByKey.get(key).li));
      order = keys;
    }
    // People who are gone from the list, or starred, drop out of the selection.
    for (const key of [...local.selection]) if (!keys.includes(key) || byKey.get(key)?.protected) local.selection.delete(key);
    const selectable = rows.filter((row) => !row.protected).length;
    selectBar.update({ selected: local.selection.size, selectable, label: `Select all ${formatCount(selectable)}`, countText: `${formatCount(local.selection.size)} ticked` });
    // The button names what it does: "Unfriend 3", "Block 1".
    const verb = local.action === 'cancel-or-decline' ? 'Cancel or decline' : (ACTION_LABELS[local.action] ?? 'Apply').replace(/^(Clear|Remove) (my|the) /, '$1 ');
    setText(go, local.selection.size ? `${verb} ${formatCount(local.selection.size)}` : verb);
    go.className = `btn go ${['unfriend', 'block'].includes(local.action) ? 'danger' : 'primary'}`;
    go.disabled = local.selection.size === 0 || app.isRunning();
    empty.hidden = rows.length > 0;
    setText(empty, local.search || local.neverMessaged ? 'Nobody matches.' : 'Nobody here.');
  }

  rebuildActions();
  return {
    element,
    shown: () => app.loadNotes?.(),
    update(state) {
      flow.update(state);
      const active = flow.active(state);
      picker.hidden = active;
      flow.element.hidden = !active;
      if (!active && state.phase === 'ready') render(state);
    },
  };
}

return Object.freeze({ createPeopleView });
})();
localModules["src/ui/views/tidy.js"] = (() => {
const { h, replace, setText } = localModules["src/ui/dom.js"];
const { icon } = localModules["src/ui/icons.js"];
const { formatCount } = localModules["src/engine/review.js"];
const { createActionFlow, ACTION_LABELS } = localModules["src/ui/views/action-flow.js"];
const { createSelectBar } = localModules["src/ui/select-bar.js"];
const { monthYear } = localModules["src/ui/views/dm-cleaner.js"];
const { stableOrder, syncChildren } = localModules["src/ui/stable-list.js"];
// Tidy up: close, leave, clear requests and mark read. Nothing is deleted.








const DAY = 86_400_000;

function tasks(app, settings) {
  const conversations = app.state.conversations.filter((c) => !app.isProtected(c));
  const openDms = conversations.filter((c) => c.open && c.kind === 'dm');
  const groups = conversations.filter((c) => c.open && c.kind === 'group');
  const people = app.peopleRows().filter((row) => !row.protected);
  const now = Date.now();
  const toRow = (c, action) => ({
    key: c.id, channelId: c.id, userId: c.userId, kind: c.kind, name: c.name, action, lastMessageId: c.lastMessageId,
    meta: c.lastActivityAt ? `last message ${monthYear(c.lastActivityAt)}` : 'no messages',
  });
  return [
    { id: 'empty', label: 'Close empty DMs', hint: 'Open DMs with no messages at all.', rows: openDms.filter((c) => !c.lastMessageId).map((c) => toRow(c, 'close')) },
    {
      id: 'quiet', label: `Close DMs quiet for ${settings.quietMonths} months`, hint: 'Open DMs with no messages since then.', setting: 'quietMonths',
      rows: openDms.filter((c) => c.lastActivityAt && now - c.lastActivityAt > settings.quietMonths * 30 * DAY).map((c) => toRow(c, 'close')),
    },
    { id: 'deleted', label: 'Close DMs with deleted accounts', hint: 'The account no longer exists.', rows: openDms.filter((c) => c.status === 'deleted').map((c) => toRow(c, 'close')) },
    // Nothing is ticked to start with: leaving is hard to undo, so each group is picked by hand.
    { id: 'groups', label: 'Leave group chats', hint: 'Tick the group chats to leave.', rows: groups.map((c) => toRow(c, settings.leaveSilently ? 'leave-silent' : 'leave')), leave: true, pickByHand: true },
    { id: 'empty-groups', label: 'Leave empty group chats', hint: 'Group chats with no messages.', rows: groups.filter((c) => !c.lastMessageId).map((c) => toRow(c, settings.leaveSilently ? 'leave-silent' : 'leave')), leave: true },
    {
      id: 'outgoing', label: `Cancel requests older than ${settings.requestDays} days`, hint: 'Friend requests you sent that were never answered.', setting: 'requestDays',
      rows: people.filter((row) => row.type === 4 && (!row.since || now - row.since > settings.requestDays * DAY))
        .map((row) => ({ key: row.userId, userId: row.userId, kind: 'dm', name: row.name, action: 'cancel-request', meta: row.since ? `sent ${monthYear(row.since)}` : 'sent' })),
    },
    {
      id: 'incoming', label: 'Decline incoming requests', hint: 'Friend requests people sent you.',
      rows: people.filter((row) => row.type === 3).map((row) => ({ key: row.userId, userId: row.userId, kind: 'dm', name: row.name, action: 'decline-request', meta: row.username ? `@${row.username}` : '' })),
    },
    { id: 'message-requests', label: 'Clear message requests', hint: 'DMs from people you never accepted.', rows: conversations.filter((c) => c.messageRequest).map((c) => toRow(c, 'reject-request')) },
    { id: 'read', label: 'Mark all DMs read', hint: 'Clears the unread dot on every open DM and group.', rows: conversations.filter((c) => c.open && c.lastMessageId).map((c) => toRow(c, 'mark-read')) },
  ];
}

function createTidyView({ doc, app }) {
  const flow = createActionFlow({ doc, app, tool: 'tidy', backLabel: 'Tidy up' });
  const picker = h(doc, 'div', { class: 'view flush' });
  const element = h(doc, 'div', { class: 'stage' }, picker, flow.element);
  const local = { task: 'empty', selection: new Set(), settings: { quietMonths: 12, requestDays: 30, leaveSilently: true }, lastTask: null };

  const taskList = h(doc, 'select', { class: 'input', 'aria-label': 'What to tidy' });
  taskList.addEventListener('change', () => { chosen = true; local.task = taskList.value; render(); });
  const taskHint = h(doc, 'p', { class: 'hint task-hint' });
  const options = h(doc, 'div', { class: 'stack' });
  const list = h(doc, 'ul', { class: 'list', 'aria-label': 'Items' });
  const selectBar = createSelectBar(doc, {
    onChange: (on) => {
      if (on) current().rows.forEach((row) => local.selection.add(row.key));
      else local.selection.clear();
      render();
    },
  });
  const go = h(doc, 'button', { class: 'btn primary go', type: 'button', text: 'Apply' });
  go.addEventListener('click', () => {
    const rows = current().rows.filter((row) => local.selection.has(row.key));
    if (rows.length) app.prepareActionReview('tidy', rows);
  });
  const empty = h(doc, 'p', { class: 'empty', hidden: true });
  replace(picker,
    h(doc, 'div', { class: 'view tight' },
      h(doc, 'p', { class: 'lede', text: 'Nothing here deletes messages. Starred chats are skipped.' }), taskList, taskHint, options),
    selectBar.element, list, empty,
    h(doc, 'div', { class: 'footer-bar' }, h(doc, 'span', { class: 'grow' }), go));

  const current = () => tasks(app, local.settings).find((task) => task.id === local.task);

  function renderOptions(task) {
    const nodes = [];
    if (task.setting) {
      const input = h(doc, 'input', { class: 'input num-input num', type: 'number', min: '1', value: local.settings[task.setting], 'aria-label': task.setting === 'quietMonths' ? 'Months' : 'Days' });
      input.addEventListener('change', () => {
        local.settings[task.setting] = Math.max(1, Number(input.value) || 1);
        local.lastTask = null;
        render();
      });
      nodes.push(h(doc, 'label', { class: 'row-flex', style: { minHeight: '44px' } }, input, h(doc, 'span', { text: task.setting === 'quietMonths' ? 'months without messages' : 'days since the request' })));
    }
    if (task.leave) {
      const silent = h(doc, 'input', { type: 'checkbox', checked: local.settings.leaveSilently });
      // Same groups either way, so the ticks stay.
      silent.addEventListener('change', () => { local.settings.leaveSilently = silent.checked; render(); });
      nodes.push(h(doc, 'label', { class: 'check' }, silent, h(doc, 'span', {}, 'Leave silently', h(doc, 'span', { class: 'hint', text: 'Others don’t see a “left the group” notice.' }))));
    }
    replace(options, nodes);
  }

  let chosen = false;
  // Options and rows are built once and updated in place: rebuilding them on
  // every background tick closed an open dropdown and dropped clicks.
  const optionsById = new Map();
  const rowsByKey = new Map();
  let order = [];
  function buildTaskRow(key) {
    const box = h(doc, 'input', { type: 'checkbox' });
    box.addEventListener('change', () => { if (box.checked) local.selection.add(key); else local.selection.delete(key); render(); });
    const name = h(doc, 'span', { class: 'name' });
    const meta = h(doc, 'span', { class: 'meta' });
    const action = h(doc, 'span', { class: 'small muted', style: { paddingRight: '12px' } });
    const li = h(doc, 'li', { class: 'chat', style: { gridTemplateColumns: '44px minmax(0, 1fr) auto' } },
      h(doc, 'label', { class: 'pick' }, box), h(doc, 'div', { class: 'main' }, name, meta), action);
    li.addEventListener('click', (event) => {
      if (event.composedPath().some((node) => node.classList?.contains('pick'))) return;
      box.checked = !box.checked;
      box.dispatchEvent(new Event('change'));
    });
    return { li, box, name, meta, action };
  }

  function render() {
    const all = tasks(app, local.settings);
    if (!chosen && app.state.progress.counting === 'done') {
      chosen = true;
      local.task = (all.find((task) => task.rows.length > 0) ?? all[0]).id;
    }
    for (const task of all) {
      let option = optionsById.get(task.id);
      if (!option) {
        option = h(doc, 'option', { value: task.id });
        optionsById.set(task.id, option);
        taskList.append(option);
      }
      const label = `${task.label} (${formatCount(task.rows.length)})`;
      if (option.textContent !== label) option.textContent = label;
    }
    if (taskList.value !== local.task) taskList.value = local.task;
    const task = all.find((entry) => entry.id === local.task);
    setText(taskHint, task.hint);
    let reset = false;
    if (local.lastTask !== task.id) {
      local.lastTask = task.id;
      local.selection = new Set(task.pickByHand ? [] : task.rows.map((row) => row.key));
      renderOptions(task);
      reset = true;
    }
    for (const key of [...local.selection]) if (!task.rows.some((row) => row.key === key)) local.selection.delete(key);
    const byKey = new Map(task.rows.map((row) => [row.key, row]));
    const keys = stableOrder(order, task.rows.map((row) => row.key), { reset });
    for (const key of keys) {
      const row = byKey.get(key);
      let parts = rowsByKey.get(key);
      if (!parts) {
        parts = buildTaskRow(key);
        rowsByKey.set(key, parts);
      }
      const on = local.selection.has(key);
      parts.box.checked = on;
      parts.box.setAttribute('aria-label', `Include ${row.name}`);
      parts.li.dataset.selected = String(on);
      setText(parts.name, row.name);
      setText(parts.meta, row.meta);
      setText(parts.action, ACTION_LABELS[row.action]);
    }
    if (keys.join() !== order.join()) {
      syncChildren(list, keys.map((key) => rowsByKey.get(key).li));
      order = keys;
    }
    selectBar.update({ selected: local.selection.size, selectable: task.rows.length, label: `Select all ${formatCount(task.rows.length)}`, countText: `${formatCount(local.selection.size)} ticked` });
    // The button names what it does: "Leave 2", "Mark 12 read".
    const n = formatCount(local.selection.size);
    const verbs = { close: `Close ${n}`, leave: `Leave ${n}`, 'leave-silent': `Leave ${n}`, 'cancel-request': `Cancel ${n}`, 'decline-request': `Decline ${n}`, 'reject-request': `Clear ${n}`, 'mark-read': `Mark ${n} read` };
    setText(go, local.selection.size ? (verbs[task.rows[0]?.action] ?? `Apply ${n}`) : 'Apply');
    go.className = `btn go ${task.leave ? 'danger' : 'primary'}`;
    go.disabled = local.selection.size === 0 || app.isRunning();
    empty.hidden = task.rows.length > 0;
    setText(empty, 'Nothing to tidy here.');
  }

  return {
    element,
    update(state) {
      flow.update(state);
      const active = flow.active(state);
      picker.hidden = active;
      flow.element.hidden = !active;
      if (!active && state.phase === 'ready' && state.view === 'tidy') render();
    },
    shown: ({ task } = {}) => {
      if (task) {
        chosen = true;
        local.task = task;
      }
      render();
    },
  };
}

return Object.freeze({ createTidyView });
})();
localModules["src/main.js"] = (() => {
const { AbortedError } = localModules["src/engine/pacer.js"];
const { createPlatform, STORAGE_KEYS } = localModules["src/platform/tampermonkey.js"];
const { createApp } = localModules["src/ui/app.js"];
const { ROOT_ID, createShell } = localModules["src/ui/shell.js"];
const { createDmCleanerView } = localModules["src/ui/views/dm-cleaner.js"];
const { createFirstRunView, createGateView, createHistoryView, createSettingsView } = localModules["src/ui/views/basic.js"];
const { createPeopleView } = localModules["src/ui/views/people.js"];
const { createTidyView } = localModules["src/ui/views/tidy.js"];
// Entry point: mounts the toolbox once per tab.









async function main(global = globalThis) {
  const doc = global.document;
  if (!doc || doc.getElementById(ROOT_ID)) return null;
  if (global.top !== global.self) return null;
  const platform = createPlatform({ global, doc });
  const page = global.unsafeWindow ?? null;
  platform.openChannel = (channelId) => {
    if (!page?.history) return;
    page.history.pushState({}, '', `/channels/@me/${channelId}`);
    page.dispatchEvent(new page.PopStateEvent('popstate'));
  };
  // The panel QA page (never Discord) may speed pacing up for screenshots.
  const qa = global.__DT_QA__ && global.location?.hostname === '127.0.0.1' ? global.__DT_QA__ : null;
  const sleep = qa?.timeScale ? (ms, signal) => new Promise((resolve, reject) => {
    const timer = global.setTimeout(resolve, Math.max(0, ms * qa.timeScale));
    signal?.addEventListener?.('abort', () => { global.clearTimeout(timer); reject(new AbortedError(String(signal.reason ?? 'aborted'))); }, { once: true });
  }) : undefined;
  const app = createApp({ platform, ...(sleep ? { sleep } : {}) });
  const context = { doc, app, platform };
  const views = {
    firstRun: createFirstRunView(context),
    gate: createGateView(context),
    cleaner: createDmCleanerView(context),
    people: createPeopleView(context),
    tidy: createTidyView(context),
    history: createHistoryView(context),
    settings: createSettingsView(context),
  };
  const layout = (await platform.get(STORAGE_KEYS.layout, null)) ?? {};
  const shell = createShell({
    doc, app, platform, views, layout,
    saveLayout: (value) => { platform.set(STORAGE_KEYS.layout, value); },
  });
  app.openTab = (id, options) => shell.selectTab(id, options);
  doc.documentElement.append(shell.host);
  shell.render();
  app.start().catch((error) => {
    app.state.phase = 'error';
    app.state.error = String(error?.message ?? error).slice(0, 200);
    shell.render();
  });
  if (qa) qa.handle = { app, shell };
  return { app, shell };
}

return Object.freeze({ main });
})();
localModules['src/main.js'].main(globalThis);
})();
