// The app layer: state, actions and wiring between the engine, storage and
// the panel. Views read state and call actions; only this file starts runs.

import { createCheckpointStore } from '../engine/checkpoint-store.js';
import { createDiscordClient } from '../engine/discord-client.js';
import { createDiscovery } from '../engine/discovery.js';
import { readPackageChannels } from '../engine/data-package.js';
import { backupFileName, collectConversation, toBackupHtml, toBackupJson } from '../engine/exporter.js';
import { describeScope, matchesConversationFilter, normalizeScope } from '../engine/filters.js';
import { createHistoryLog, friendsToCsv, runsToCsv } from '../engine/history-log.js';
import { createPacer, formatDuration } from '../engine/pacer.js';
import { estimateRunMs, planConversation } from '../engine/planner.js';
import { applyQuickPick, quickPick } from '../engine/presets.js';
import { authorizeRun, createReview, resolveAfterAction } from '../engine/review.js';
import { createRunController } from '../engine/run-controller.js';
import { safeErrorText } from '../engine/redact.js';
import { createWhitelist, resolvePastedPeople } from '../engine/whitelist.js';
import { STORAGE_KEYS } from '../platform/tampermonkey.js';

export const DEFAULT_SETTINGS = Object.freeze({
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

export const REASON_TEXT = Object.freeze({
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

export function createApp({ platform, now = Date.now, sleep } = {}) {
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
    typed: '',
    run: null,
    summary: null,
    interrupted: null,
    history: [],
    friendBackups: [],
    status: { text: '', tone: 'info' },
    view: 'cleaner',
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
      onWait: (info) => { if (info.reason !== 'indexing') setStatus(`Discord asked to slow down. Waiting ${formatDuration(info.ms)}.`); },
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
    state.phase = 'ready';
    emit('phase');
    findInBackground();
  }

  function findInBackground() {
    background?.abort();
    background = new AbortController();
    const { signal } = background;
    (async () => {
      try {
        await discovery.findClosedWithPeople({ signal });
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
    if (step !== 'chats' && selectedConversations().length === 0) {
      setStatus('Pick at least one chat first.', 'error');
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
  async function startDryRun() {
    dryAbort?.abort();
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
    state.typed = '';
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
  }

  function setTyped(text) {
    state.typed = text;
    emit('typed');
  }

  function canStart() {
    const review = state.review;
    if (!review || state.run) return false;
    if (now() >= review.expiresAt) return false;
    if (review.confirmation.required) {
      const normalize = (value) => String(value).trim().toUpperCase().replace(/\s+/g, ' ').replace(/,/g, '');
      return normalize(state.typed) === normalize(review.confirmation.phrase);
    }
    return true;
  }

  // ---- run ------------------------------------------------------------------
  async function startRun() {
    const review = state.review;
    if (!canStart()) return;
    let grant;
    try {
      const me = await readClient.me();
      grant = authorizeRun(review, { typed: state.typed, accountId: me.user?.id ?? null, now: now() });
    } catch (error) {
      const text = { 'review-expired': 'This review expired. Run the dry run again. Nothing was changed.',
        'account-changed': 'The Discord account changed. Nothing was changed.',
        'phrase-mismatch': 'The confirmation does not match. Nothing was changed.' }[error.message] ?? 'The run could not start. Nothing was changed.';
      setStatus(text, 'error');
      return;
    }
    background?.abort();
    if (review.totals.unfriends > 0 && discovery) {
      const friends = [...discovery.relationships().values()].filter((r) => r.type === 1 && r.user)
        .map((r) => ({ id: r.id, username: r.user.username, globalName: r.user.globalName }));
      try {
        const backup = await history.saveFriendBackup(review.accountId, friends);
        platform.download(`discord-toolbox-friends-${new Date(now()).toISOString().slice(0, 10)}.csv`, friendsToCsv(backup), 'text/csv');
      } catch {
        setStatus('The friend list backup could not be saved. Nothing was changed.', 'error');
        return;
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
    state.summary = null;
    state.run = { status: 'running', reason: null, currentIndex: 0, tasks: [], totals: {}, pace: 0, waiting: null, need: null, startedAt: now() };
    state.step = 'run';
    emit('step');
    controller = createRunController({
      client: writeClient,
      pacer: pacerFor(state.settings.speed),
      review,
      grant,
      checkpoints,
      backup,
      now,
      verifyAccount: async () => (await readClient.me()).user?.id ?? null,
      onEvent: (event) => onRunEvent(event),
    });
    const summary = await controller.start();
    await finishRun(summary);
  }

  let lastWatched = null;
  function onRunEvent(event) {
    const run = state.run;
    if (!run) return;
    run.status = event.status;
    run.reason = event.reason;
    run.currentIndex = event.currentIndex;
    run.tasks = event.tasks;
    run.totals = event.totals;
    run.pace = event.pace;
    run.waiting = event.waiting;
    if (event.type === 'needs-user') run.need = event.need;
    if (event.type === 'resumed') run.need = null;
    const expected = state.review.totals.messages || 1;
    const done = (event.totals.deleted ?? 0) + (event.totals.alreadyGone ?? 0);
    title.set(event.status === 'paused' ? 'paused' : `${Math.min(100, Math.floor((done / expected) * 100))}%`);
    if (state.settings.watch && event.type === 'task-start') {
      const id = state.review.items[event.currentIndex]?.channelId;
      if (id && id !== lastWatched) {
        lastWatched = id;
        platform.openChannel?.(id);
      }
    }
    emit('run');
  }

  async function finishRun(summary) {
    controller = null;
    title.set('');
    state.summary = summary;
    state.run = { ...state.run, status: summary.status, reason: summary.reason, tasks: summary.tasks, totals: summary.totals };
    state.step = 'summary';
    const review = state.review;
    try {
      await history.record({
        id: `run-${review.id}-${summary.startedAt}`,
        accountId: review.accountId, tool: review.tool, kind: 'run',
        startedAt: summary.startedAt, endedAt: summary.endedAt, reason: summary.reason,
        scope: describeScope(review.scope), reviewed: review.totals, totals: summary.totals,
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
    if (state.settings.notifications) {
      platform.notify('Discord Toolbox', `${REASON_TEXT[summary.reason] ?? 'Run ended.'} Deleted ${summary.totals.deleted.toLocaleString('en-US')} messages.`);
    }
    emit('step');
    if (discovery) {
      discovery.countAll(review.items.map((item) => item.channelId).filter(Boolean)).then(() => emit('discovery')).catch(() => {});
    }
  }

  function backToChats() {
    state.step = 'chats';
    state.review = null;
    state.summary = null;
    state.run = null;
    state.typed = '';
    state.selection.clear();
    state.activePick = null;
    state.pickNote = null;
    emit('step');
  }

  async function discardInterrupted() {
    if (!state.interrupted) return;
    await checkpoints.discard(state.interrupted.review.id).catch(() => {});
    state.interrupted = null;
    emit('interrupted');
  }

  // Rebuilds the selection from the interrupted run's unfinished chats; the
  // user then goes through the dry run and review again.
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
    state.step = 'review';
    emit('step');
    startDryRun();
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

  return {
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
    setTyped,
    canStart,
    startRun,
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
}
