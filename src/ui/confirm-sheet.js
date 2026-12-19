import { h, replace } from './dom.js';
import { describeScope } from '../engine/filters.js';
import { formatDuration } from '../engine/pacer.js';
import { formatCount, plural } from '../engine/review.js';

export const ARM_DELAY_MS = 700;


const ACTION_TITLES = Object.freeze({
  unfriend: (n) => `Unfriend ${plural(n, 'person', 'people')}`,
  block: (n) => `Block ${plural(n, 'person', 'people')}`,
  unblock: (n) => `Unblock ${plural(n, 'person', 'people')}`,
  ignore: (n) => `Ignore ${plural(n, 'person', 'people')}`,
  unignore: (n) => `Stop ignoring ${plural(n, 'person', 'people')}`,
  'cancel-request': (n) => `Cancel ${plural(n, 'friend request')}`,
  'decline-request': (n) => `Decline ${plural(n, 'friend request')}`,
  'clear-note': (n) => `Clear ${plural(n, 'note')}`,
  'clear-nickname': (n) => `Remove ${plural(n, 'nickname')}`,
  close: (n) => `Close ${plural(n, 'DM')}`,
  leave: (n) => `Leave ${plural(n, 'group chat')}`,
  'leave-silent': (n) => `Leave ${plural(n, 'group chat')}`,
  mute: (n) => `Mute ${plural(n, 'chat')}`,
  reopen: (n) => `Reopen ${plural(n, 'DM')}`,
  refriend: (n) => `Send ${plural(n, 'friend request')}`,
  'reject-request': (n) => `Clear ${plural(n, 'message request')}`,
  'mark-read': (n) => `Mark ${plural(n, 'chat')} read`,
});
const ACTION_BUTTONS = Object.freeze({
  unfriend: 'Unfriend', block: 'Block', unblock: 'Unblock', ignore: 'Ignore', unignore: 'Unignore',
  'cancel-request': 'Cancel', 'decline-request': 'Decline', 'cancel-or-decline': 'Cancel or decline',
  'clear-note': 'Clear note', 'clear-nickname': 'Remove nickname', close: 'Close', leave: 'Leave', 'leave-silent': 'Leave',
  mute: 'Mute', reopen: 'Reopen', refriend: 'Send friend request', 'reject-request': 'Clear', 'mark-read': 'Mark read',
});

export function actionButtonLabel(action, count) {
  const verb = ACTION_BUTTONS[action] ?? 'Apply';
  if (!count) return verb;
  return action === 'mark-read' ? `Mark ${formatCount(count)} read` : `${verb} ${formatCount(count)}`;
}

const RISKY = new Set(['unfriend', 'block', 'leave', 'leave-silent', 'refriend']);

export function nameList(items, shown = 3) {
  const names = items.map((item) => item.name || 'Unknown');
  if (names.length <= shown) return names.length === 2 ? names.join(' and ') : names.join(', ');
  return `${names.slice(0, shown).join(', ')} and ${formatCount(names.length - shown)} more`;
}

export function afterLine(totals) {
  return [
    totals.closes ? `${plural(totals.closes, 'chat')} closed` : null,
    totals.unfriends ? `${plural(totals.unfriends, 'person', 'people')} unfriended` : null,
    totals.blocks ? `${plural(totals.blocks, 'person', 'people')} blocked` : null,
    totals.ignores ? `${plural(totals.ignores, 'person', 'people')} ignored` : null,
    totals.leaves ? `${plural(totals.leaves, 'group')} left` : null,
    totals.mutes ? `${plural(totals.mutes, 'chat')} muted` : null,
  ].filter(Boolean).join(', ') || 'Nothing else';
}

export function confirmCopy(review) {
  const totals = review.totals;
  if (review.tool === 'dm-cleaner') {
    const deleting = review.scope?.deleteMessages !== false;
    const count = totals.known && totals.messages > 0 ? formatCount(totals.messages) : null;
    const notes = [deleting ? 'Deleted messages can’t be recovered. Their messages stay.' : 'Nothing is deleted.', 'Stop stays available while it runs.'];
    if (totals.unfriends) notes.push('Your friend list is saved and downloaded first.');
    if (review.scope?.backup) notes.push('A copy of each chat downloads before it is wiped.');
    return {
      title: deleting ? 'Delete your messages?' : 'Start this run?',
      facts: [
        [review.items.length === 1 ? 'Chat' : `Chats (${formatCount(review.items.length)})`, nameList(review.items)],
        ['What goes', review.scope ? describeScope(review.scope) : 'All my messages.'],
        ['My messages', !deleting ? 'None' : totals.known ? `about ${formatCount(totals.messages)}` : 'Counted as it goes'],
        ['Then', afterLine(totals)],
        totals.known && review.estimateMs > 60_000 ? ['Time', `about ${formatDuration(review.estimateMs)}`] : null,
        ['Account', review.accountName || 'This account'],
      ].filter(Boolean),
      notes,
      confirm: !deleting ? 'Start' : count ? `Delete ${count} messages` : 'Delete my messages',
      risky: deleting || Boolean(totals.unfriends || totals.blocks),
    };
  }
  const counts = {};
  for (const item of review.items) counts[item.action] = (counts[item.action] ?? 0) + 1;
  const actions = Object.keys(counts);
  const label = actions.length === 1 && ACTION_TITLES[actions[0]]
    ? ACTION_TITLES[actions[0]](review.items.length)
    : `Make ${plural(review.items.length, 'change')}`;
  const notes = [];
  if (counts.unfriend) notes.push('Your friend list is saved and downloaded first.');
  if (counts.block) notes.push('Blocking also removes them as a friend.');
  if (counts.leave || counts['leave-silent']) notes.push('Getting back into a group needs a new invite.');
  if (counts.refriend) notes.push('Nobody becomes your friend until they accept.');
  notes.push('Stop stays available while it runs.');
  return {
    title: `${label}?`,
    facts: [
      [review.items[0]?.channelId && !review.items[0]?.userId ? 'Chats' : 'Who', nameList(review.items)],
      review.estimateMs > 60_000 ? ['Time', `about ${formatDuration(review.estimateMs)}`] : null,
      ['Account', review.accountName || 'This account'],
    ].filter(Boolean),
    notes,
    confirm: label,
    risky: actions.some((action) => RISKY.has(action)),
  };
}

export function createConfirmSheet({ doc, app }) {
  const element = h(doc, 'div', { class: 'scrim', hidden: true });
  let shownId = null;
  let parts = null;

  element.addEventListener('click', (event) => {
    if (event.target === element) app.cancelConfirm();
  });
  element.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      event.stopPropagation();
      app.cancelConfirm();
      return;
    }
    if (event.key !== 'Tab' || !parts) return;
    const stops = [parts.cancel, parts.go].filter((button) => !button.disabled);
    const index = stops.indexOf(element.getRootNode().activeElement);
    event.preventDefault();
    stops[(index + (event.shiftKey ? -1 : 1) + stops.length) % stops.length]?.focus();
  });

  function build(pending) {
    const copy = confirmCopy(pending.review);
    const titleId = 'dt-confirm-title';
    const cancel = h(doc, 'button', { class: 'btn', type: 'button', text: 'Cancel' });
    cancel.addEventListener('click', () => app.cancelConfirm());
    const go = h(doc, 'button', { class: `btn ${copy.risky ? 'danger' : 'primary'}`, type: 'button', text: copy.confirm, disabled: true });
    const armed = { value: false };
    go.addEventListener('click', () => { if (armed.value) app.confirmRun(); });
    doc.defaultView?.setTimeout(() => {
      armed.value = true;
      if (parts?.go === go) go.disabled = false;
    }, ARM_DELAY_MS);
    const sheet = h(doc, 'div', { class: 'sheet', role: 'alertdialog', 'aria-modal': 'true', 'aria-labelledby': titleId, 'aria-describedby': 'dt-confirm-notes' },
      h(doc, 'h2', { id: titleId, text: copy.title }),
      h(doc, 'dl', { class: 'sheet-facts' }, copy.facts.map(([label, value]) => h(doc, 'div', {}, h(doc, 'dt', { text: label }), h(doc, 'dd', { text: value })))),
      h(doc, 'p', { class: 'sheet-notes', id: 'dt-confirm-notes', text: copy.notes.join(' ') }),
      h(doc, 'div', { class: 'sheet-actions' }, cancel, go));
    replace(element, sheet);
    parts = { cancel, go };
    cancel.focus();
  }

  return {
    element,
    update(state) {
      const pending = state.confirm;
      const id = pending ? `${pending.tool}:${pending.review.id}:${pending.review.reviewedAt}` : null;
      if (id === shownId) return;
      shownId = id;
      element.hidden = !pending;
      if (pending) build(pending);
      else {
        replace(element);
        parts = null;
      }
    },
  };
}
