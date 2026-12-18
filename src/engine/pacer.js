// Paces requests. Discord's web replies carry no rate-limit budget headers,
// so the pacer keeps its own spacing and slows down when Discord answers 429.

export const PROFILES = Object.freeze({
  careful: Object.freeze({ read: 800, search: 2000, write: 1500, relationship: 3000 }),
  normal: Object.freeze({ read: 450, search: 1300, write: 1000, relationship: 2000 }),
});

export const KINDS = Object.freeze(['read', 'search', 'write', 'relationship']);
const MAX_MULTIPLIER = 4;
const RECOVER_AFTER = 20;

export class AbortedError extends Error {
  constructor(reason = 'aborted') {
    super(reason);
    this.name = 'AbortedError';
  }
}

export function abortableSleep(ms, signal) {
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

export function createPacer({ profile = 'careful', now = Date.now, sleep = abortableSleep } = {}) {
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

export function formatDuration(ms) {
  const totalSeconds = Math.max(0, Math.round(ms / 1000));
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const secs = totalSeconds % 60;
  if (hours) return `${hours} h ${minutes} min`;
  if (minutes) return `${minutes} min${secs && minutes < 10 ? ` ${secs} s` : ''}`;
  return `${secs} s`;
}
