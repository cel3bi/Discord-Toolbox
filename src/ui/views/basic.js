// First run, the loading/sign-in gate, Settings and History.

import { h, replace } from '../dom.js';
import { icon } from '../icons.js';
import { formatCount } from '../../engine/review.js';
import { REASON_TEXT } from '../app.js';
import { THEN_CHOICES } from '../cleaner-choices.js';
import { createActionFlow } from './action-flow.js';

export function createFirstRunView({ doc, app }) {
  const accept = h(doc, 'button', { class: 'btn primary', type: 'button', text: 'I understand' });
  accept.addEventListener('click', () => app.acknowledgeFirstRun());
  const point = (name, text, risk = false) => h(doc, 'li', { class: risk ? 'risk' : '' }, icon(doc, name), h(doc, 'span', { text }));
  const element = h(doc, 'div', { class: 'stage' }, h(doc, 'div', { class: 'first-run' },
    h(doc, 'h2', { text: 'Before you start' }),
    h(doc, 'ul', {},
      point('check', 'Discord Toolbox deletes your own messages in the DMs you pick, then can close, unfriend, block, ignore or leave. Every run starts as a dry run you review.'),
      point('alert', 'Deleted messages can’t be recovered, by you or by Discord.', true),
      point('alert', 'Discord’s terms don’t allow automating user accounts. Using this tool puts your account at risk.', true),
      point('info', 'It keeps to Discord’s rate limits and stops for captchas, but it can’t remove that risk.'),
      point('check', 'Nothing leaves your browser. Your sign-in stays in memory and is only ever sent to Discord.'))),
    h(doc, 'div', { class: 'footer-bar' }, accept));
  return { element, update() {} };
}

export function createGateView({ doc, app }) {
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

export function createSettingsView({ doc, app }) {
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

export function createHistoryView({ doc, app }) {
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
    h(doc, 'div', { class: 'view' }, h(doc, 'h2', { text: 'History' }),
      h(doc, 'p', { class: 'lede', text: 'Every run and dry run: what was reviewed, what was verified, and why it ended. Message text and your sign-in are never stored.' }),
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
