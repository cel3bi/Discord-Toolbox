import { h, replace, setText } from '../dom.js';
import { icon } from '../icons.js';
import { formatDuration } from '../../engine/pacer.js';
import { formatCount, plural } from '../../engine/review.js';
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

export function runTitle(run, busy) {
  if (run.status !== 'paused') return busy;
  if (run.need === 'captcha') return 'Paused: Discord wants a captcha';
  if (run.need === 'verification') return 'Paused: verify your account';
  return 'Paused';
}

export function runNotice(run, handStep) {
  if (run.status !== 'paused') return null;
  if (run.need === 'captcha') return `${handStep} and finish the captcha it shows, then press Resume. The toolbox never solves captchas.`;
  if (run.need === 'verification') return 'Discord wants you to verify your account. Do that in Discord, then press Resume.';
  return null;
}

export function slowNote(run) {
  if (run.status === 'paused' || !run.waiting?.reason?.startsWith('rate-limited')) return null;
  return `waiting ${formatDuration(run.waiting.ms)}: Discord asked to slow down`;
}

export function setPause(doc, button, paused) {
  replace(button, icon(doc, paused ? 'play' : 'pause', { size: 18 }), paused ? 'Resume' : 'Pause');
  button.className = paused ? 'btn primary' : 'btn';
}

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
    setText(parts.title, runTitle(run, 'Working'));
    const done = run.tasks.filter((task) => task.after?.status === 'done').length;
    setText(parts.line, [`${formatCount(done)} of ${formatCount(run.tasks.length)} done`, paused ? 'paused' : null, slowNote(run)].filter(Boolean).join(' · '));
    setPause(doc, parts.pause, paused);
    const notice = runNotice(run, 'Do one of these steps by hand in Discord');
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
    const sentence = `${formatCount(done)} of ${plural(summary.tasks.length, 'change')} done.${ok ? '' : ` ${REASON_TEXT[summary.reason] ?? ''}`}`;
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
        if (flow.step === 'run') buildRun(flow.review);
        else if (flow.step === 'summary') buildSummary(flow.review, flow.summary ?? state.summary);
      }
      if (flow.step === 'run') updateRun(state.runTool === tool ? state.run : null);
    },
  };
}
