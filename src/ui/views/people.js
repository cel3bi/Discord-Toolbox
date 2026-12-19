// People: friends, requests, blocked and ignored, with bulk actions that ask
// once, in the same confirm sheet as DM Cleaner, then run.

import { h, replace, setText } from '../dom.js';
import { icon } from '../icons.js';
import { formatCount } from '../../engine/review.js';
import { createActionFlow, ACTION_LABELS } from './action-flow.js';
import { createSelectBar } from '../select-bar.js';
import { avatarFor, monthYear } from './dm-cleaner.js';
import { renderIfChanged, stableOrder, syncChildren } from '../stable-list.js';

const LISTS = [
  { id: 'friends', label: 'Friends', match: (row) => row.type === 1, actions: ['unfriend', 'block', 'ignore', 'clear-note', 'clear-nickname'] },
  { id: 'requests', label: 'Requests', match: (row) => row.type === 3 || row.type === 4, actions: ['cancel-or-decline', 'ignore', 'block'] },
  { id: 'blocked', label: 'Blocked', match: (row) => row.type === 2, actions: ['unblock', 'clear-note'] },
  { id: 'ignored', label: 'Ignored', match: (row) => row.ignored, actions: ['unignore', 'block'] },
];

export function createPeopleView({ doc, app }) {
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
