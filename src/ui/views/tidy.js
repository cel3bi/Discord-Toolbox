// Tidy up: close, leave, clear requests and mark read. Nothing is deleted.

import { h, replace, setText } from '../dom.js';
import { icon } from '../icons.js';
import { formatCount } from '../../engine/review.js';
import { createActionFlow, ACTION_LABELS } from './action-flow.js';
import { createSelectBar } from '../select-bar.js';
import { monthYear } from './dm-cleaner.js';
import { stableOrder, syncChildren } from '../stable-list.js';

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

export function createTidyView({ doc, app }) {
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
