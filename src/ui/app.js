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
import { paced } from '../engine/requests.js';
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
