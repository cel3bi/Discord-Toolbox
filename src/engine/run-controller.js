// Runs one frozen review. It deletes only the user's own messages, verifies
// every reply, runs after-actions only after a verified wipe, and saves a
// checkpoint after each batch. It never solves a captcha or works around a
// block: it pauses and hands the step back to the user.

import { compileRegex, messageInScope, searchBounds } from './filters.js';
import { AbortedError } from './pacer.js';
import { paced } from './requests.js';
import { grantMatches } from './review.js';
import { compareSnowflakes } from './snowflake.js';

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

export function afterSteps(item) {
  const steps = [];
  if (item.extras?.clearNote) steps.push('clear-note');
  if (item.extras?.clearNickname) steps.push('clear-nickname');
  if (item.action) steps.push(item.action);
  else steps.push(...(MAIN_STEPS[item.after] ?? []));
  return steps;
}

export function createRunController({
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
