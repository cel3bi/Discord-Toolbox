// The floating toolbox: launcher, panel, top tabs, status line and credit.
// Everything lives in one shadow root so Discord's styles never reach it.
// Drag and resize follow Insta Toolbox: window-level pointer tracking, a
// visible move handle, both bottom corners resize, and everything works with
// the keyboard too.

import { createConfirmSheet } from './confirm-sheet.js';
import { h, replace, setText } from './dom.js';
import { icon, logoMark } from './icons.js';
import {
  applyPreset, constrain, currentPreset, DEFAULT_LOOK, dock, HEIGHT, INSET, LOOK_OPTIONS, normalizeLayout, panelBox, snap, WIDTH,
} from './layout.js';
import { PANEL_CSS } from './styles.js';

export const ROOT_ID = 'discord-toolbox-root';
export const TABS = Object.freeze([
  { id: 'cleaner', label: 'DM Cleaner' },
  { id: 'people', label: 'People' },
  { id: 'tidy', label: 'Tidy up' },
  { id: 'history', label: 'History' },
  { id: 'settings', label: 'Settings' },
]);

const ACCENT_NAMES = Object.freeze({ teal: 'Teal', ocean: 'Ocean', rose: 'Rose', slate: 'Slate' });
const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

export function createShell({ doc, app, platform, views, layout: savedLayout = {}, saveLayout = () => {} }) {
  const win = doc.defaultView;
  const host = h(doc, 'div', { id: ROOT_ID });
  const shadow = host.attachShadow({ mode: 'open' });
  let layout = normalizeLayout(savedLayout);
  const viewport = () => ({ width: win.innerWidth, height: win.innerHeight });
  const narrow = () => win.innerWidth <= 600;

  // ---- markup -----------------------------------------------------------------
  const badge = h(doc, 'span', { class: 'badge num', 'aria-hidden': 'true', hidden: true });
  const launcher = h(doc, 'button', {
    class: 'launcher', type: 'button', 'aria-label': 'Open Discord Toolbox. Arrow keys move it.', 'aria-expanded': 'false',
    title: 'Discord Toolbox (Alt+Shift+D). Drag to move.',
  }, logoMark(doc, { cell: 3 }), badge);

  const accountLine = h(doc, 'span', { class: 'account' });
  const moveHandle = h(doc, 'button', {
    class: 'icon-btn handle', type: 'button', 'aria-label': 'Move the panel. Arrow keys move it; Shift moves further.',
    title: 'Drag to move. Double-click the header to dock it again.',
  }, icon(doc, 'move', { size: 18 }));
  const customizeButton = h(doc, 'button', {
    class: 'icon-btn', type: 'button', 'aria-label': 'Customize the panel', 'aria-haspopup': 'dialog', 'aria-expanded': 'false',
    title: 'Customize: theme, size, accent, opacity',
  }, icon(doc, 'sliders', { size: 18 }));
  const collapse = h(doc, 'button', { class: 'icon-btn', type: 'button', 'aria-label': 'Collapse Discord Toolbox', title: 'Collapse (Alt+Shift+D)' }, icon(doc, 'chevronDown'));
  const header = h(doc, 'header', { class: 'header' },
    moveHandle,
    h(doc, 'div', { class: 'brand' }, logoMark(doc, { cell: 2 }), h(doc, 'div', { class: 'brand-text' }, h(doc, 'h1', { text: 'Discord Toolbox' }), accountLine)),
    customizeButton, collapse);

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
  const resizeStart = h(doc, 'button', { class: 'resize start', type: 'button', 'aria-label': 'Resize from the left corner. Arrow keys resize.', title: 'Drag to resize' }, icon(doc, 'resize', { size: 14 }));
  const resizeEnd = h(doc, 'button', { class: 'resize end', type: 'button', 'aria-label': 'Resize from the right corner. Arrow keys resize.', title: 'Drag to resize' }, icon(doc, 'resize', { size: 14 }));
  const credit = h(doc, 'footer', { class: 'credit' },
    h(doc, 'a', { href: 'https://github.com/cel3bi', target: '_blank', rel: 'noopener noreferrer', text: 'created by @cel3bi' }));

  // Customize popover (non-modal: the panel stays usable behind it).
  const segment = (label, key, options, names) => {
    const buttons = options.map((value) => {
      const button = h(doc, 'button', { type: 'button', role: 'radio', dataset: { value }, text: names[value] });
      button.addEventListener('click', () => setLook({ [key]: value }));
      return button;
    });
    const group = h(doc, 'div', { class: 'seg seg-fill', role: 'radiogroup', 'aria-label': label }, buttons);
    group.addEventListener('keydown', (event) => {
      const step = event.key === 'ArrowRight' || event.key === 'ArrowDown' ? 1 : event.key === 'ArrowLeft' || event.key === 'ArrowUp' ? -1 : 0;
      if (!step) return;
      event.preventDefault();
      const index = buttons.findIndex((button) => button.getAttribute('aria-checked') === 'true');
      const next = buttons[(index + step + buttons.length) % buttons.length];
      next.click();
      next.focus();
    });
    return { group, buttons, key };
  };
  const themeButtons = ['auto', 'light', 'dark'].map((value) => {
    const button = h(doc, 'button', { type: 'button', role: 'radio', dataset: { value }, text: { auto: 'Follow Discord', light: 'Light', dark: 'Dark' }[value] });
    button.addEventListener('click', () => app.setSetting('theme', value));
    return button;
  });
  const themeGroup = h(doc, 'div', { class: 'seg seg-fill', role: 'radiogroup', 'aria-label': 'Theme' }, themeButtons);
  const density = segment('Density', 'density', LOOK_OPTIONS.density, { comfortable: 'Comfortable', compact: 'Compact' });
  const blur = segment('Background blur', 'blur', LOOK_OPTIONS.blur, { none: 'Off', soft: 'Soft', strong: 'Strong' });
  const launcherSize = segment('Launcher size', 'launcherSize', LOOK_OPTIONS.launcherSize, { standard: 'Standard', large: 'Large' });
  const accentButtons = LOOK_OPTIONS.accent.map((value) => {
    const button = h(doc, 'button', { class: 'swatch', type: 'button', role: 'radio', dataset: { value, accent: value }, 'aria-label': ACCENT_NAMES[value] },
      h(doc, 'span', { class: 'swatch-dot', 'aria-hidden': 'true' }), h(doc, 'span', { text: ACCENT_NAMES[value] }));
    button.addEventListener('click', () => setLook({ accent: value }));
    return button;
  });
  const accentGroup = h(doc, 'div', { class: 'swatches', role: 'radiogroup', 'aria-label': 'Accent' }, accentButtons);
  const opacityInput = h(doc, 'input', { type: 'range', min: '70', max: '100', step: '1', 'aria-label': 'Panel opacity' });
  const opacityOutput = h(doc, 'output', { class: 'num' });
  opacityInput.addEventListener('input', () => setLook({ opacity: Number(opacityInput.value) / 100 }, { save: false }));
  opacityInput.addEventListener('change', () => setLook({ opacity: Number(opacityInput.value) / 100 }));
  const presetButtons = [['compact', 'Compact'], ['standard', 'Standard'], ['wide', 'Wide']].map(([value, label]) => {
    const button = h(doc, 'button', { class: 'btn small preset', type: 'button', text: label, dataset: { preset: value }, 'aria-pressed': 'false' });
    button.addEventListener('click', () => { layout = applyPreset(layout, value); commit(); });
    return button;
  });
  const dockButton = h(doc, 'button', { class: 'btn small preset', type: 'button', text: 'Dock to the right', 'aria-pressed': 'false' });
  dockButton.addEventListener('click', () => { layout = dock(layout); commit(); });
  const resetLook = h(doc, 'button', { class: 'btn small quiet', type: 'button', text: 'Reset look' });
  resetLook.addEventListener('click', () => setLook({ ...DEFAULT_LOOK }));
  const closeCustomize = h(doc, 'button', { class: 'icon-btn', type: 'button', 'aria-label': 'Close customize' }, icon(doc, 'close', { size: 18 }));
  const field = (label, control, note = null) => h(doc, 'div', { class: 'pop-field' }, h(doc, 'span', { class: 'pop-label', text: label }), control, note);
  const blurNote = h(doc, 'p', { class: 'pop-note', id: 'dt-blur-note', text: 'Blur shows once opacity is below 100%.' });
  blur.group.setAttribute('aria-describedby', 'dt-blur-note');
  const popover = h(doc, 'div', { class: 'popover', role: 'dialog', 'aria-label': 'Customize', hidden: true },
    h(doc, 'div', { class: 'pop-head' }, h(doc, 'h2', { text: 'Customize' }), closeCustomize),
    field('Theme', themeGroup),
    field('Accent', accentGroup),
    field('Density', density.group),
    field('Opacity', h(doc, 'div', { class: 'range-row' }, opacityInput, opacityOutput)),
    field('Background blur', blur.group, blurNote),
    field('Size', h(doc, 'div', { class: 'row-flex' }, presetButtons, dockButton)),
    field('Launcher', launcherSize.group),
    h(doc, 'div', { class: 'pop-foot' }, h(doc, 'p', { class: 'hint', text: 'Drag the header or the move handle to move the panel, and either bottom corner to resize it. Double-click the header to dock it again.' }), resetLook));

  const sheet = createConfirmSheet({ doc, app });
  const panel = h(doc, 'aside', { class: 'panel', 'aria-label': 'Discord Toolbox', hidden: true },
    header, tablist, status, firstRun, gate, body, credit, resizeStart, resizeEnd, popover, sheet.element);
  const behindSheet = [header, tablist, status, firstRun, gate, body, credit, resizeStart, resizeEnd, popover];
  const root = h(doc, 'div', { class: 'root' }, launcher, panel);
  shadow.append(h(doc, 'style', { text: PANEL_CSS }), root);

  let lastFocus = null;

  // ---- layout -----------------------------------------------------------------
  function applyTheme() {
    const preference = app.state.settings.theme;
    host.dataset.theme = preference === 'auto' ? platform.theme() : preference;
  }

  function applyLook() {
    const look = layout.look;
    host.dataset.density = look.density;
    host.dataset.accent = look.accent;
    host.dataset.blur = look.opacity < 1 ? look.blur : 'none';
    host.dataset.launcherSize = look.launcherSize;
    host.style.setProperty('--dt-alpha', `${Math.round(look.opacity * 100)}%`);
    opacityOutput.textContent = `${Math.round(look.opacity * 100)}%`;
    if (shadow.activeElement !== opacityInput) opacityInput.value = String(Math.round(look.opacity * 100));
    for (const group of [density, blur, launcherSize]) {
      for (const button of group.buttons) {
        const on = button.dataset.value === look[group.key];
        button.setAttribute('aria-checked', String(on));
        button.tabIndex = on ? 0 : -1;
      }
    }
    for (const button of accentButtons) {
      const on = button.dataset.value === look.accent;
      button.setAttribute('aria-checked', String(on));
      button.tabIndex = on ? 0 : -1;
    }
    blur.group.closest('.pop-field').dataset.muted = String(look.opacity >= 1);
  }

  function applyLayout() {
    const view = viewport();
    if (!narrow()) {
      const box = panelBox(layout, view);
      panel.style.setProperty('--dt-panel-x', `${box.x}px`);
      panel.style.setProperty('--dt-panel-y', `${box.y}px`);
      panel.style.setProperty('--dt-panel-w', `${box.width}px`);
      panel.style.setProperty('--dt-panel-h', `${box.height}px`);
      panel.dataset.docked = String(box.docked);
    }
    if (layout.launcher) {
      const size = layout.look.launcherSize === 'large' ? 56 : 48;
      const position = constrain(layout.launcher, { width: size, height: size }, view);
      launcher.dataset.floating = 'true';
      launcher.style.setProperty('--dt-launcher-x', `${position.x}px`);
      launcher.style.setProperty('--dt-launcher-y', `${position.y}px`);
    } else delete launcher.dataset.floating;
    const preset = currentPreset(layout);
    for (const button of presetButtons) button.setAttribute('aria-pressed', String(button.dataset.preset === preset));
    dockButton.setAttribute('aria-pressed', String(!layout.panel && layout.height === null));
    applyLook();
  }

  function commit() {
    layout = normalizeLayout({ ...layout, userHeight: layout.height !== null });
    applyLayout();
    saveLayout(structuredClone(layout));
  }

  function setLook(patch, { save = true } = {}) {
    layout = { ...layout, look: { ...layout.look, ...patch } };
    if (save) commit();
    else applyLayout();
  }

  function setOpen(open, { focus = true } = {}) {
    layout = { ...layout, open };
    panel.hidden = !open;
    launcher.hidden = open;
    launcher.setAttribute('aria-expanded', String(open));
    if (!open) setCustomize(false, { focus: false });
    if (open) {
      lastFocus = doc.activeElement;
      panel.classList.remove('opening');
      void panel.offsetWidth;
      panel.classList.add('opening');
      if (focus) win.requestAnimationFrame(() => (tablist.hidden ? panel.querySelector('button, input') : tabButtons.find((b) => b.tabIndex === 0))?.focus());
    } else if (focus) {
      win.setTimeout(() => launcher.focus(), 0);
    }
    applyLayout();
    saveLayout(structuredClone(layout));
  }

  function setCustomize(open, { focus = true } = {}) {
    popover.hidden = !open;
    customizeButton.setAttribute('aria-expanded', String(open));
    if (open && focus) win.requestAnimationFrame(() => themeButtons.find((button) => button.getAttribute('aria-checked') === 'true')?.focus());
    else if (!open && focus) customizeButton.focus();
  }

  function selectTab(id, { focus = false, ...open } = {}) {
    app.setView(id);
    tabButtons.forEach((button) => {
      const selected = button.dataset.view === id;
      button.setAttribute('aria-selected', String(selected));
      button.tabIndex = selected ? 0 : -1;
      if (selected && focus) button.focus();
    });
    sections.forEach((section) => { section.hidden = section.dataset.panel !== id; });
    views[id].shown?.(open);
  }

  // ---- events: tabs, buttons, keys ----------------------------------------------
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
  // Escape cancels the confirm wherever focus is in the panel.
  panel.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && app.state.confirm) {
      event.stopPropagation();
      app.cancelConfirm();
    }
  });
  collapse.addEventListener('click', () => setOpen(false));
  customizeButton.addEventListener('click', () => setCustomize(popover.hidden));
  closeCustomize.addEventListener('click', () => setCustomize(false));
  popover.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      event.stopPropagation();
      setCustomize(false);
    }
  });

  // ---- drag and resize (window-level, so a fast drag never drops) --------------
  let interaction = null;
  let suppressLauncherClick = false;

  function begin(event, kind) {
    if (event.button !== 0 || (kind !== 'launcher' && narrow())) return;
    const box = kind === 'launcher' ? launcher.getBoundingClientRect() : panel.getBoundingClientRect();
    interaction = { kind, x: event.clientX, y: event.clientY, box, moved: false, pointerId: event.pointerId };
    host.dataset.interaction = kind;
    event.currentTarget.setPointerCapture?.(event.pointerId);
    if (kind !== 'launcher') event.preventDefault();
  }

  function patchFor(event) {
    const dx = event.clientX - interaction.x;
    const dy = event.clientY - interaction.y;
    interaction.moved ||= Math.hypot(dx, dy) >= 4;
    const view = viewport();
    const { box } = interaction;
    if (interaction.kind === 'launcher') {
      const size = { width: box.width, height: box.height };
      return { launcher: constrain({ x: box.left + dx, y: box.top + dy }, size, view) };
    }
    if (interaction.kind === 'move') {
      const size = { width: box.width, height: box.height };
      return { panel: constrain({ x: box.left + dx, y: box.top + dy }, size, view) };
    }
    const fromStart = interaction.kind === 'resize-start';
    const width = Math.round(clamp(box.width + (fromStart ? -dx : dx), WIDTH.min, Math.min(WIDTH.max, view.width - INSET * 2)));
    const height = Math.round(clamp(box.height + dy, HEIGHT.min, Math.min(HEIGHT.max, view.height - box.top - INSET)));
    return { width, height, panel: { x: fromStart ? box.right - width : box.left, y: box.top } };
  }

  function move(event) {
    if (!interaction || event.pointerId !== interaction.pointerId) return;
    layout = { ...layout, ...patchFor(event) };
    applyLayout();
    event.preventDefault();
  }

  function end(event) {
    if (!interaction || event.pointerId !== interaction.pointerId) return;
    const patch = patchFor(event);
    const finished = interaction;
    interaction = null;
    delete host.dataset.interaction;
    if (finished.kind === 'launcher' && !finished.moved) return;
    if (finished.kind === 'launcher') suppressLauncherClick = true;
    if (!finished.moved && finished.kind === 'move') return;
    layout = { ...layout, ...patch };
    if (finished.kind === 'move') {
      const box = panel.getBoundingClientRect();
      layout.panel = snap(layout.panel, { width: box.width, height: box.height }, viewport());
    }
    commit();
  }

  function keyboard(event, kind) {
    if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(event.key)) return;
    event.preventDefault();
    const step = event.shiftKey ? 40 : 12;
    const dx = event.key === 'ArrowLeft' ? -step : event.key === 'ArrowRight' ? step : 0;
    const dy = event.key === 'ArrowUp' ? -step : event.key === 'ArrowDown' ? step : 0;
    const view = viewport();
    if (kind === 'launcher') {
      const box = launcher.getBoundingClientRect();
      layout = { ...layout, launcher: constrain({ x: box.left + dx, y: box.top + dy }, { width: box.width, height: box.height }, view) };
    } else if (kind === 'move') {
      const box = panel.getBoundingClientRect();
      layout = { ...layout, panel: constrain({ x: box.left + dx, y: box.top + dy }, { width: box.width, height: box.height }, view) };
    } else {
      const box = panel.getBoundingClientRect();
      const fromStart = kind === 'resize-start';
      const width = Math.round(clamp(box.width + (fromStart ? -dx : dx), WIDTH.min, Math.min(WIDTH.max, view.width - INSET * 2)));
      const height = Math.round(clamp(box.height + dy, HEIGHT.min, Math.min(HEIGHT.max, view.height - box.top - INSET)));
      layout = { ...layout, width, height, panel: { x: fromStart ? box.right - width : box.left, y: box.top } };
    }
    commit();
  }

  launcher.addEventListener('pointerdown', (event) => begin(event, 'launcher'));
  launcher.addEventListener('keydown', (event) => keyboard(event, 'launcher'));
  launcher.addEventListener('click', () => {
    if (suppressLauncherClick) {
      suppressLauncherClick = false;
      return;
    }
    setOpen(true);
  });
  moveHandle.addEventListener('pointerdown', (event) => begin(event, 'move'));
  moveHandle.addEventListener('keydown', (event) => keyboard(event, 'move'));
  header.addEventListener('pointerdown', (event) => {
    if (event.target.closest('button, a, input, select, label')) return;
    begin(event, 'move');
  });
  header.addEventListener('dblclick', (event) => {
    if (event.target.closest('button, a, input, select, label') || narrow()) return;
    layout = dock(layout);
    commit();
    app.setStatus('Docked to the right.', 'ok');
  });
  for (const [handle, kind] of [[resizeStart, 'resize-start'], [resizeEnd, 'resize-end']]) {
    handle.addEventListener('pointerdown', (event) => begin(event, kind));
    handle.addEventListener('keydown', (event) => keyboard(event, kind));
  }
  win.addEventListener('pointermove', move, { passive: false });
  win.addEventListener('pointerup', end);
  win.addEventListener('pointercancel', end);

  function onShortcut(event) {
    // While the confirm is open, Escape cancels it even if focus left the panel.
    if (event.key === 'Escape' && app.state.confirm && !panel.hidden) {
      event.preventDefault();
      event.stopPropagation();
      app.cancelConfirm();
      return;
    }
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

  // ---- render -------------------------------------------------------------------
  function render(state, reason) {
    applyTheme();
    for (const button of themeButtons) {
      const on = button.dataset.value === state.settings.theme;
      button.setAttribute('aria-checked', String(on));
      button.tabIndex = on ? 0 : -1;
    }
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
    // The one confirm before a run sits over everything else in the panel.
    const confirming = Boolean(state.confirm);
    if (confirming && panel.hidden) setOpen(true, { focus: false });
    for (const node of behindSheet) node.inert = confirming;
    sheet.update(state);
    const run = state.run;
    if (run && (run.status === 'running' || run.status === 'paused')) {
      badge.hidden = false;
      if (run.status === 'paused') replace(badge, icon(doc, 'pause', { size: 12 }));
      else setText(badge, `${run.percent ?? 0}%`);
      launcher.setAttribute('aria-label', `Open Discord Toolbox. Run ${run.status}.`);
    } else {
      badge.hidden = true;
      launcher.setAttribute('aria-label', 'Open Discord Toolbox. Arrow keys move it.');
    }
    // Only the tab on screen is kept up to date; the others catch up when shown.
    // Rebuilding hidden lists on every background tick made clicks and open
    // dropdowns drop.
    views.firstRun.update?.(state, reason);
    views.gate.update?.(state, reason);
    if (!gated) views[state.view]?.update?.(state, reason);
  }

  // Background ticks (counting, the closed-DM search, slow-down notices) are
  // batched to one render per frame. Anything the user did renders at once.
  const BACKGROUND = new Set(['discovery', 'status']);
  let pendingFrame = null;
  function schedule(state, reason) {
    if (BACKGROUND.has(reason)) {
      if (pendingFrame === null) {
        pendingFrame = win.requestAnimationFrame(() => {
          pendingFrame = null;
          render(app.state, reason);
        });
      }
      return;
    }
    if (pendingFrame !== null) {
      win.cancelAnimationFrame(pendingFrame);
      pendingFrame = null;
    }
    render(state, reason);
  }

  applyLayout();
  applyTheme();
  setOpen(layout.open, { focus: false });
  const unsubscribe = app.subscribe(schedule);

  return {
    host,
    shadow,
    open: () => setOpen(true),
    close: () => setOpen(false),
    customize: (open = true) => setCustomize(open, { focus: false }),
    selectTab,
    layout: () => structuredClone(layout),
    render: () => render(app.state, 'init'),
    destroy() {
      unsubscribe();
      stopTheme();
      win.removeEventListener('keydown', onShortcut, true);
      win.removeEventListener('resize', applyLayout);
      win.removeEventListener('pointermove', move);
      win.removeEventListener('pointerup', end);
      win.removeEventListener('pointercancel', end);
      host.remove();
    },
  };
}
