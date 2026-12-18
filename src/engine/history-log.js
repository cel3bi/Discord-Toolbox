// History: what each run reviewed, what it verified, and why it ended.
// It never stores message text or the sign-in token.

import { isSnowflake } from './snowflake.js';

export const HISTORY_VERSION = 1;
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

export function sanitizeRun(run) {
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

export function createHistoryLog({ storage, now = Date.now }) {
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

export function toCsv(rows, columns) {
  const lines = [columns.map((column) => csvCell(column.label)).join(',')];
  for (const row of rows) lines.push(columns.map((column) => csvCell(column.value(row))).join(','));
  return `${lines.join('\r\n')}\r\n`;
}

export function runsToCsv(runs) {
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

export function friendsToCsv(backup) {
  return toCsv(backup.friends, [
    { label: 'User ID', value: (friend) => friend.id },
    { label: 'Username', value: (friend) => friend.username },
    { label: 'Display name', value: (friend) => friend.globalName ?? '' },
  ]);
}
