// The floating toolbox: launcher, panel, top tabs, status line and credit.
// Everything lives in one shadow root so Discord's styles never reach it.

import { h, replace, setText } from './dom.js';
import { icon, logoMark } from './icons.js';
import { PANEL_CSS } from './styles.js';

export const ROOT_ID = 'discord-toolbox-root';
export const TABS = Object.freeze([
  { id: 'cleaner', label: 'DM Cleaner' },
  { id: 'people', label: 'People' },
  { id: 'tidy', label: 'Tidy up' },
  { id: 'history', label: 'History' },
  { id: 'settings', label: 'Settings' },
]);

const WIDTH = { min: 340, max: 640 };
const HEIGHT = { min: 360, max: 1100 };

export function createShell({ doc, app, platform, views, layout: savedLayout = {}, saveLayout = () => {} }) {
  const win = doc.defaultView;
  const host = h(doc, 'div', { id: ROOT_ID });
  const shadow = host.attachShadow({ mode: 'open' });
  const layout = { open: false, width: 420, height: 720, panel: null, launcher: null, ...savedLayout };

  const badge = h(doc, 'span', { class: 'badge num', 'aria-hidden': 'true', hidden: true });
  const launcher = h(doc, 'button', {
    class: 'launcher', type: 'button', 'aria-label': 'Open Discord Toolbox', 'aria-expanded': 'false',
    title: 'Discord Toolbox (Alt+Shift+D). Drag to move.',
  }, logoMark(doc, { cell: 3 }), badge);

  const accountLine = h(doc, 'span', { class: 'account' });
  const collapse = h(doc, 'button', { class: 'icon-btn', type: 'button', 'aria-label': 'Collapse Discord Toolbox' }, icon(doc, 'chevronDown'));
  const header = h(doc, 'header', { class: 'header' },
    logoMark(doc, { cell: 2 }),
    h(doc, 'div', { style: { minWidth: '0' } }, h(doc, 'h1', { text: 'Discord Toolbox' }), accountLine),
    collapse);

  const tabButtons = TABS.map((tab, index) => h(doc, 'button', {
    class: 'tab', type: 'button', role: 'tab', id: `dt-tab-${tab.id}`, 'aria-controls': `dt-panel-${tab.id}`,
    'aria-selected': index === 0 ? 'true' : 'false', tabIndex: index === 0 ? 0 : -1, dataset: { view: tab.id }, text: tab.label,
  }));
  const tablist = h(doc, 'nav', { class: 'tabs', role: 'tablist', 'aria-label': 'Discord Toolbox tools' }, tabButtons);
  const status = h(doc, 'div', { class: 'status', role: 'status', 'aria-live': 'polite', 'aria-atomic': 'true' });
  const sections = TABS.map((tab) => h(doc, 'section', {
    class: 'scroll', id: `dt-panel-${tab.id}`, role: 'tabpanel', 'aria-labelledby': `dt-tab-${tab.id}`, hidden: tab.id !== 'cleaner', dataset: { panel: tab.id },
  }, views[tab.id].element));
  const firstRun = h(doc, 'section', { class: 'scroll', hidden: true, 'aria-label': 'Before you start' }, views.firstRun.element);
  const gate = h(doc, 'section', { class: 'scroll', hidden: true }, views.gate.element);
  const body = h(doc, 'div', { class: 'body-wrap', style: { display: 'contents' } }, sections);
  const resize = h(doc, 'button', { class: 'resize', type: 'button', 'aria-label': 'Resize panel', title: 'Drag to resize' }, icon(doc, 'resize', { size: 14 }));
  const credit = h(doc, 'footer', { class: 'credit' },
    h(doc, 'a', { href: 'https://github.com/cel3bi', target: '_blank', rel: 'noopener noreferrer', text: 'created by @cel3bi' }));
  const panel = h(doc, 'aside', { class: 'panel', 'aria-label': 'Discord Toolbox', hidden: true },
    header, tablist, status, firstRun, gate, body, credit, resize);
  const root = h(doc, 'div', { class: 'root' }, launcher, panel);
  shadow.append(h(doc, 'style', { text: PANEL_CSS }), root);

  let lastFocus = null;

  function applyTheme() {
    const preference = app.state.settings.theme;
    host.dataset.theme = preference === 'auto' ? platform.theme() : preference;
  }

  function clamp(value, min, max) {
    return Math.min(max, Math.max(min, value));
  }

  function applyLayout() {
    panel.style.setProperty('--dt-width', `${clamp(layout.width, WIDTH.min, WIDTH.max)}px`);
    if (layout.userHeight) panel.style.setProperty('--dt-height', `${clamp(layout.height, HEIGHT.min, HEIGHT.max)}px`);
    else panel.style.removeProperty('--dt-height');
    if (layout.panel) {
      panel.dataset.floating = 'true';
      panel.style.setProperty('--dt-panel-x', `${clamp(layout.panel.x, 0, win.innerWidth - 120)}px`);
      panel.style.setProperty('--dt-panel-y', `${clamp(layout.panel.y, 0, win.innerHeight - 80)}px`);
    } else delete panel.dataset.floating;
    if (layout.launcher) {
      launcher.dataset.floating = 'true';
      launcher.style.setProperty('--dt-launcher-x', `${clamp(layout.launcher.x, 0, win.innerWidth - 48)}px`);
      launcher.style.setProperty('--dt-launcher-y', `${clamp(layout.launcher.y, 0, win.innerHeight - 48)}px`);
    } else delete launcher.dataset.floating;
  }

  function setOpen(open, { focus = true } = {}) {
    layout.open = open;
    panel.hidden = !open;
    launcher.hidden = open;
    launcher.setAttribute('aria-expanded', String(open));
    if (open) {
      lastFocus = doc.activeElement;
      panel.classList.remove('opening');
      void panel.offsetWidth;
      panel.classList.add('opening');
      if (focus) win.requestAnimationFrame(() => (tablist.hidden ? panel.querySelector('button, input') : tabButtons.find((b) => b.tabIndex === 0))?.focus());
    } else if (focus) {
      win.setTimeout(() => launcher.focus(), 0);
    }
    saveLayout({ ...layout });
  }

  function selectTab(id, { focus = false } = {}) {
    app.setView(id);
    tabButtons.forEach((button) => {
      const selected = button.dataset.view === id;
      button.setAttribute('aria-selected', String(selected));
      button.tabIndex = selected ? 0 : -1;
      if (selected && focus) button.focus();
    });
    sections.forEach((section) => { section.hidden = section.dataset.panel !== id; });
    views[id].shown?.();
  }

  tablist.addEventListener('click', (event) => {
    const button = event.target.closest('[data-view]');
    if (button) selectTab(button.dataset.view);
  });
  tablist.addEventListener('keydown', (event) => {
    const index = tabButtons.findIndex((button) => button.tabIndex === 0);
    let next = null;
    if (event.key === 'ArrowRight') next = (index + 1) % tabButtons.length;
    if (event.key === 'ArrowLeft') next = (index - 1 + tabButtons.length) % tabButtons.length;
    if (event.key === 'Home') next = 0;
    if (event.key === 'End') next = tabButtons.length - 1;
    if (next === null) return;
    event.preventDefault();
    selectTab(tabButtons[next].dataset.view, { focus: true });
  });

  collapse.addEventListener('click', () => setOpen(false));

  // Drag: the launcher (click still opens it) and the panel header.
  function dragger(element, onMove, onEnd) {
    let start = null;
    element.addEventListener('pointerdown', (event) => {
      if (event.button !== 0 || event.target.closest('button:not(.launcher), a, input')) return;
      start = { x: event.clientX, y: event.clientY, rect: element.getBoundingClientRect(), moved: false };
      element.setPointerCapture(event.pointerId);
    });
    element.addEventListener('pointermove', (event) => {
      if (!start) return;
      const dx = event.clientX - start.x;
      const dy = event.clientY - start.y;
      if (!start.moved && Math.hypot(dx, dy) < 5) return;
      start.moved = true;
      onMove(start.rect, dx, dy);
    });
    element.addEventListener('pointerup', (event) => {
      if (!start) return;
      const moved = start.moved;
      start = null;
      element.releasePointerCapture?.(event.pointerId);
      if (moved) {
        onEnd();
        event.preventDefault();
        element.dataset.justDragged = 'true';
        win.setTimeout(() => { delete element.dataset.justDragged; }, 0);
      }
    });
  }
  dragger(launcher, (rect, dx, dy) => { layout.launcher = { x: rect.left + dx, y: rect.top + dy }; applyLayout(); }, () => saveLayout({ ...layout }));
  dragger(header, (rect, dx, dy) => {
    if (win.innerWidth <= 600) return;
    layout.panel = { x: rect.left + dx, y: rect.top + dy };
    applyLayout();
  }, () => saveLayout({ ...layout }));
  launcher.addEventListener('click', () => {
    if (launcher.dataset.justDragged) return;
    setOpen(true);
  });
  launcher.addEventListener('keydown', (event) => {
    const step = event.shiftKey ? 40 : 12;
    const moves = { ArrowUp: [0, -step], ArrowDown: [0, step], ArrowLeft: [-step, 0], ArrowRight: [step, 0] };
    if (!moves[event.key]) return;
    event.preventDefault();
    const rect = launcher.getBoundingClientRect();
    layout.launcher = { x: rect.left + moves[event.key][0], y: rect.top + moves[event.key][1] };
    applyLayout();
    saveLayout({ ...layout });
  });

  // Resize from the bottom-left corner (the panel docks right by default).
  let resizing = null;
  resize.addEventListener('pointerdown', (event) => {
    resizing = { x: event.clientX, y: event.clientY, width: panel.offsetWidth, height: panel.offsetHeight, rect: panel.getBoundingClientRect() };
    resize.setPointerCapture(event.pointerId);
  });
  resize.addEventListener('pointermove', (event) => {
    if (!resizing) return;
    layout.width = clamp(resizing.width - (event.clientX - resizing.x), WIDTH.min, WIDTH.max);
    layout.height = clamp(resizing.height + (event.clientY - resizing.y), HEIGHT.min, HEIGHT.max);
    layout.userHeight = true;
    if (layout.panel) layout.panel = { x: resizing.rect.right - layout.width, y: resizing.rect.top };
    applyLayout();
  });
  resize.addEventListener('pointerup', () => {
    resizing = null;
    saveLayout({ ...layout });
  });
  resize.addEventListener('keydown', (event) => {
    const steps = { ArrowLeft: [20, 0], ArrowRight: [-20, 0], ArrowDown: [0, 20], ArrowUp: [0, -20] };
    if (!steps[event.key]) return;
    event.preventDefault();
    layout.width = clamp(layout.width + steps[event.key][0], WIDTH.min, WIDTH.max);
    layout.height = clamp(layout.height + steps[event.key][1], HEIGHT.min, HEIGHT.max);
    layout.userHeight = true;
    applyLayout();
    saveLayout({ ...layout });
  });

  function onShortcut(event) {
    if (!app.state.settings.shortcut) return;
    if (event.altKey && event.shiftKey && !event.ctrlKey && !event.metaKey && event.code === 'KeyD') {
      event.preventDefault();
      event.stopPropagation();
      setOpen(panel.hidden);
    }
  }
  win.addEventListener('keydown', onShortcut, true);
  win.addEventListener('resize', applyLayout);
  const stopTheme = platform.watchTheme(() => applyTheme());

  function render(state, reason) {
    applyTheme();
    const phase = state.phase;
    const gated = phase !== 'ready';
    firstRun.hidden = phase !== 'first-run';
    gate.hidden = !(phase === 'loading' || phase === 'signed-out' || phase === 'error' || phase === 'starting');
    tablist.hidden = gated;
    body.hidden = gated;
    for (const section of sections) section.hidden = gated || section.dataset.panel !== state.view;
    setText(accountLine, state.account ? `Signed in as ${state.account.globalName || state.account.username}` : '');
    setText(status, state.status.text);
    status.dataset.tone = state.status.tone;
    const run = state.run;
    if (run && (run.status === 'running' || run.status === 'paused')) {
      const expected = state.review?.totals.messages || 1;
      const done = (run.totals?.deleted ?? 0) + (run.totals?.alreadyGone ?? 0);
      badge.hidden = false;
      if (run.status === 'paused') replace(badge, icon(doc, 'pause', { size: 12 }));
      else setText(badge, `${Math.min(99, Math.floor((done / expected) * 100))}%`);
      launcher.setAttribute('aria-label', `Open Discord Toolbox. Run ${run.status}.`);
    } else {
      badge.hidden = true;
      launcher.setAttribute('aria-label', 'Open Discord Toolbox');
    }
    for (const key of ['firstRun', 'gate', ...TABS.map((tab) => tab.id)]) views[key].update?.(state, reason);
  }

  applyLayout();
  applyTheme();
  setOpen(layout.open, { focus: false });
  const unsubscribe = app.subscribe(render);

  return {
    host,
    shadow,
    open: () => setOpen(true),
    close: () => setOpen(false),
    selectTab,
    render: () => render(app.state, 'init'),
    destroy() {
      unsubscribe();
      stopTheme();
      win.removeEventListener('keydown', onShortcut, true);
      win.removeEventListener('resize', applyLayout);
      host.remove();
    },
  };
}
