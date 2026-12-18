// The panel's stylesheet, scoped to its shadow root.

export const PANEL_CSS = `
:host {
  all: initial;
  --dt-font: "Segoe UI Variable Text", "Segoe UI", system-ui, -apple-system, "Helvetica Neue", Arial, sans-serif;
  --dt-bg: #fbfbfa;
  --dt-raised: #ffffff;
  --dt-sunken: #f1f2f1;
  --dt-line: #dcdfe2;
  --dt-line-strong: #8a9199;
  --dt-text: #16181b;
  --dt-muted: #59606a;
  --dt-accent: #0d7480;
  --dt-accent-strong: #0a5e68;
  --dt-on-accent: #ffffff;
  --dt-accent-soft: #e2f1f2;
  --dt-danger: #b42d34;
  --dt-danger-fill: #b42d34;
  --dt-on-danger: #ffffff;
  --dt-danger-soft: #fbe9ea;
  --dt-warning: #865700;
  --dt-warning-soft: #fbf1dc;
  --dt-success: #1d7a45;
  --dt-success-soft: #e3f2e9;
  --dt-uncertain: #6b4fb8;
  --dt-uncertain-soft: #eee9fb;
  --dt-focus: #0d7480;
  --dt-shadow: 0 14px 36px rgba(18, 24, 30, .16), 0 2px 6px rgba(18, 24, 30, .08);
  --dt-selection: rgba(13, 116, 128, .22);
  --dt-r-sm: 6px;
  --dt-r-md: 8px;
  --dt-r-lg: 14px;
  --dt-ease: cubic-bezier(.2, .7, .3, 1);
  --dt-width: 420px;
  color-scheme: light;
}
:host([data-theme="dark"]) {
  --dt-bg: #17191c;
  --dt-raised: #1f2226;
  --dt-sunken: #121416;
  --dt-line: #30343a;
  --dt-line-strong: #6f767f;
  --dt-text: #eceef0;
  --dt-muted: #a6adb5;
  --dt-accent: #52c2cb;
  --dt-accent-strong: #79d4da;
  --dt-on-accent: #062a2e;
  --dt-accent-soft: #15363a;
  --dt-danger: #f08085;
  --dt-danger-fill: #c43c43;
  --dt-on-danger: #ffffff;
  --dt-danger-soft: #3a1c1e;
  --dt-warning: #e7b450;
  --dt-warning-soft: #352a12;
  --dt-success: #55c487;
  --dt-success-soft: #163126;
  --dt-uncertain: #b6a0f5;
  --dt-uncertain-soft: #2b2442;
  --dt-focus: #79d4da;
  --dt-shadow: 0 16px 40px rgba(0, 0, 0, .42), 0 2px 8px rgba(0, 0, 0, .3);
  --dt-selection: rgba(82, 194, 203, .3);
  color-scheme: dark;
}
* { box-sizing: border-box; }
.root { font: 400 14px/20px var(--dt-font); color: var(--dt-text); -webkit-font-smoothing: antialiased; }
::selection { background: var(--dt-selection); }
[hidden] { display: none !important; }
.num { font-variant-numeric: tabular-nums; }
.muted { color: var(--dt-muted); }
.small { font-size: 12px; line-height: 16px; }
.sr-only { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
:focus-visible { outline: 2px solid var(--dt-focus); outline-offset: 2px; }

/* Launcher */
.launcher {
  position: fixed; right: 16px; bottom: 96px; z-index: 2147482900;
  width: 48px; height: 48px; display: grid; place-items: center; padding: 0;
  border: 1px solid var(--dt-line); border-radius: 12px; background: var(--dt-bg); color: var(--dt-text);
  box-shadow: var(--dt-shadow); cursor: pointer; touch-action: none;
  transition: transform 120ms var(--dt-ease), border-color 120ms var(--dt-ease);
}
.launcher:hover { border-color: var(--dt-line-strong); }
.launcher:active { transform: scale(.96); }
.launcher[data-floating="true"] { right: auto; bottom: auto; left: var(--dt-launcher-x); top: var(--dt-launcher-y); }
.launcher .badge {
  position: absolute; top: -6px; right: -6px; min-width: 20px; height: 20px; padding: 0 6px; border-radius: 10px; display: grid; place-items: center;
  background: var(--dt-accent); color: var(--dt-on-accent); font: 600 11px/20px var(--dt-font);
}
.mark { flex: none; display: block; }
.mark .mark-d { fill: var(--dt-accent); }
.mark .mark-t { fill: currentColor; }

/* Panel */
.panel {
  position: fixed; z-index: 2147482901;
  left: var(--dt-panel-x, calc(100vw - 436px)); top: var(--dt-panel-y, 48px);
  width: var(--dt-panel-w, 420px); height: var(--dt-panel-h, calc(100dvh - 64px));
  display: flex; flex-direction: column; overflow: hidden;
  background: color-mix(in srgb, var(--dt-bg) var(--dt-alpha, 100%), transparent);
  border: 1px solid var(--dt-line); border-radius: var(--dt-r-lg); box-shadow: var(--dt-shadow);
  container-type: inline-size;
}
:host([data-blur="soft"]) .panel { backdrop-filter: blur(10px) saturate(.95); }
:host([data-blur="strong"]) .panel { backdrop-filter: blur(18px) saturate(.9); }
:host([data-interaction]) .panel, :host([data-interaction]) .launcher { user-select: none; transition: none; }
:host([data-interaction="move"]) .header, :host([data-interaction="move"]) .handle { cursor: grabbing; }
.panel.opening { animation: dt-in 180ms var(--dt-ease); }
@keyframes dt-in { from { opacity: 0; transform: translateY(-6px); } to { opacity: 1; transform: none; } }
.header {
  display: grid; grid-template-columns: 44px minmax(0, 1fr) 44px 44px; align-items: center; gap: 2px;
  min-height: 56px; padding: 0 4px; border-bottom: 1px solid var(--dt-line); cursor: grab; user-select: none; touch-action: none;
}
.brand { display: flex; align-items: center; gap: 10px; min-width: 0; padding-left: 2px; }
.brand-text { min-width: 0; }
.handle { cursor: grab; touch-action: none; }
.header h1 { margin: 0; font: 600 15px/20px var(--dt-font); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.header .account { display: block; font: 400 12px/16px var(--dt-font); color: var(--dt-muted); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.tabs { flex: none; display: flex; padding: 0 8px; border-bottom: 1px solid var(--dt-line); background: var(--dt-sunken); overflow-x: auto; scrollbar-width: none; }
.tabs::-webkit-scrollbar { display: none; }
.tab {
  flex: 1 0 auto; min-height: 44px; padding: 0 10px; border: 0; border-bottom: 2px solid transparent; background: transparent;
  color: var(--dt-muted); font: 600 13px/18px var(--dt-font); cursor: pointer; white-space: nowrap;
  transition: color 120ms var(--dt-ease), border-color 180ms var(--dt-ease);
}
.tab:hover { color: var(--dt-text); }
.tab[aria-selected="true"] { color: var(--dt-text); border-bottom-color: var(--dt-accent); background: var(--dt-bg); }
.tab:focus-visible { outline-offset: -3px; }
.status { min-height: 0; padding: 0 16px; font-size: 13px; line-height: 18px; color: var(--dt-muted); }
.status:not(:empty) { padding: 8px 16px; border-bottom: 1px solid var(--dt-line); }
.status[data-tone="error"] { color: var(--dt-danger); }
.status[data-tone="ok"] { color: var(--dt-success); }
.scroll { flex: 1 1 auto; overflow: auto; overscroll-behavior: contain; scrollbar-width: thin; scrollbar-color: var(--dt-line-strong) transparent; display: flex; flex-direction: column; }
.scroll > * { flex: 1 0 auto; }
.stage, .view.flush { display: flex; flex-direction: column; flex: 1 0 auto; }
.footer-bar { margin-top: auto; }
.seg-full { display: grid; grid-auto-flow: unset; grid-template-columns: repeat(4, minmax(0, 1fr)); }
.seg-full button { padding: 2px 4px; font-size: 12px; line-height: 14px; white-space: normal; text-wrap: balance; }
.seg-full .seg-count { display: inline-block; margin-left: 4px; }
.seg-full .seg-count { opacity: .8; }
.task-hint { margin-top: -2px; }
.view { padding: 16px; display: grid; gap: 12px; align-content: start; }
.view.flush { padding: 0; gap: 0; }
.view p:empty, .view ul:empty { display: none; }
.footer-bar { position: sticky; bottom: 0; z-index: 1; display: flex; flex-wrap: wrap; justify-content: flex-end; gap: 8px; align-items: center; padding: 12px 16px; border-top: 1px solid var(--dt-line); background: var(--dt-bg); }
.footer-bar .grow { flex: 1 1 0; min-width: 0; }
.footer-bar .reason { flex: 1 1 100%; font-size: 12px; line-height: 16px; color: var(--dt-muted); text-align: right; }
.credit { display: flex; justify-content: center; padding: 0 48px; border-top: 1px solid var(--dt-line); background: var(--dt-sunken); }
.credit a { display: inline-flex; align-items: center; min-height: 44px; color: var(--dt-muted); font-size: 12px; line-height: 16px; text-decoration: none; padding: 0 8px; border-radius: var(--dt-r-sm); }
.credit a:hover { color: var(--dt-text); text-decoration: underline; text-underline-offset: 3px; }
.resize { position: absolute; bottom: 0; width: 44px; height: 44px; border: 0; padding: 0; background: transparent; color: var(--dt-muted); display: grid; place-items: center; touch-action: none; }
.resize.start { left: 0; cursor: nesw-resize; }
.resize.end { right: 0; cursor: nwse-resize; }
.resize.end .icon { transform: scaleX(-1); }
.resize:hover { color: var(--dt-text); }

/* Accents (all hold 4.5:1 in both themes) */
:host([data-accent="ocean"]) { --dt-accent: #1f63a6; --dt-accent-strong: #184f86; --dt-accent-soft: #e3edf7; --dt-on-accent: #ffffff; --dt-focus: #1f63a6; --dt-selection: rgba(31, 99, 166, .22); }
:host([data-accent="rose"]) { --dt-accent: #ad3560; --dt-accent-strong: #8e2b4e; --dt-accent-soft: #f8e6ec; --dt-on-accent: #ffffff; --dt-focus: #ad3560; --dt-selection: rgba(173, 53, 96, .2); }
:host([data-accent="slate"]) { --dt-accent: #4a5563; --dt-accent-strong: #374151; --dt-accent-soft: #e8ebef; --dt-on-accent: #ffffff; --dt-focus: #4a5563; --dt-selection: rgba(74, 85, 99, .22); }
:host([data-theme="dark"][data-accent="ocean"]) { --dt-accent: #6fa9e6; --dt-accent-strong: #92bdec; --dt-accent-soft: #172a3d; --dt-on-accent: #0a2238; --dt-focus: #92bdec; --dt-selection: rgba(111, 169, 230, .3); }
:host([data-theme="dark"][data-accent="rose"]) { --dt-accent: #ef8aab; --dt-accent-strong: #f4a8c0; --dt-accent-soft: #3a1a26; --dt-on-accent: #3a0a1c; --dt-focus: #f4a8c0; --dt-selection: rgba(239, 138, 171, .28); }
:host([data-theme="dark"][data-accent="slate"]) { --dt-accent: #b4bdc8; --dt-accent-strong: #cfd6de; --dt-accent-soft: #262b31; --dt-on-accent: #14181d; --dt-focus: #cfd6de; --dt-selection: rgba(180, 189, 200, .28); }

/* Compact density trims padding, never targets (44 px stays). */
:host([data-density="compact"]) .header { min-height: 50px; }
:host([data-density="compact"]) .view { padding: 12px; gap: 12px; }
:host([data-density="compact"]) .view.tight { gap: 6px; padding: 10px 12px; }
:host([data-density="compact"]) .chat { min-height: 48px; padding-top: 2px; padding-bottom: 2px; }
:host([data-density="compact"]) .select-bar { padding-right: 12px; }
:host([data-density="compact"]) .plan-item { padding: 8px 16px; gap: 6px; }
:host([data-density="compact"]) .footer-bar { padding: 8px 12px; }
:host([data-density="compact"]) .steps { padding: 8px 12px 0; }

/* Large launcher */
:host([data-launcher-size="large"]) .launcher { width: 56px; height: 56px; border-radius: 14px; }
:host([data-launcher-size="large"]) .launcher .mark { width: 48px; height: 28px; }

/* Customize popover */
.popover {
  position: absolute; top: 60px; right: 8px; left: 8px; z-index: 3; max-height: calc(100% - 68px); overflow: auto;
  display: grid; gap: 14px; padding: 4px 16px 16px; border: 1px solid var(--dt-line); border-radius: var(--dt-r-md);
  background: var(--dt-raised); box-shadow: var(--dt-shadow);
}
.pop-head { display: flex; align-items: center; justify-content: space-between; min-height: 48px; margin-right: -12px; }
.pop-head h2 { font-size: 15px; line-height: 20px; }
.pop-field { display: grid; gap: 6px; }
.pop-field[data-muted="true"] .seg { opacity: .6; }
.pop-note { display: none; margin: 0; color: var(--dt-muted); font-size: 12px; line-height: 16px; }
.pop-field[data-muted="true"] .pop-note { display: block; }
.pop-label { font-size: 12px; line-height: 16px; font-weight: 600; color: var(--dt-muted); }
.pop-foot { display: grid; gap: 8px; justify-items: start; padding-top: 4px; border-top: 1px solid var(--dt-line); }
.pop-foot .hint { padding-top: 8px; }
.seg-fill { display: grid; grid-auto-flow: column; grid-auto-columns: minmax(0, 1fr); width: 100%; }
.seg-fill button { padding: 0 6px; white-space: normal; line-height: 15px; }
.swatches { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 6px; }
.swatch {
  display: flex; align-items: center; justify-content: center; gap: 6px; min-height: 44px; padding: 0 6px;
  border: 1px solid var(--dt-line-strong); border-radius: var(--dt-r-md); background: var(--dt-raised); color: var(--dt-text);
  font: 600 12px/16px var(--dt-font); cursor: pointer;
}
.swatch[aria-checked="true"] { border-color: var(--dt-text); box-shadow: inset 0 0 0 1px var(--dt-text); }
.btn.preset[aria-pressed="true"] { border-color: var(--dt-text); box-shadow: inset 0 0 0 1px var(--dt-text); }
.swatch-dot { width: 14px; height: 14px; border-radius: 50%; flex: none; }
.swatch[data-accent="teal"] .swatch-dot { background: #0d7480; }
.swatch[data-accent="ocean"] .swatch-dot { background: #1f63a6; }
.swatch[data-accent="rose"] .swatch-dot { background: #ad3560; }
.swatch[data-accent="slate"] .swatch-dot { background: #4a5563; }
:host([data-theme="dark"]) .swatch[data-accent="teal"] .swatch-dot { background: #52c2cb; }
:host([data-theme="dark"]) .swatch[data-accent="ocean"] .swatch-dot { background: #6fa9e6; }
:host([data-theme="dark"]) .swatch[data-accent="rose"] .swatch-dot { background: #ef8aab; }
:host([data-theme="dark"]) .swatch[data-accent="slate"] .swatch-dot { background: #b4bdc8; }
.range-row { display: grid; grid-template-columns: minmax(0, 1fr) 48px; align-items: center; gap: 10px; min-height: 44px; }
.range-row input { width: 100%; accent-color: var(--dt-accent); height: 44px; margin: 0; cursor: pointer; }
.range-row output { text-align: right; font-weight: 600; font-size: 13px; }

/* Type */
h2 { margin: 0; font: 600 16px/22px var(--dt-font); letter-spacing: -0.005em; }
h3 { margin: 0; font: 600 14px/20px var(--dt-font); }
p { margin: 0; }
.lede { color: var(--dt-muted); font-size: 13px; line-height: 18px; }
.stack { display: grid; gap: 8px; }
.stack-lg { display: grid; gap: 16px; }
.row-flex { display: flex; gap: 8px; align-items: center; flex-wrap: wrap; }

/* Controls */
.btn {
  display: inline-flex; align-items: center; justify-content: center; gap: 8px;
  min-height: 44px; padding: 0 16px; border: 1px solid var(--dt-line-strong); border-radius: var(--dt-r-md);
  background: var(--dt-raised); color: var(--dt-text); font: 600 14px/20px var(--dt-font); cursor: pointer; white-space: nowrap;
  transition: background 120ms var(--dt-ease), border-color 120ms var(--dt-ease), color 120ms var(--dt-ease);
}
.btn:hover { border-color: var(--dt-text); }
.btn.primary { background: var(--dt-accent); border-color: var(--dt-accent); color: var(--dt-on-accent); }
.btn.primary:hover { background: var(--dt-accent-strong); border-color: var(--dt-accent-strong); }
.btn.danger { background: var(--dt-danger-fill); border-color: var(--dt-danger-fill); color: var(--dt-on-danger); }
.btn.danger:hover { filter: brightness(1.08); }
.btn.quiet { background: transparent; border-color: transparent; color: var(--dt-muted); padding: 0 12px; }
.btn.quiet:hover { color: var(--dt-text); background: var(--dt-sunken); }
.btn.small { min-height: 44px; padding: 0 12px; font-size: 13px; }
.btn[disabled], .btn[aria-disabled="true"] { opacity: .45; cursor: not-allowed; filter: none; }
.icon-btn {
  display: inline-grid; place-items: center; width: 44px; height: 44px; padding: 0; border: 0; border-radius: var(--dt-r-md);
  background: transparent; color: var(--dt-muted); cursor: pointer;
}
.icon-btn:hover { color: var(--dt-text); background: var(--dt-sunken); }
.icon-btn[aria-pressed="true"] { color: var(--dt-accent); }
.input, select.input {
  min-height: 44px; width: 100%; padding: 0 12px; border: 1px solid var(--dt-line-strong); border-radius: var(--dt-r-sm);
  background: var(--dt-raised); color: var(--dt-text); font: 400 14px/20px var(--dt-font);
}
.input::placeholder { color: var(--dt-muted); }
.input:hover { border-color: var(--dt-text); }
.input[aria-invalid="true"] { border-color: var(--dt-danger); }
textarea.input { min-height: 88px; padding: 10px 12px; resize: vertical; }
.input.num-input { width: 96px; }
.search { position: relative; flex: 1 1 200px; }
.search .icon { position: absolute; left: 12px; top: 12px; color: var(--dt-muted); pointer-events: none; }
.search .input { padding-left: 40px; }
.check {
  display: grid; grid-template-columns: 20px minmax(0, 1fr); gap: 12px; align-items: center; min-height: 44px; cursor: pointer;
}
.check input, .radio input {
  appearance: none; margin: 0; width: 20px; height: 20px; border: 1.5px solid var(--dt-line-strong); border-radius: 5px;
  background: var(--dt-raised); display: grid; place-items: center; cursor: pointer;
}
.radio input { border-radius: 50%; }
.check input:checked, .radio input:checked { background: var(--dt-accent); border-color: var(--dt-accent); }
.check input:checked::after { content: ""; width: 10px; height: 5px; border: 2px solid var(--dt-on-accent); border-top: 0; border-right: 0; transform: translateY(-1px) rotate(-45deg); }
.radio input:checked::after { content: ""; width: 8px; height: 8px; border-radius: 50%; background: var(--dt-on-accent); }
.check input:disabled { opacity: .45; cursor: not-allowed; }
.radio { display: grid; grid-template-columns: 20px minmax(0, 1fr); gap: 12px; align-items: start; min-height: 44px; padding: 12px 0; cursor: pointer; }
.radio input { margin-top: 0; }
.hint { display: block; color: var(--dt-muted); font-size: 12px; line-height: 16px; margin-top: 2px; }
.field { display: grid; gap: 6px; }
.field label { font-weight: 600; font-size: 13px; line-height: 18px; }
fieldset { margin: 0; padding: 0; border: 0; min-width: 0; }
legend { padding: 0; font: 600 14px/20px var(--dt-font); margin-bottom: 4px; }
details.disclosure { border: 1px solid var(--dt-line); border-radius: var(--dt-r-md); background: var(--dt-raised); }
details.disclosure > summary {
  list-style: none; display: flex; align-items: center; justify-content: space-between; gap: 8px; min-height: 44px; padding: 0 12px;
  cursor: pointer; font-weight: 600; border-radius: var(--dt-r-md);
}
details.disclosure > summary::-webkit-details-marker { display: none; }
details.disclosure > summary .icon { transition: transform 180ms var(--dt-ease); color: var(--dt-muted); }
details.disclosure[open] > summary .icon { transform: rotate(180deg); }
details.disclosure > .body { padding: 4px 12px 12px; display: grid; gap: 4px; border-top: 1px solid var(--dt-line); }

/* Chats: the quiet tool row and its panels */
.view.tight { gap: 8px; padding: 12px 16px; }
.tool-row { display: flex; flex-wrap: wrap; gap: 0 2px; margin: -4px -10px -6px; }
.toggle {
  display: inline-flex; align-items: center; gap: 6px; min-height: 44px; padding: 0 10px; border: 0; border-radius: var(--dt-r-md);
  background: transparent; color: var(--dt-muted); font: 600 13px/18px var(--dt-font); cursor: pointer; white-space: nowrap;
  transition: color 120ms var(--dt-ease), background 120ms var(--dt-ease);
}
.toggle .icon { flex: none; }
.toggle:hover { color: var(--dt-text); background: var(--dt-sunken); }
.toggle[aria-expanded="true"] { color: var(--dt-text); background: var(--dt-accent-soft); }
.toggle[aria-expanded="true"] .icon { color: var(--dt-accent); }
.toggle-count { min-width: 18px; height: 18px; padding: 0 5px; border-radius: 9px; background: var(--dt-accent); color: var(--dt-on-accent); font-size: 11px; line-height: 18px; text-align: center; }
.panel-body { display: grid; gap: 4px; padding: 8px 12px 12px; border: 1px solid var(--dt-line); border-radius: var(--dt-r-md); background: var(--dt-raised); }
.panel-body .lede { padding: 4px 0 8px; }
.pick-group { margin: 8px 0 0; font-size: 12px; line-height: 16px; color: var(--dt-muted); font-weight: 600; }
.pick-option {
  display: grid; grid-template-columns: 18px minmax(0, 1fr); gap: 10px; align-items: start; width: 100%; min-height: 44px; padding: 10px 8px;
  margin: 0 -8px; width: calc(100% + 16px); border: 0; border-radius: var(--dt-r-sm); background: transparent; color: inherit; font: inherit; text-align: left; cursor: pointer;
}
.pick-option .icon { color: var(--dt-muted); margin-top: 1px; }
.pick-option strong { font-weight: 600; display: block; }
.pick-option:hover { background: var(--dt-sunken); }
.pick-option[aria-pressed="true"] { background: var(--dt-accent-soft); }
.pick-option[aria-pressed="true"] .icon { color: var(--dt-accent); }

/* Notices */
.notice { display: grid; grid-template-columns: 20px minmax(0, 1fr); gap: 10px; padding: 12px; border-radius: var(--dt-r-md); border: 1px solid var(--dt-line); background: var(--dt-sunken); font-size: 13px; line-height: 18px; }
.notice .icon { color: var(--dt-muted); }
.notice.warning { background: var(--dt-warning-soft); border-color: color-mix(in srgb, var(--dt-warning) 35%, transparent); }
.notice.warning .icon { color: var(--dt-warning); }
.notice.danger { background: var(--dt-danger-soft); border-color: color-mix(in srgb, var(--dt-danger) 35%, transparent); }
.notice.danger .icon { color: var(--dt-danger); }
.notice.ok { background: var(--dt-success-soft); border-color: color-mix(in srgb, var(--dt-success) 35%, transparent); }
.notice.ok .icon { color: var(--dt-success); }
.notice strong { font-weight: 600; }

/* Who to show */
.show-seg { display: flex; }
.show-seg button { flex: 1 1 auto; display: flex; align-items: center; justify-content: center; gap: 5px; padding: 0 8px; white-space: nowrap; }
.show-seg .seg-count { font-weight: 400; opacity: .85; }
.inline-note { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px; }
.inline-note .hint { margin: 0; flex: 1 1 180px; }

/* Action bar: how much goes, what happens after, Delete */
.action-bar { display: grid; gap: 8px; justify-content: stretch; }
.action-fields { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; }
.field { display: grid; gap: 4px; min-width: 0; }
.field-label { font-size: 12px; line-height: 16px; font-weight: 600; color: var(--dt-muted); }
.action-hint { margin: 0; font-size: 12px; line-height: 16px; color: var(--dt-muted); }
.action-buttons { display: flex; align-items: center; gap: 4px; margin-left: -12px; }
.action-buttons .grow { flex: 1 1 0; }
.btn.go { padding: 0 18px; }

/* Progress */
.progress { display: grid; gap: 6px; }
.bar { height: 6px; border-radius: 3px; background: var(--dt-line); overflow: hidden; }
.bar > span { display: block; height: 100%; width: 0; background: var(--dt-accent); border-radius: 3px; transition: width 240ms var(--dt-ease); }
.bar[data-indeterminate="true"] > span { width: 30%; animation: dt-slide 1.4s var(--dt-ease) infinite; }
@keyframes dt-slide { from { transform: translateX(-100%); } to { transform: translateX(340%); } }

/* Select bar + list: the select-all box lines up with the rows' boxes */
.select-bar {
  position: sticky; top: 0; z-index: 1; display: flex; align-items: center; gap: 8px; min-height: 44px; padding: 0 16px 0 8px;
  border-top: 1px solid var(--dt-line); border-bottom: 1px solid var(--dt-line); background: var(--dt-bg);
}
.select-all { display: flex; align-items: center; gap: 10px; min-height: 44px; min-width: 0; cursor: pointer; font-size: 13px; line-height: 18px; font-weight: 600; color: var(--dt-muted); }
.select-all:hover { color: var(--dt-text); }
.select-all .pick { display: grid; place-items: center; width: 44px; height: 44px; flex: none; }
.select-all input { appearance: none; margin: 0; width: 20px; height: 20px; border: 1.5px solid var(--dt-line-strong); border-radius: 5px; background: var(--dt-raised); display: grid; place-items: center; cursor: pointer; }
.select-all input:checked, .select-all input:indeterminate { background: var(--dt-accent); border-color: var(--dt-accent); }
.select-all input:checked::after { content: ""; width: 10px; height: 5px; border: 2px solid var(--dt-on-accent); border-top: 0; border-right: 0; transform: translateY(-1px) rotate(-45deg); }
.select-all input:indeterminate::after { content: ""; width: 10px; height: 2px; border-radius: 1px; background: var(--dt-on-accent); }
.select-all input:disabled { opacity: .35; cursor: not-allowed; }
.select-bar .count { margin-left: auto; font-size: 13px; line-height: 18px; color: var(--dt-muted); text-align: right; white-space: nowrap; }
.list { list-style: none; margin: 0; padding: 0; }
.chat {
  display: grid; grid-template-columns: 44px 32px minmax(0, 1fr) auto 44px; align-items: center; gap: 0 10px;
  min-height: 56px; padding: 2px 4px 2px 8px; border-bottom: 1px solid var(--dt-line);
}
.chat { cursor: pointer; }
.chat:hover { background: var(--dt-sunken); }
.chat[data-selected="true"] { background: var(--dt-accent-soft); }
.chat[data-protected="true"] .name { color: var(--dt-muted); }
.chat .pick { display: grid; place-items: center; width: 44px; height: 44px; cursor: pointer; }
.chat .pick input { appearance: none; margin: 0; width: 20px; height: 20px; border: 1.5px solid var(--dt-line-strong); border-radius: 5px; background: var(--dt-raised); display: grid; place-items: center; cursor: pointer; }
.chat .pick input:checked { background: var(--dt-accent); border-color: var(--dt-accent); }
.chat .pick input:checked::after { content: ""; width: 10px; height: 5px; border: 2px solid var(--dt-on-accent); border-top: 0; border-right: 0; transform: translateY(-1px) rotate(-45deg); }
.chat .pick input:disabled { opacity: .35; cursor: not-allowed; }
.avatar { width: 32px; height: 32px; border-radius: 50%; display: grid; place-items: center; font: 600 13px/1 var(--dt-font); color: #fff; background: var(--dt-avatar, var(--dt-accent)); overflow: hidden; }
.avatar img { width: 100%; height: 100%; object-fit: cover; }
.avatar.group { border-radius: 9px; }
.chat .main { min-width: 0; display: grid; gap: 2px; }
.chat .name { font-weight: 600; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.chat .meta { font-size: 12px; line-height: 16px; color: var(--dt-muted); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.chat .mine { text-align: right; font-size: 13px; line-height: 18px; }
.chat .mine strong { display: block; font-weight: 600; font-size: 14px; }
.tag { display: inline-flex; align-items: center; height: 18px; padding: 0 6px; border-radius: 4px; font-size: 11px; line-height: 16px; font-weight: 600; background: var(--dt-sunken); color: var(--dt-muted); border: 1px solid var(--dt-line); vertical-align: 1px; margin-right: 6px; }
.tag[data-status="blocked"] { color: var(--dt-danger); }
.tag[data-status="deleted"] { color: var(--dt-uncertain); }
.star { color: var(--dt-muted); }
.star[aria-pressed="true"] { color: var(--dt-warning); }
.empty { padding: 32px 16px; text-align: center; color: var(--dt-muted); display: grid; gap: 12px; justify-items: center; }

/* Pixel strip (signature) */
.strip { display: grid; grid-template-columns: repeat(24, 8px); gap: 2px; min-height: 8px; }
.strip i { display: block; width: 8px; height: 8px; border-radius: 2px; background: var(--dt-accent); transition: background 240ms var(--dt-ease), box-shadow 240ms var(--dt-ease); }
.strip i[data-s="kept"] { background: transparent; box-shadow: inset 0 0 0 1px var(--dt-line-strong); }
.strip i[data-s="done"] { background: transparent; box-shadow: inset 0 0 0 1px var(--dt-accent); }
.strip i[data-s="failed"] { background: var(--dt-danger); }
.strip i[data-s="uncertain"] { background: var(--dt-uncertain); }
.strip i[data-s="empty"] { background: var(--dt-line); }

/* Review + run */
.facts { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 1px; background: var(--dt-line); border: 1px solid var(--dt-line); border-radius: var(--dt-r-md); overflow: hidden; margin: 0; }
.facts div { background: var(--dt-raised); padding: 10px 12px; display: grid; gap: 2px; align-content: start; }
.facts div:last-child:nth-child(odd) { grid-column: 1 / -1; }
.facts dt { font-size: 12px; line-height: 16px; color: var(--dt-muted); }
.facts dd { margin: 0; font-weight: 600; font-size: 14px; line-height: 20px; font-variant-numeric: tabular-nums; }
.facts dd.danger { color: var(--dt-danger); }
.plan-item { display: grid; gap: 6px; padding: 10px 16px; border-bottom: 1px solid var(--dt-line); }
.plan-item .foot { display: flex; flex-wrap: wrap; align-items: baseline; gap: 2px 10px; }
.plan-item .top { display: flex; align-items: baseline; gap: 8px; }
.plan-item .top .name { font-weight: 600; flex: 1 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.plan-item .top .figure { font-size: 13px; color: var(--dt-muted); white-space: nowrap; }
.plan-item .after { font-size: 12px; line-height: 16px; color: var(--dt-muted); }
.plan-item[data-state="running"] { background: var(--dt-accent-soft); }
.plan-item select.input { min-height: 44px; width: auto; max-width: 100%; font-size: 13px; }
.result { font-size: 12px; font-weight: 600; }
.result[data-tone="ok"] { color: var(--dt-success); }
.result[data-tone="warn"] { color: var(--dt-warning); }
.result[data-tone="bad"] { color: var(--dt-danger); }
.result[data-tone="unsure"] { color: var(--dt-uncertain); }

/* The one confirm before a run */
.scrim {
  position: absolute; inset: 0; z-index: 5; display: grid; place-items: center; padding: 16px;
  background: rgba(10, 12, 14, .38); border-radius: inherit;
}
:host([data-theme="dark"]) .scrim { background: rgba(0, 0, 0, .5); }
.sheet {
  width: 100%; max-width: 400px; max-height: 100%; overflow: auto; display: grid; gap: 14px; padding: 20px;
  border: 1px solid var(--dt-line); border-radius: 12px; background: var(--dt-raised); box-shadow: var(--dt-shadow);
  animation: dt-sheet 160ms var(--dt-ease);
}
@keyframes dt-sheet { from { opacity: 0; transform: translateY(8px) scale(.985); } to { opacity: 1; transform: none; } }
.sheet h2 { font-size: 17px; line-height: 22px; }
.sheet-facts { display: grid; gap: 8px; margin: 0; }
.sheet-facts div { display: grid; grid-template-columns: 92px minmax(0, 1fr); gap: 12px; }
.sheet-facts dt { color: var(--dt-muted); font-size: 13px; line-height: 18px; }
.sheet-facts dd { margin: 0; font-size: 13px; line-height: 18px; font-weight: 600; overflow-wrap: anywhere; }
.sheet-notes { font-size: 13px; line-height: 18px; color: var(--dt-muted); }
.sheet-actions { display: flex; flex-wrap: wrap; justify-content: flex-end; gap: 8px; padding-top: 2px; }
.run-head { display: grid; gap: 10px; padding: 16px 16px 12px; border-bottom: 1px solid var(--dt-line); }
.run-line { display: flex; flex-wrap: wrap; gap: 4px 16px; font-size: 13px; line-height: 18px; color: var(--dt-muted); }
.run-line strong { color: var(--dt-text); font-weight: 600; }
.run-line .bad { color: var(--dt-danger); }
.after-list { padding: 12px 16px; }
.run-controls { display: flex; flex-wrap: wrap; gap: 8px; }
.kv { display: flex; justify-content: space-between; gap: 12px; font-size: 13px; line-height: 18px; color: var(--dt-muted); }
.kv strong { color: var(--dt-text); font-weight: 600; }
.legend { display: flex; flex-wrap: wrap; gap: 4px 14px; font-size: 12px; line-height: 16px; color: var(--dt-muted); }
.legend span { display: inline-flex; align-items: center; gap: 6px; }
.legend i { width: 8px; height: 8px; border-radius: 2px; display: inline-block; background: var(--dt-accent); }
.legend i[data-s="done"] { background: transparent; box-shadow: inset 0 0 0 1px var(--dt-accent); }
.legend i[data-s="kept"] { background: transparent; box-shadow: inset 0 0 0 1px var(--dt-line-strong); }
.legend i[data-s="failed"] { background: var(--dt-danger); }
.legend i[data-s="uncertain"] { background: var(--dt-uncertain); }

/* First run */
.first-run { padding: 20px 16px; display: grid; gap: 16px; }
.first-run ul { margin: 0; padding: 0; list-style: none; display: grid; gap: 12px; }
.first-run li { display: grid; grid-template-columns: 20px minmax(0, 1fr); gap: 10px; font-size: 14px; line-height: 20px; }
.first-run li .icon { color: var(--dt-accent); margin-top: 0; }
.first-run li.risk .icon { color: var(--dt-danger); }

/* Settings + history */
.section { display: grid; gap: 8px; padding-bottom: 16px; border-bottom: 1px solid var(--dt-line); }
.section:last-child { border-bottom: 0; padding-bottom: 0; }
.seg { display: inline-grid; grid-auto-flow: column; border: 1px solid var(--dt-line-strong); border-radius: var(--dt-r-md); overflow: hidden; }
.seg button { min-height: 44px; padding: 0 14px; border: 0; background: var(--dt-raised); color: var(--dt-muted); font: 600 13px/18px var(--dt-font); cursor: pointer; }
.seg button + button { border-left: 1px solid var(--dt-line-strong); }
.seg button[aria-checked="true"] { background: var(--dt-accent); color: var(--dt-on-accent); }
.log { list-style: none; margin: 0; padding: 0; }
.log li { padding: 12px 16px; border-bottom: 1px solid var(--dt-line); display: grid; gap: 4px; }
.log .when { font-size: 12px; color: var(--dt-muted); }

@container (max-width: 400px) {
  .seg-full .seg-count, .show-seg .seg-count { display: none; }
  .tab { padding: 0 6px; }
  .options .label { display: none; }
}
@container (max-width: 380px) {
  .chat { grid-template-columns: 44px minmax(0, 1fr) auto 44px; }
  .chat .avatar { display: none; }
  .tab { font-size: 12px; }
  .sheet { padding: 16px; }
  .sheet-facts div { grid-template-columns: minmax(0, 1fr); gap: 0; }
  .facts { grid-template-columns: minmax(0, 1fr); }
  .strip { grid-template-columns: repeat(24, 7px); gap: 2px; }
  .strip i { width: 7px; height: 7px; }
}
@media (max-width: 600px) {
  .panel { left: 0; right: 0; top: auto; bottom: 0; width: 100vw; height: min(82dvh, 760px); border-radius: var(--dt-r-lg) var(--dt-r-lg) 0 0; border-bottom: 0; }
  .handle { display: none; }
  .header { grid-template-columns: minmax(0, 1fr) 44px 44px; padding-left: 12px; }
  .header { cursor: default; }
  .resize { display: none; }
}
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { animation-duration: 1ms !important; animation-iteration-count: 1 !important; transition-duration: 1ms !important; }
}
@media (forced-colors: active) {
  .panel, .launcher, .btn, .input, .chat, details.disclosure { border: 1px solid CanvasText; }
  .strip i, .legend i { forced-color-adjust: none; }
  .tab[aria-selected="true"] { border-bottom-color: Highlight; }
  :focus-visible { outline-color: Highlight; }
}
`;
