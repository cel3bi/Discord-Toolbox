// The reviewed-action flow shared by People, Tidy up and History undo:
// review (frozen, typed confirmation for unfriend or block) -> run -> summary.

import { h, replace, setText } from '../dom.js';
import { icon } from '../icons.js';
import { formatDuration } from '../../engine/pacer.js';
import { formatCount } from '../../engine/review.js';
import { REASON_TEXT } from '../app.js';

export const ACTION_LABELS = Object.freeze({
  unfriend: 'Unfriend',
  block: 'Block',
  unblock: 'Unblock',
  ignore: 'Ignore',
  unignore: 'Unignore',
  'cancel-request': 'Cancel the request',
  'decline-request': 'Decline the request',
  'clear-note': 'Clear my note',
  'clear-nickname': 'Remove the nickname',
  close: 'Close the DM',
  leave: 'Leave the group',
  'leave-silent': 'Leave the group silently',
  mute: 'Mute',
  reopen: 'Reopen the DM',
  refriend: 'Send a friend request',
  'reject-request': 'Clear the message request',
  'mark-read': 'Mark read',
});

const DANGEROUS = new Set(['unfriend', 'block', 'refriend']);
export const ARM_DELAY_MS = 900;

function resultFor(task) {
  if (task.status === 'running') return { text: 'Working…', tone: 'info' };
  if (task.status === 'pending') return { text: 'Waiting', tone: 'info' };
  if (task.status === 'skipped') return { text: 'Skipped', tone: 'warn' };
  if (task.after?.status === 'failed') return { text: `Failed${task.reason ? ` (${task.reason.replace(/^after-/, '')})` : ''}`, tone: 'bad' };
  if (task.after?.status === 'done') return { text: 'Done', tone: 'ok' };
  return { text: 'Not done', tone: 'warn' };
}

export function createActionFlow({ doc, app, tool, backLabel = 'Back' }) {
  const element = h(doc, 'div', { class: 'stage' });
  let built = null;
  let parts = {};

  function buildReview(review, flow) {
    const counts = {};
    for (const item of review.items) counts[item.action] = (counts[item.action] ?? 0) + 1;
    const facts = h(doc, 'dl', { class: 'facts' },
      Object.entries(counts).map(([action, count]) => h(doc, 'div', {},
        h(doc, 'dt', { text: ACTION_LABELS[action] ?? action }),
        h(doc, 'dd', { class: DANGEROUS.has(action) ? 'danger' : '', text: formatCount(count) }))),
      h(doc, 'div', {}, h(doc, 'dt', { text: 'Time, at this speed' }), h(doc, 'dd', { text: review.estimateMs > 60_000 ? `about ${formatDuration(review.estimateMs)}` : 'under a minute' })),
      h(doc, 'div', {}, h(doc, 'dt', { text: 'Account' }), h(doc, 'dd', { text: review.accountName || 'This account' })));
    const confirm = review.confirmation.required ? (() => {
      const input = h(doc, 'input', { class: 'input', type: 'text', autocomplete: 'off', spellcheck: 'false', 'aria-label': `Type ${review.confirmation.phrase} to confirm`, value: flow.typed });
      input.addEventListener('input', () => app.setActionTyped(tool, input.value));
      return h(doc, 'div', { class: 'confirm-box' },
        h(doc, 'p', {}, 'Unfriending or blocking needs a typed confirmation. Type ', h(doc, 'code', { text: review.confirmation.phrase }), ' to unlock it.'), input);
    })() : null;
    const notes = [];
    if (counts.unfriend) notes.push('Your friend list is saved to History and downloaded as a CSV before anything changes.');
    if (counts.refriend) notes.push('Each person gets a friend request from you. Nobody becomes your friend until they accept.');
    if (counts.block) notes.push('Blocking someone also removes them as a friend.');
    const list = h(doc, 'ul', { class: 'list', 'aria-label': 'Reviewed changes' }, review.items.map((item) => h(doc, 'li', { class: 'plan-item' },
      h(doc, 'div', { class: 'top' }, h(doc, 'span', { class: 'name', text: item.name }), h(doc, 'span', { class: 'figure', text: ACTION_LABELS[item.action] ?? item.action })))));
    const back = h(doc, 'button', { class: 'btn quiet', type: 'button' }, icon(doc, 'chevronLeft', { size: 18 }), backLabel);
    back.addEventListener('click', () => app.closeActionFlow(tool));
    const dangerous = Object.keys(counts).some((action) => DANGEROUS.has(action));
    const start = h(doc, 'button', { class: `btn ${dangerous ? 'danger' : 'primary'}`, type: 'button', text: `Apply ${formatCount(review.items.length)} change${review.items.length === 1 ? '' : 's'}` });
    // "Apply" sits where "Review" was and the review opens at once, so it
    // stays off for a moment: a double click on "Review" can't apply anything.
    const arming = { armed: false };
    start.addEventListener('click', () => { if (arming.armed) app.startActionRun(tool); });
    doc.defaultView?.setTimeout(() => {
      arming.armed = true;
      if (parts.start === start) start.disabled = !app.canStartAction(tool);
    }, ARM_DELAY_MS);
    const reason = h(doc, 'span', { class: 'reason', 'aria-live': 'polite' });
    replace(element,
      h(doc, 'div', { class: 'view' }, h(doc, 'h2', { text: 'Review' }),
        h(doc, 'p', { class: 'lede', text: 'Nothing has changed yet. Only this list can run, on this account.' }),
        facts, confirm, notes.length ? h(doc, 'div', { class: 'notice' }, icon(doc, 'info'), h(doc, 'p', { text: notes.join(' ') })) : null),
      list,
      h(doc, 'div', { class: 'footer-bar' }, reason, back, h(doc, 'span', { class: 'grow' }), start));
    parts = { start, reason, arming };
  }

  function updateReview(review) {
    const ready = app.canStartAction(tool);
    parts.start.disabled = !ready || !parts.arming.armed;
    let why = '';
    if (!ready && app.isRunning()) why = 'Another run is going. Let it finish first.';
    else if (!ready && Date.now() >= review.expiresAt) why = 'This review expired. Go back and review again.';
    else if (!ready && review.confirmation.required) why = `Type ${review.confirmation.phrase} above to unlock.`;
    setText(parts.reason, why);
    parts.reason.hidden = !why;
  }

  function buildRun(review) {
    const title = h(doc, 'h2', { text: 'Working' });
    const line = h(doc, 'p', { class: 'run-line num' });
    const waiting = h(doc, 'div', { class: 'notice warning', hidden: true, role: 'status' });
    const rows = review.items.map((item) => {
      const result = h(doc, 'span', { class: 'result' });
      const li = h(doc, 'li', { class: 'plan-item' }, h(doc, 'div', { class: 'top' },
        h(doc, 'span', { class: 'name', text: item.name }), h(doc, 'span', { class: 'figure', text: ACTION_LABELS[item.action] ?? item.action })), result);
      return { li, result };
    });
    const pause = h(doc, 'button', { class: 'btn', type: 'button' });
    pause.addEventListener('click', () => (app.state.run?.status === 'paused' ? app.resume() : app.pause()));
    const skip = h(doc, 'button', { class: 'btn', type: 'button' }, icon(doc, 'skip', { size: 18 }), 'Skip');
    skip.addEventListener('click', () => app.skip());
    const stop = h(doc, 'button', { class: 'btn', type: 'button' }, icon(doc, 'stop', { size: 18 }), 'Stop');
    stop.addEventListener('click', () => app.stop());
    replace(element, h(doc, 'div', { class: 'run-head' }, title, line, waiting),
      h(doc, 'ul', { class: 'list', 'aria-label': 'Progress' }, rows.map((row) => row.li)),
      h(doc, 'div', { class: 'footer-bar' }, pause, skip, stop));
    parts = { title, line, waiting, rows, pause };
  }

  function updateRun(run) {
    if (!run) return;
    const paused = run.status === 'paused';
    setText(parts.title, paused ? (run.need === 'captcha' ? 'Paused: Discord wants a captcha' : run.need === 'verification' ? 'Paused: verify your account' : 'Paused') : 'Working');
    const done = run.tasks.filter((task) => task.after?.status === 'done').length;
    setText(parts.line, `${formatCount(done)} of ${formatCount(run.tasks.length)} done${paused ? ' · paused' : ''}`);
    replace(parts.pause, icon(doc, paused ? 'play' : 'pause', { size: 18 }), paused ? 'Resume' : 'Pause');
    parts.pause.className = paused ? 'btn primary' : 'btn';
    let notice = null;
    if (run.need === 'captcha' && paused) notice = 'Do one of these steps by hand in Discord and finish the captcha it shows, then press Resume. The toolbox never solves captchas.';
    else if (run.need === 'verification' && paused) notice = 'Discord wants you to verify your account. Do that in Discord, then press Resume.';
    else if (run.waiting?.reason?.startsWith('rate-limited')) notice = `Discord asked to slow down. Waiting ${formatDuration(run.waiting.ms)}.`;
    parts.waiting.hidden = !notice;
    if (notice) replace(parts.waiting, icon(doc, 'alert'), h(doc, 'p', { text: notice }));
    parts.rows.forEach((row, index) => {
      const task = run.tasks[index];
      if (!task) return;
      const result = resultFor(task);
      setText(row.result, result.text);
      row.result.dataset.tone = result.tone;
      row.li.dataset.state = task.status;
    });
  }

  function buildSummary(review, summary) {
    const done = summary.tasks.filter((task) => task.afterStatus === 'done').length;
    const ok = summary.status === 'completed' && done === summary.tasks.length;
    const sentence = `${formatCount(done)} of ${formatCount(summary.tasks.length)} change${summary.tasks.length === 1 ? '' : 's'} done.${ok ? '' : ` ${REASON_TEXT[summary.reason] ?? ''}`}`;
    const list = h(doc, 'ul', { class: 'list', 'aria-label': 'Results' }, summary.tasks.map((task, index) => {
      const result = resultFor({ ...task, after: { status: task.afterStatus } });
      return h(doc, 'li', { class: 'plan-item' },
        h(doc, 'div', { class: 'top' }, h(doc, 'span', { class: 'name', text: task.name }), h(doc, 'span', { class: 'figure', text: ACTION_LABELS[review.items[index]?.action] ?? '' })),
        h(doc, 'span', { class: 'result', dataset: { tone: result.tone }, text: result.text }));
    }));
    const download = h(doc, 'button', { class: 'btn', type: 'button' }, icon(doc, 'download', { size: 18 }), 'Download report');
    download.addEventListener('click', () => app.exportHistory('csv'));
    const close = h(doc, 'button', { class: 'btn primary', type: 'button', text: 'Done' });
    close.addEventListener('click', () => app.closeActionFlow(tool));
    replace(element,
      h(doc, 'div', { class: 'view' }, h(doc, 'h2', { text: ok ? 'Done' : 'Run ended' }),
        h(doc, 'div', { class: `notice ${ok ? 'ok' : 'warning'}` }, icon(doc, ok ? 'check' : 'alert'), h(doc, 'p', { text: sentence.trim() }))),
      list, h(doc, 'div', { class: 'footer-bar' }, download, h(doc, 'span', { class: 'grow' }), close));
    parts = {};
  }

  return {
    element,
    active: (state) => state.actions[tool]?.step !== 'pick',
    update(state) {
      const flow = state.actions[tool];
      if (!flow || flow.step === 'pick') {
        built = null;
        return;
      }
      const key = `${flow.step}:${flow.review?.id}`;
      if (built !== key) {
        built = key;
        if (flow.step === 'review') buildReview(flow.review, flow);
        else if (flow.step === 'run') buildRun(flow.review);
        else if (flow.step === 'summary') buildSummary(flow.review, flow.summary ?? state.summary);
      }
      if (flow.step === 'review') updateReview(flow.review);
      if (flow.step === 'run') updateRun(state.runTool === tool ? state.run : null);
    },
  };
}
