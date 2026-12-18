// Saves run progress after each verified batch so a reload loses nothing.
// A restored run always comes back paused and must be reviewed again: stored
// state never restores permission. It keeps counts and IDs, never message text
// or the sign-in token.

import { isSnowflake } from './snowflake.js';

export const CHECKPOINT_VERSION = 1;
export const MAX_JOBS = 20;

const JOB_STATUSES = new Set(['running', 'paused', 'stopped', 'completed', 'partial']);
const TASK_STATUSES = new Set(['pending', 'running', 'verified', 'partial', 'skipped', 'failed', 'uncertain']);
const AFTER_STATUSES = new Set(['pending', 'done', 'skipped', 'failed', 'held']);
export const REASONS = new Set([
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

export function sanitizeJob(job) {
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
export function createCheckpointStore({ storage, now = Date.now, timeoutMs = 10_000 }) {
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
