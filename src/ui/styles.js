export const PANEL_CSS = `
:host {
  all: initial;
  --dt-font: "gg sans", "Noto Sans", "Helvetica Neue", Helvetica, Arial, sans-serif;
  --dt-bg: #fbfbfb;
  --dt-raised: #ffffff;
  --dt-sunken: #f3f3f4;
  --dt-hover: rgba(151, 151, 159, .12);
  --dt-selected: rgba(151, 151, 159, .16);
  --dt-active: rgba(151, 151, 159, .24);
  --dt-secondary: rgba(151, 151, 159, .12);
  --dt-secondary-hover: rgba(151, 151, 159, .24);
  --dt-line: rgba(151, 151, 159, .28);
  --dt-line-strong: rgba(151, 151, 159, .4);
  --dt-check-edge: #84858d;
  --dt-input: rgba(0, 0, 0, .02);
  --dt-input-edge: rgba(151, 151, 159, .4);
  --dt-text: #2e2e34;
  --dt-strong: #28282d;
  --dt-muted: #6c6d76;
  --dt-subtle: #595a63;
  --dt-accent: #5865f2;
  --dt-accent-hover: #4752c4;
  --dt-on-accent: #ffffff;
  --dt-accent-soft: rgba(88, 101, 242, .12);
  --dt-danger: #d6363f;
  --dt-danger-fill: #d22d39;
  --dt-danger-hover: #a12828;
  --dt-danger-soft: rgba(214, 54, 63, .1);
  --dt-warning: #9a5f00;
  --dt-warning-soft: rgba(187, 115, 0, .12);
  --dt-success: #1f7a45;
  --dt-success-soft: rgba(38, 145, 83, .12);
  --dt-uncertain: #6a4fc9;
  --dt-uncertain-soft: rgba(122, 92, 214, .12);
  --dt-focus: #00a8fc;
  --dt-scroll: #8b8c94;
  --dt-shadow: 0 12px 24px rgba(0, 0, 0, .16), 0 0 0 1px rgba(6, 6, 7, .08);
  --dt-chevron: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' fill='none' stroke='%236c6d76' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E");
  --dt-r-xs: 4px;
  --dt-r-sm: 8px;
  --dt-r-md: 12px;
  --dt-r-lg: 16px;
  color-scheme: light;
}
:host([data-theme="dark"]) {
  --dt-bg: #323339;
  --dt-raised: #393a41;
  --dt-sunken: #2c2d32;
  --dt-hover: rgba(151, 151, 159, .12);
  --dt-selected: rgba(151, 151, 159, .16);
  --dt-active: rgba(151, 151, 159, .2);
  --dt-secondary: rgba(151, 151, 159, .12);
  --dt-secondary-hover: rgba(151, 151, 159, .2);
  --dt-line: rgba(151, 151, 159, .12);
  --dt-line-strong: rgba(151, 151, 159, .2);
  --dt-check-edge: rgba(151, 151, 159, .64);
  --dt-input: rgba(0, 0, 0, .08);
  --dt-input-edge: rgba(151, 151, 159, .2);
  --dt-text: #f2f2f3;
  --dt-strong: #ffffff;
  --dt-muted: #abacb2;
  --dt-subtle: #c4c5cb;
  --dt-accent: #5865f2;
  --dt-accent-hover: #4654c0;
  --dt-accent-soft: rgba(88, 101, 242, .24);
  --dt-danger: #f57976;
  --dt-danger-fill: #d22d39;
  --dt-danger-hover: #a12828;
  --dt-danger-soft: rgba(218, 62, 68, .16);
  --dt-warning: #fdb833;
  --dt-warning-soft: rgba(253, 184, 51, .12);
  --dt-success: #4cc27a;
  --dt-success-soft: rgba(61, 158, 96, .16);
  --dt-uncertain: #b39dfa;
  --dt-uncertain-soft: rgba(167, 139, 250, .16);
  --dt-scroll: #75777f;
  --dt-shadow: 0 12px 24px rgba(0, 0, 0, .32), 0 0 0 1px rgba(6, 6, 7, .2);
  --dt-chevron: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' fill='none' stroke='%23abacb2' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E");
  color-scheme: dark;
}
:host([data-follow="true"]) {
  --dt-font: var(--font-primary, "gg sans", "Noto Sans", "Helvetica Neue", Helvetica, Arial, sans-serif);
}
:host([data-follow="true"][data-theme="dark"]) {
  --dt-bg: var(--background-base-lower, #323339);
  --dt-raised: var(--background-surface-high, #393a41);
  --dt-sunken: var(--background-base-lowest, #2c2d32);
  --dt-hover: var(--background-mod-subtle, rgba(151, 151, 159, .12));
  --dt-selected: var(--background-mod-normal, rgba(151, 151, 159, .16));
  --dt-active: var(--background-mod-strong, rgba(151, 151, 159, .2));
  --dt-line: var(--border-subtle, rgba(151, 151, 159, .12));
  --dt-line-strong: var(--border-normal, rgba(151, 151, 159, .2));
  --dt-check-edge: var(--checkbox-border-default, rgba(151, 151, 159, .64));
  --dt-input: var(--input-background-default, rgba(0, 0, 0, .08));
  --dt-input-edge: var(--input-border-default, rgba(151, 151, 159, .2));
  --dt-text: var(--text-default, #f2f2f3);
  --dt-strong: var(--text-strong, #ffffff);
  --dt-muted: var(--text-muted, #abacb2);
  --dt-subtle: var(--text-subtle, #c4c5cb);
  --dt-danger-fill: var(--control-critical-primary-background-default, #d22d39);
}
:host([data-follow="true"][data-theme="light"]) {
  --dt-bg: var(--background-base-lower, #fbfbfb);
  --dt-raised: var(--background-surface-high, #ffffff);
  --dt-sunken: var(--background-base-lowest, #f3f3f4);
  --dt-hover: var(--background-mod-subtle, rgba(151, 151, 159, .12));
  --dt-selected: var(--background-mod-normal, rgba(151, 151, 159, .16));
  --dt-active: var(--background-mod-strong, rgba(151, 151, 159, .24));
  --dt-line: var(--border-subtle, rgba(151, 151, 159, .28));
  --dt-line-strong: var(--border-normal, rgba(151, 151, 159, .4));
  --dt-check-edge: var(--checkbox-border-default, #84858d);
  --dt-input: var(--input-background-default, rgba(0, 0, 0, .02));
  --dt-input-edge: var(--input-border-default, rgba(151, 151, 159, .4));
  --dt-text: var(--text-default, #2e2e34);
  --dt-strong: var(--text-strong, #28282d);
  --dt-muted: var(--text-muted, #6c6d76);
  --dt-subtle: var(--text-subtle, #595a63);
  --dt-danger-fill: var(--control-critical-primary-background-default, #d22d39);
}
:host([data-follow="true"][data-accent="blurple"]) { --dt-accent: var(--brand-500, #5865f2); }
:host([data-accent="green"]) { --dt-accent: #248046; --dt-accent-hover: #1a6334; --dt-accent-soft: rgba(36, 128, 70, .16); }
:host([data-accent="fuchsia"]) { --dt-accent: #c93b88; --dt-accent-hover: #a52e6f; --dt-accent-soft: rgba(201, 59, 136, .16); }
:host([data-accent="grey"]) { --dt-accent: #4e5058; --dt-accent-hover: #3c3e45; --dt-accent-soft: rgba(78, 80, 88, .2); }
:host([data-theme="dark"][data-accent="grey"]) { --dt-accent: #6d6f78; --dt-accent-hover: #80848e; }

* { box-sizing: border-box; }
.body-wrap { display: contents; }
.root { font: 400 14px/18px var(--dt-font); color: var(--dt-text); -webkit-font-smoothing: antialiased; }
::selection { background: var(--dt-accent-soft); }
[hidden] { display: none !important; }
.num { font-variant-numeric: tabular-nums; }
.muted { color: var(--dt-muted); }
.small { font-size: 12px; line-height: 16px; }
.sr-only { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
:focus-visible { outline: 2px solid var(--dt-focus); outline-offset: 2px; }

.launcher {
  position: fixed; right: 16px; bottom: 96px; z-index: 2147482900;
  width: 48px; height: 48px; display: grid; place-items: center; padding: 0;
  border: 0; border-radius: 50%; background: var(--dt-raised); color: var(--dt-text);
  box-shadow: var(--dt-shadow); cursor: pointer; touch-action: none;
  transition: border-radius 160ms ease-out, background 160ms ease-out;
}
.launcher:hover { border-radius: var(--dt-r-lg); background: var(--dt-accent); color: var(--dt-on-accent); }
.launcher:hover .mark .mark-d { fill: currentColor; }
.launcher:active { transform: translateY(1px); }
.launcher[data-floating="true"] { right: auto; bottom: auto; left: var(--dt-launcher-x); top: var(--dt-launcher-y); }
.launcher .badge {
  position: absolute; top: -4px; right: -4px; min-width: 20px; height: 20px; padding: 0 6px; border-radius: 10px; display: grid; place-items: center;
  background: var(--dt-danger-fill); color: #ffffff; font: 700 11px/20px var(--dt-font); box-shadow: 0 0 0 3px var(--dt-sunken);
}
.mark { flex: none; display: block; }
.mark .mark-d { fill: var(--dt-accent); }
.mark .mark-t { fill: currentColor; }

.panel {
  position: fixed; z-index: 2147482901;
  left: var(--dt-panel-x, calc(100vw - 476px)); top: var(--dt-panel-y, 48px);
  width: var(--dt-panel-w, 460px); height: var(--dt-panel-h, calc(100dvh - 64px));
  display: flex; flex-direction: column; overflow: hidden;
  background: color-mix(in srgb, var(--dt-bg) var(--dt-alpha, 100%), transparent);
  border-radius: var(--dt-r-md); box-shadow: var(--dt-shadow);
  container-type: inline-size;
}
:host([data-blur="soft"]) .panel { backdrop-filter: blur(10px); }
:host([data-blur="strong"]) .panel { backdrop-filter: blur(18px); }
:host([data-interaction]) .panel, :host([data-interaction]) .launcher { user-select: none; transition: none; }
:host([data-interaction="move"]) .header, :host([data-interaction="move"]) .handle { cursor: grabbing; }
.panel.opening { animation: dt-in 160ms ease-out; }
@keyframes dt-in { from { opacity: 0; transform: translateY(-4px) scale(.99); } to { opacity: 1; transform: none; } }
.header {
  flex: none; display: grid; grid-template-columns: 32px minmax(0, 1fr) 32px 32px; align-items: center; gap: 4px;
  min-height: 56px; padding: 0 12px; border-bottom: 1px solid var(--dt-line); cursor: grab; user-select: none; touch-action: none;
}
.brand { display: flex; align-items: center; gap: 12px; min-width: 0; padding-left: 4px; }
.brand-text { min-width: 0; }
.handle { cursor: grab; touch-action: none; }
.header h1 { margin: 0; font: 600 16px/20px var(--dt-font); color: var(--dt-strong); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.header .account { display: block; font: 400 12px/16px var(--dt-font); color: var(--dt-muted); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.tabs { flex: none; display: flex; gap: 4px; padding: 10px 12px; border-bottom: 1px solid var(--dt-line); overflow-x: auto; scrollbar-width: none; }
.tabs::-webkit-scrollbar { display: none; }
.tab {
  flex: 1 0 auto; height: 32px; padding: 0 10px; border: 0; border-radius: var(--dt-r-sm); background: transparent;
  color: var(--dt-muted); font: 500 15px/20px var(--dt-font); cursor: pointer; white-space: nowrap;
  transition: background 120ms ease-out, color 120ms ease-out;
}
.tab:hover { color: var(--dt-text); background: var(--dt-hover); }
.tab[aria-selected="true"] { color: var(--dt-strong); background: var(--dt-active); }
.status { flex: none; min-height: 0; padding: 0 16px; font-size: 13px; line-height: 18px; color: var(--dt-muted); }
.status:not(:empty) { padding: 10px 16px; border-bottom: 1px solid var(--dt-line); }
.status[data-tone="error"] { color: var(--dt-danger); }
.status[data-tone="ok"] { color: var(--dt-success); }
.scroll { flex: 1 1 auto; overflow: auto; overscroll-behavior: contain; display: flex; flex-direction: column; scrollbar-width: thin; scrollbar-color: var(--dt-scroll) transparent; }
.scroll::-webkit-scrollbar { width: 8px; }
.scroll::-webkit-scrollbar-thumb { background: var(--dt-scroll); border-radius: 4px; border: 2px solid transparent; background-clip: padding-box; }
.scroll > * { flex: 1 0 auto; }
.stage { display: flex; flex-direction: column; flex: 1 0 auto; }
.view { padding: 16px; display: grid; gap: 16px; align-content: start; }
.view.flush { display: flex; flex-direction: column; flex: 1 0 auto; padding: 0; gap: 0; }
.view.tight { gap: 12px; padding: 16px 16px 12px; }
.view p:empty, .view ul:empty { display: none; }
.footer-bar {
  position: sticky; bottom: 0; z-index: 1; margin-top: auto; display: flex; flex-wrap: wrap; justify-content: flex-end; gap: 8px; align-items: center;
  padding: 12px 16px 16px; border-top: 1px solid var(--dt-line); background: var(--dt-bg);
}
.footer-bar .grow { flex: 1 1 0; min-width: 0; }
.footer-bar .reason { flex: 1 1 100%; font-size: 12px; line-height: 16px; color: var(--dt-muted); text-align: right; }
.credit { flex: none; display: flex; justify-content: center; padding: 0 40px; border-top: 1px solid var(--dt-line); background: var(--dt-sunken); }
.credit a { display: inline-flex; align-items: center; min-height: 32px; color: var(--dt-muted); font-size: 12px; line-height: 16px; text-decoration: none; padding: 0 8px; border-radius: var(--dt-r-xs); }
.credit a:hover { color: var(--dt-text); text-decoration: underline; text-underline-offset: 3px; }
.resize { position: absolute; bottom: 0; width: 32px; height: 32px; border: 0; padding: 0; background: transparent; color: var(--dt-muted); display: grid; place-items: center; touch-action: none; }
.resize.start { left: 0; cursor: nesw-resize; }
.resize.end { right: 0; cursor: nwse-resize; }
.resize.end .icon { transform: scaleX(-1); }
.resize:hover { color: var(--dt-text); }

:host([data-density="compact"]) .header { min-height: 48px; }
:host([data-density="compact"]) .tabs { padding: 6px 12px; }
:host([data-density="compact"]) .view { padding: 12px; gap: 12px; }
:host([data-density="compact"]) .view.tight { gap: 8px; padding: 12px; }
:host([data-density="compact"]) .chat { min-height: 40px; }
:host([data-density="compact"]) .plan-item { padding: 8px 0; gap: 4px; }
:host([data-density="compact"]) .footer-bar { padding: 10px 12px 12px; }

:host([data-launcher-size="large"]) .launcher { width: 56px; height: 56px; }
:host([data-launcher-size="large"]) .launcher .mark { width: 48px; height: 28px; }

.popover {
  position: absolute; top: 60px; right: 8px; left: 8px; z-index: 3; max-height: calc(100% - 68px); overflow: auto;
  display: grid; gap: 16px; padding: 8px 16px 16px; border-radius: var(--dt-r-md);
  background: var(--dt-raised); box-shadow: var(--dt-shadow);
}
.pop-head { display: flex; align-items: center; justify-content: space-between; min-height: 40px; margin-right: -8px; }
.pop-head h2 { font-size: 16px; line-height: 20px; }
.pop-field { display: grid; gap: 8px; }
.pop-field[data-muted="true"] .seg { opacity: .6; }
.pop-note { display: none; margin: 0; color: var(--dt-muted); font-size: 12px; line-height: 16px; }
.pop-field[data-muted="true"] .pop-note { display: block; }
.pop-label, .field-label { font: 700 12px/16px var(--dt-font); letter-spacing: .02em; text-transform: uppercase; color: var(--dt-muted); }
.pop-foot { display: grid; gap: 8px; justify-items: start; padding-top: 12px; border-top: 1px solid var(--dt-line); }
.swatches { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 8px; }
.swatch {
  display: flex; align-items: center; justify-content: center; gap: 8px; min-height: 40px; padding: 0 8px;
  border: 0; border-radius: var(--dt-r-sm); background: var(--dt-secondary); color: var(--dt-text);
  font: 500 13px/16px var(--dt-font); cursor: pointer;
}
.swatch:hover { background: var(--dt-secondary-hover); }
.swatch[aria-checked="true"] { box-shadow: inset 0 0 0 2px var(--dt-accent); }
.btn.preset[aria-pressed="true"] { box-shadow: inset 0 0 0 2px var(--dt-accent); }
.swatch-dot { width: 14px; height: 14px; border-radius: 50%; flex: none; }
.swatch[data-accent="blurple"] .swatch-dot { background: #5865f2; }
.swatch[data-accent="green"] .swatch-dot { background: #248046; }
.swatch[data-accent="fuchsia"] .swatch-dot { background: #c93b88; }
.swatch[data-accent="grey"] .swatch-dot { background: #6d6f78; }
.range-row { display: grid; grid-template-columns: minmax(0, 1fr) 48px; align-items: center; gap: 12px; min-height: 40px; }
.range-row input { width: 100%; accent-color: var(--dt-accent); height: 32px; margin: 0; cursor: pointer; }
.range-row output { text-align: right; font-weight: 600; font-size: 13px; }

h2 { margin: 0; font: 600 20px/24px var(--dt-font); color: var(--dt-strong); }
h3 { margin: 0; font: 600 14px/18px var(--dt-font); color: var(--dt-strong); }
p { margin: 0; }
.lede { color: var(--dt-muted); font-size: 14px; line-height: 18px; }
.stack { display: grid; gap: 8px; }
.row-flex { display: flex; gap: 8px; align-items: center; flex-wrap: wrap; }

.btn {
  display: inline-flex; align-items: center; justify-content: center; gap: 8px;
  min-height: 40px; padding: 0 16px; border: 0; border-radius: var(--dt-r-sm);
  background: var(--dt-secondary); color: var(--dt-text); font: 500 14px/16px var(--dt-font); cursor: pointer; white-space: nowrap;
  transition: background 120ms ease-out, color 120ms ease-out;
}
.btn:hover { background: var(--dt-secondary-hover); }
.btn.primary { background: var(--dt-accent); color: var(--dt-on-accent); }
.btn.primary:hover { background: var(--dt-accent-hover); }
.btn.danger { background: var(--dt-danger-fill); color: #ffffff; }
.btn.danger:hover { background: var(--dt-danger-hover); }
.btn.quiet { background: transparent; color: var(--dt-muted); padding: 0 12px; }
.btn.quiet:hover { color: var(--dt-text); background: var(--dt-hover); }
.btn.small { min-height: 32px; padding: 0 12px; }
.btn[disabled], .btn[aria-disabled="true"] { opacity: .5; cursor: not-allowed; }
.btn.primary[disabled]:hover { background: var(--dt-accent); }
.btn.danger[disabled]:hover { background: var(--dt-danger-fill); }
.icon-btn {
  display: inline-grid; place-items: center; width: 32px; height: 32px; padding: 0; border: 0; border-radius: var(--dt-r-sm);
  background: transparent; color: var(--dt-muted); cursor: pointer;
}
.icon-btn:hover { color: var(--dt-text); background: var(--dt-hover); }
.icon-btn[aria-pressed="true"] { color: var(--dt-accent); }
.input, select.input {
  min-height: 40px; width: 100%; padding: 0 12px; border: 1px solid var(--dt-input-edge); border-radius: var(--dt-r-sm);
  background-color: var(--dt-input); color: var(--dt-text); font: 400 15px/20px var(--dt-font);
}
select.input { appearance: none; padding-right: 36px; background-image: var(--dt-chevron); background-repeat: no-repeat; background-position: right 10px center; background-size: 18px; cursor: pointer; }
select.input option { background: var(--dt-raised); color: var(--dt-text); }
.input::placeholder { color: var(--dt-muted); }
.input:hover { border-color: var(--dt-line-strong); }
.input:focus { outline: none; border-color: var(--dt-accent); }
.input[aria-invalid="true"] { border-color: var(--dt-danger); }
textarea.input { min-height: 88px; padding: 10px 12px; resize: vertical; }
.input.num-input { width: 88px; }
.search { position: relative; flex: 1 1 200px; }
.search .icon { position: absolute; left: 12px; top: 10px; color: var(--dt-muted); pointer-events: none; }
.search .input { padding-left: 40px; }

.check input, .radio input, .chat .pick input, .select-all input {
  appearance: none; margin: 0; flex: none; width: 20px; height: 20px; border: 2px solid var(--dt-check-edge); border-radius: 6px;
  background: transparent; display: grid; place-items: center; cursor: pointer;
}
.radio input { border-radius: 50%; }
.check input:checked, .chat .pick input:checked, .select-all input:checked, .select-all input:indeterminate { background: var(--dt-accent); border-color: var(--dt-accent); }
.check input:checked::after, .chat .pick input:checked::after, .select-all input:checked::after {
  content: ""; width: 10px; height: 5px; border: 2px solid var(--dt-on-accent); border-top: 0; border-right: 0; transform: translateY(-1px) rotate(-45deg);
}
.select-all input:indeterminate::after { content: ""; width: 10px; height: 2px; border-radius: 1px; background: var(--dt-on-accent); }
.radio input:checked { border-color: var(--dt-accent); }
.radio input:checked::after { content: ""; width: 10px; height: 10px; border-radius: 50%; background: var(--dt-accent); }
.check input:disabled, .chat .pick input:disabled, .select-all input:disabled { opacity: .35; cursor: not-allowed; }
.check { display: grid; grid-template-columns: 20px minmax(0, 1fr); gap: 12px; align-items: center; min-height: 40px; cursor: pointer; }
.radio {
  display: grid; grid-template-columns: 20px minmax(0, 1fr); gap: 12px; align-items: center; min-height: 44px; padding: 10px 12px;
  border-radius: var(--dt-r-sm); background: var(--dt-hover); cursor: pointer; margin-bottom: 8px;
}
.radio:hover { background: var(--dt-selected); }
.radio:has(input:checked) { background: var(--dt-active); color: var(--dt-strong); }
.hint { display: block; color: var(--dt-muted); font-size: 12px; line-height: 16px; margin-top: 2px; }
.field { display: grid; gap: 8px; min-width: 0; }
.field label { font: 700 12px/16px var(--dt-font); letter-spacing: .02em; text-transform: uppercase; color: var(--dt-muted); }
fieldset { margin: 0; padding: 0; border: 0; min-width: 0; }
legend { padding: 0; margin-bottom: 8px; font: 700 12px/16px var(--dt-font); letter-spacing: .02em; text-transform: uppercase; color: var(--dt-muted); }
details.disclosure { border-radius: var(--dt-r-sm); background: var(--dt-hover); }
details.disclosure > summary {
  list-style: none; display: flex; align-items: center; justify-content: space-between; gap: 8px; min-height: 44px; padding: 0 12px;
  cursor: pointer; font-weight: 500; border-radius: var(--dt-r-sm);
}
details.disclosure > summary::-webkit-details-marker { display: none; }
details.disclosure > summary .icon { transition: transform 160ms ease-out; color: var(--dt-muted); }
details.disclosure[open] > summary .icon { transform: rotate(180deg); }
details.disclosure > .body { padding: 4px 12px 12px; display: grid; gap: 4px; }

.tool-row { display: flex; flex-wrap: wrap; gap: 4px; margin: 0 -8px; }
.toggle {
  display: inline-flex; align-items: center; gap: 6px; min-height: 32px; padding: 0 8px; border: 0; border-radius: var(--dt-r-sm);
  background: transparent; color: var(--dt-muted); font: 500 14px/18px var(--dt-font); cursor: pointer; white-space: nowrap;
  transition: color 120ms ease-out, background 120ms ease-out;
}
.toggle .icon { flex: none; }
.toggle:hover { color: var(--dt-text); background: var(--dt-hover); }
.toggle[aria-expanded="true"] { color: var(--dt-strong); background: var(--dt-active); }
.toggle-count { min-width: 18px; height: 18px; padding: 0 5px; border-radius: 9px; background: var(--dt-danger-fill); color: #ffffff; font-size: 11px; line-height: 18px; font-weight: 700; text-align: center; }
.panel-body { display: grid; gap: 4px; padding: 12px; border-radius: var(--dt-r-sm); background: var(--dt-hover); }
.panel-body .lede { padding: 0 0 8px; }
.pick-group { margin: 8px 0 4px; font: 700 12px/16px var(--dt-font); letter-spacing: .02em; text-transform: uppercase; color: var(--dt-muted); }
.pick-option {
  display: grid; grid-template-columns: 18px minmax(0, 1fr); gap: 10px; align-items: start; min-height: 40px; padding: 10px 8px;
  margin: 0 -8px; width: calc(100% + 16px); border: 0; border-radius: var(--dt-r-sm); background: transparent; color: inherit; font: inherit; text-align: left; cursor: pointer;
}
.pick-option .icon { color: var(--dt-muted); margin-top: 1px; }
.pick-option strong { font-weight: 500; display: block; color: var(--dt-strong); }
.pick-option:hover { background: var(--dt-hover); }
.pick-option[aria-pressed="true"] { background: var(--dt-active); }
.pick-option[aria-pressed="true"] .icon { color: var(--dt-accent); }

.notice { display: grid; grid-template-columns: 20px minmax(0, 1fr); gap: 12px; padding: 12px; border-radius: var(--dt-r-sm); background: var(--dt-hover); font-size: 14px; line-height: 18px; }
.notice .icon { color: var(--dt-muted); }
.notice.warning { background: var(--dt-warning-soft); }
.notice.warning .icon { color: var(--dt-warning); }
.notice.danger { background: var(--dt-danger-soft); }
.notice.danger .icon { color: var(--dt-danger); }
.notice.ok { background: var(--dt-success-soft); }
.notice.ok .icon { color: var(--dt-success); }
.notice strong { font-weight: 600; color: var(--dt-strong); }

.seg { display: inline-flex; flex-wrap: wrap; gap: 4px; }
.seg button {
  min-height: 32px; padding: 0 12px; border: 0; border-radius: var(--dt-r-sm); background: transparent; color: var(--dt-muted);
  font: 500 14px/18px var(--dt-font); cursor: pointer; transition: background 120ms ease-out, color 120ms ease-out;
}
.seg button:hover { color: var(--dt-text); background: var(--dt-hover); }
.seg button[aria-checked="true"] { background: var(--dt-active); color: var(--dt-strong); }
.seg-fill { display: grid; grid-auto-flow: column; grid-auto-columns: minmax(0, 1fr); width: 100%; }
.seg-fill button { padding: 0 6px; white-space: normal; line-height: 15px; }
.seg-full { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); width: 100%; }
.seg-full button, .show-seg button { display: flex; align-items: center; justify-content: center; gap: 6px; padding: 0 8px; white-space: nowrap; }
.show-seg { display: grid; grid-template-columns: repeat(4, auto); justify-content: start; width: 100%; }
.seg-count { font-weight: 400; color: var(--dt-muted); }
.seg button[aria-checked="true"] .seg-count { color: var(--dt-subtle); }
.inline-note { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px; padding: 8px 12px; border-radius: var(--dt-r-sm); background: var(--dt-hover); }
.inline-note .hint { margin: 0; flex: 1 1 180px; }
.task-hint { margin-top: -4px; }
.field-row { min-height: 40px; }
.error-text { color: var(--dt-danger); }
.range-extra { padding: 0 0 8px 32px; }
.kind-text { padding-top: 8px; }
summary.advanced { min-height: 40px; display: flex; align-items: center; cursor: pointer; }
.overrides { padding: 0; }
.overrides .plan-item { margin: 0; padding: 8px 0; }

.action-bar { display: grid; gap: 12px; justify-content: stretch; }
.action-fields { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; }
.action-hint { margin: 0; font-size: 12px; line-height: 16px; color: var(--dt-muted); }
.action-buttons { display: flex; align-items: center; gap: 4px; margin-left: -12px; }
.action-buttons .grow { flex: 1 1 0; }
.btn.go { padding: 0 20px; }

.progress { display: grid; gap: 8px; }
.progress > span { font-size: 12px; line-height: 16px; color: var(--dt-muted); }
.bar { height: 4px; border-radius: 2px; background: var(--dt-line-strong); overflow: hidden; }
.bar > span { display: block; height: 100%; width: 0; background: var(--dt-accent); border-radius: 2px; transition: width 240ms ease-out; }
.bar[data-indeterminate="true"] > span { width: 30%; animation: dt-slide 1.4s ease-in-out infinite; }
@keyframes dt-slide { from { transform: translateX(-100%); } to { transform: translateX(340%); } }

.select-bar {
  position: sticky; top: 0; z-index: 1; display: flex; align-items: center; gap: 8px; min-height: 40px; padding: 0 16px 0 12px;
  border-bottom: 1px solid var(--dt-line); background: var(--dt-bg);
}
.select-all { display: flex; align-items: center; gap: 12px; min-height: 40px; min-width: 0; cursor: pointer; font: 700 12px/16px var(--dt-font); letter-spacing: .02em; text-transform: uppercase; color: var(--dt-muted); }
.select-all:hover { color: var(--dt-text); }
.select-all .pick { display: grid; place-items: center; width: 32px; height: 32px; flex: none; }
.select-bar .count { margin-left: auto; font: 700 12px/16px var(--dt-font); letter-spacing: .02em; text-transform: uppercase; color: var(--dt-muted); text-align: right; white-space: nowrap; }
.list { list-style: none; margin: 0; padding: 8px 0; display: grid; gap: 2px; align-content: start; }
.chat {
  display: grid; grid-template-columns: 32px 32px minmax(0, 1fr) auto 32px; align-items: center; gap: 0 12px;
  min-height: 48px; margin: 0 8px; padding: 4px 8px 4px 4px; border-radius: var(--dt-r-sm); cursor: pointer;
  transition: background 80ms ease-out;
}
.chat:hover { background: var(--dt-hover); }
.chat[data-selected="true"] { background: var(--dt-selected); }
.chat[data-protected="true"] .name { color: var(--dt-muted); }
.chat .pick { display: grid; place-items: center; width: 32px; height: 32px; cursor: pointer; }
.avatar { width: 32px; height: 32px; border-radius: 50%; display: grid; place-items: center; font: 600 14px/1 var(--dt-font); color: #ffffff; background: var(--dt-avatar, var(--dt-accent)); overflow: hidden; }
.avatar img { width: 100%; height: 100%; object-fit: cover; }
.avatar.group { border-radius: var(--dt-r-sm); }
.chat .main { min-width: 0; display: grid; gap: 2px; }
.chat .name { font: 500 16px/20px var(--dt-font); color: var(--dt-text); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.chat:hover .name, .chat[data-selected="true"] .name { color: var(--dt-strong); }
.chat .meta { font-size: 12px; line-height: 16px; color: var(--dt-muted); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.chat .mine { text-align: right; font-size: 12px; line-height: 16px; color: var(--dt-muted); }
.chat .mine strong { display: block; font: 600 14px/18px var(--dt-font); color: var(--dt-text); }
.star { color: var(--dt-muted); }
.star[aria-pressed="true"] { color: var(--dt-warning); }
.chat.plain { grid-template-columns: minmax(0, 1fr) auto 32px; margin: 0; padding-left: 0; cursor: default; }
.chat.plain.two { grid-template-columns: minmax(0, 1fr) 32px; }
.chat.plain:hover { background: transparent; }
.chat.no-avatar { grid-template-columns: 32px minmax(0, 1fr) auto; }
.row-action { padding-right: 8px; }
.list-note { padding: 8px 0; }
.empty { padding: 32px 16px; text-align: center; color: var(--dt-muted); display: grid; gap: 12px; justify-items: center; }

.strip { display: grid; grid-template-columns: repeat(24, 8px); gap: 2px; min-height: 8px; }
.strip i { display: block; width: 8px; height: 8px; border-radius: 2px; background: var(--dt-accent); transition: background 240ms ease-out, box-shadow 240ms ease-out; }
.strip i[data-s="kept"] { background: transparent; box-shadow: inset 0 0 0 1px var(--dt-line-strong); }
.strip i[data-s="done"] { background: transparent; box-shadow: inset 0 0 0 1px var(--dt-accent); }
.strip i[data-s="failed"] { background: var(--dt-danger); }
.strip i[data-s="uncertain"] { background: var(--dt-uncertain); }
.strip i[data-s="empty"] { background: var(--dt-line-strong); }
.legend { display: flex; flex-wrap: wrap; gap: 4px 16px; font-size: 12px; line-height: 16px; color: var(--dt-muted); }
.legend span { display: inline-flex; align-items: center; gap: 6px; }
.legend i { width: 8px; height: 8px; border-radius: 2px; display: inline-block; background: var(--dt-accent); }
.legend i[data-s="done"] { background: transparent; box-shadow: inset 0 0 0 1px var(--dt-accent); }
.legend i[data-s="kept"] { background: transparent; box-shadow: inset 0 0 0 1px var(--dt-line-strong); }
.legend i[data-s="failed"] { background: var(--dt-danger); }
.legend i[data-s="uncertain"] { background: var(--dt-uncertain); }

.facts { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 1px; margin: 0; background: var(--dt-line); border-radius: var(--dt-r-sm); overflow: hidden; }
.facts div { background: var(--dt-raised); padding: 12px; display: grid; gap: 4px; align-content: start; }
.facts div:last-child:nth-child(odd) { grid-column: 1 / -1; }
.facts dt { font: 700 12px/16px var(--dt-font); letter-spacing: .02em; text-transform: uppercase; color: var(--dt-muted); }
.facts dd { margin: 0; font: 600 15px/20px var(--dt-font); color: var(--dt-strong); font-variant-numeric: tabular-nums; }
.facts dd.danger { color: var(--dt-danger); }
.plan-item { display: grid; gap: 6px; margin: 0 16px; padding: 12px 0; border-bottom: 1px solid var(--dt-line); }
.plan-item:last-child { border-bottom: 0; }
.plan-item .top { display: flex; align-items: baseline; gap: 8px; }
.plan-item .top .name { font: 500 15px/20px var(--dt-font); color: var(--dt-strong); flex: 1 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.plan-item .top .figure { font-size: 13px; color: var(--dt-muted); white-space: nowrap; }
.plan-item .after { font-size: 12px; line-height: 16px; color: var(--dt-muted); }
.plan-item .foot { display: flex; flex-wrap: wrap; align-items: baseline; gap: 2px 10px; }
.plan-item[data-state="running"] { margin: 0 8px; padding: 12px 8px; border-radius: var(--dt-r-sm); background: var(--dt-selected); }
.plan-item select.input { width: auto; max-width: 100%; font-size: 14px; }
.result { font-size: 12px; font-weight: 600; }
.result[data-tone="ok"] { color: var(--dt-success); }
.result[data-tone="warn"] { color: var(--dt-warning); }
.result[data-tone="bad"] { color: var(--dt-danger); }
.result[data-tone="unsure"] { color: var(--dt-uncertain); }
.run-head { display: grid; gap: 12px; padding: 16px; border-bottom: 1px solid var(--dt-line); }
.run-line { display: flex; flex-wrap: wrap; gap: 4px 16px; font-size: 13px; line-height: 18px; color: var(--dt-muted); }
.run-line strong { color: var(--dt-strong); font-weight: 600; }
.run-line .bad { color: var(--dt-danger); }
.after-list { padding: 8px 16px 16px; }

.scrim { position: absolute; inset: 0; z-index: 5; display: grid; place-items: center; padding: 16px; background: rgba(0, 0, 0, .5); border-radius: inherit; }
:host([data-theme="dark"]) .scrim { background: rgba(0, 0, 0, .7); }
.sheet {
  width: 100%; max-width: 420px; max-height: 100%; overflow: auto; display: grid; gap: 16px; padding: 24px 20px 0;
  border-radius: var(--dt-r-md); background: var(--dt-raised); box-shadow: var(--dt-shadow); animation: dt-sheet 160ms ease-out;
}
@keyframes dt-sheet { from { opacity: 0; transform: scale(.96); } to { opacity: 1; transform: none; } }
.sheet-facts { display: grid; gap: 10px; margin: 0; }
.sheet-facts div { display: grid; grid-template-columns: 104px minmax(0, 1fr); gap: 12px; }
.sheet-facts dt { font: 700 12px/18px var(--dt-font); letter-spacing: .02em; text-transform: uppercase; color: var(--dt-muted); }
.sheet-facts dd { margin: 0; font-size: 14px; line-height: 18px; font-weight: 500; color: var(--dt-strong); overflow-wrap: anywhere; }
.sheet-notes { font-size: 14px; line-height: 18px; color: var(--dt-muted); }
.sheet-actions { display: flex; flex-wrap: wrap; justify-content: flex-end; gap: 8px; margin: 4px -20px 0; padding: 16px 20px; background: var(--dt-sunken); }

.first-run { padding: 24px 16px; display: grid; gap: 16px; }
.first-run ul { margin: 0; padding: 0; list-style: none; display: grid; gap: 12px; }
.first-run li { display: grid; grid-template-columns: 20px minmax(0, 1fr); gap: 12px; font-size: 14px; line-height: 20px; }
.first-run li .icon { color: var(--dt-accent); }
.first-run li.risk .icon { color: var(--dt-danger); }

.section { display: grid; gap: 12px; padding-bottom: 20px; border-bottom: 1px solid var(--dt-line); }
.section:last-child { border-bottom: 0; padding-bottom: 0; }
.section > h2 { font: 700 12px/16px var(--dt-font); letter-spacing: .02em; text-transform: uppercase; color: var(--dt-muted); }
.log { list-style: none; margin: 0; padding: 0 16px; }
.log li { padding: 12px 0; border-bottom: 1px solid var(--dt-line); display: grid; gap: 4px; }
.log li strong { font-weight: 600; color: var(--dt-strong); }
.log .when { font-size: 12px; color: var(--dt-muted); }

@container (max-width: 440px) {
  .tab { padding: 0 8px; font-size: 14px; }
  .show-seg { grid-template-columns: repeat(4, minmax(0, 1fr)); }
}
@container (max-width: 400px) {
  .seg-full .seg-count, .show-seg .seg-count { display: none; }
  .options .label { display: none; }
}
@container (max-width: 380px) {
  .chat { grid-template-columns: 32px minmax(0, 1fr) auto 32px; }
  .chat .avatar { display: none; }
  .facts { grid-template-columns: minmax(0, 1fr); }
  .sheet { padding: 20px 16px 0; }
  .sheet-actions { margin: 4px -16px 0; padding: 16px; }
  .sheet-facts div { grid-template-columns: minmax(0, 1fr); gap: 2px; }
  .strip { grid-template-columns: repeat(24, 7px); }
  .strip i { width: 7px; height: 7px; }
}
@media (max-width: 600px) {
  .panel { left: 0; right: 0; top: auto; bottom: 0; width: 100vw; height: min(82dvh, 760px); border-radius: var(--dt-r-lg) var(--dt-r-lg) 0 0; }
  .handle { display: none; }
  .header { grid-template-columns: minmax(0, 1fr) 32px 32px; padding-left: 16px; cursor: default; }
  .resize { display: none; }
}
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { animation-duration: 1ms !important; animation-iteration-count: 1 !important; transition-duration: 1ms !important; }
}
@media (forced-colors: active) {
  .panel, .launcher, .btn, .input, .chat, details.disclosure, .sheet { border: 1px solid CanvasText; }
  .strip i, .legend i { forced-color-adjust: none; }
  .tab[aria-selected="true"], .seg button[aria-checked="true"] { outline: 2px solid Highlight; }
  :focus-visible { outline-color: Highlight; }
}
`;
