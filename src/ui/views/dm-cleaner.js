// DM Cleaner: find and tick chats, choose what goes and what happens after,
// then Delete: one confirm and it runs, as in Insta Toolbox. The dry run is
// an optional look first. Forms are built once per step so typing never loses
// focus; live parts (counts, progress, strips) update in place.

import { h, replace, setText } from '../dom.js';
import { icon } from '../icons.js';
import { STATUS_LABELS } from '../../engine/conversations.js';
import { formatDuration } from '../../engine/pacer.js';
import { QUICK_PICKS } from '../../engine/presets.js';
import { AFTER_ACTIONS, formatCount } from '../../engine/review.js';
import { REASON_TEXT } from '../app.js';
import { afterSummary, DELETE_CHOICES, deleteChoice, SHOW, showCount, showFor, THEN_CHOICES } from '../cleaner-choices.js';
import { ARM_DELAY_MS, afterLine } from '../confirm-sheet.js';
import { createSelectBar } from '../select-bar.js';
import { renderIfChanged, stableOrder, syncChildren } from '../stable-list.js';

const STRIP_CELLS = 24;
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export const monthYear = (ms) => {
  if (!ms) return '';
  const date = new Date(ms);
  return `${MONTHS[date.getUTCMonth()]} ${date.getUTCFullYear()}`;
};

// Muted fills kept away from the state colours (green, amber, red, violet) and
// from the teal accent; white initials stay above 4.5:1 on each.
export const AVATAR_COLORS = Object.freeze(['#4a5f80', '#7a5646', '#7e4f68', '#56606f', '#665a86', '#3f6470', '#6e5a3d', '#5b4f6e']);

export function avatarColor(id) {
  let hash = 0x811c9dc5;
  for (const ch of String(id)) hash = Math.imul(hash ^ ch.charCodeAt(0), 0x01000193) >>> 0;
  return AVATAR_COLORS[hash % AVATAR_COLORS.length];
}

export function avatarFor(doc, conversation) {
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

export function strip(doc, cells) {
  const element = h(doc, 'div', { class: 'strip', 'aria-hidden': 'true' });
  for (const value of cells) element.append(h(doc, 'i', { dataset: { s: value } }));
  return element;
}

export function updateStrip(element, cells) {
  while (element.children.length < cells.length) element.append(element.ownerDocument.createElement('i'));
  while (element.children.length > cells.length) element.lastChild.remove();
  const nodes = element.children;
  cells.forEach((value, index) => { if (nodes[index].dataset.s !== value) nodes[index].dataset.s = value; });
}

// Review: how much of the chat's own messages go (filled) vs stay (outlined).
export function reviewCells(expected) {
  const total = expected.messages + expected.kept;
  if (total === 0) return ['empty'];
  if (total <= STRIP_CELLS) {
    return Array.from({ length: total }, (_, index) => (index < expected.messages ? 'go' : 'kept'));
  }
  const go = Math.max(expected.messages > 0 ? 1 : 0, Math.round((expected.messages / total) * STRIP_CELLS));
  return Array.from({ length: STRIP_CELLS }, (_, index) => (index < go ? 'go' : 'kept'));
}

// Run: cleared blocks outlined, failures red, uncertain violet, the rest filled.
export function runCells(task, expected) {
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

export function taskResult(task) {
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

export function createDmCleanerView({ doc, app }) {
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
