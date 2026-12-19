// Panel QA: drives the built userscript on the fake API in real Chrome,
// checks geometry and accessibility in every scenario, and captures
// screenshots in light and dark at desktop and narrow widths.
//
//   node scripts/panel-qa.mjs --update   write baselines for this platform
//   node scripts/panel-qa.mjs --check    compare against them
//   node scripts/panel-qa.mjs --capture  capture and assert only (no baselines needed)

import { createHash } from 'node:crypto';
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { inflateSync } from 'node:zlib';
import { chromium } from 'playwright-core';
import { startServer } from './serve-qa.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const mode = ['--update', '--check', '--capture'].find((flag) => process.argv.includes(flag));
if (!mode) {
  console.error('Pass --update, --check or --capture.');
  process.exit(2);
}
const platform = process.env.DT_QA_PLATFORM ?? process.platform;
const baselineDir = path.join(root, 'docs', 'evidence', 'panel-qa', platform);
const actualDir = path.join(root, 'test-results', 'panel-qa', platform);
const FIXED_TIME = new Date('2026-12-01T12:00:00Z');
const VIEWPORTS = { desktop: { width: 1280, height: 860 }, narrow: { width: 390, height: 844 } };
const THEMES = ['light', 'dark'];
const TOLERANCE = { pixels: Number(process.env.DT_QA_PIXELS ?? 600), channel: 24 };

const app = (page, body, arg) => page.evaluate(`(async (arg) => { const qa = window.__DT_QA__; const app = qa.handle.app; ${body} })(${JSON.stringify(arg ?? null)})`);
const waitFor = (page, expression, timeout = 30_000) => page.waitForFunction(`(() => { const qa = window.__DT_QA__; const app = qa?.handle?.app; if (!app) return false; return ${expression}; })()`, null, { timeout, polling: 50 });

const ready = (page) => waitFor(page, "app.state.phase === 'ready' && app.state.progress.counting === 'done' && app.state.progress.friends === 'done' && !app.state.conversations.some((c) => ['pending', 'counting'].includes(c.counts.state))");

const SCENARIOS = [
  { name: 'first-run', query: 'firstRun=show', async run(page) { await waitFor(page, "app.state.phase === 'first-run'"); } },
  { name: 'chats', async run(page) { await ready(page); } },
  {
    name: 'quick-pick',
    async run(page) {
      await ready(page);
      await app(page, "app.applyPick('not-friends-block');");
    },
  },
  {
    name: 'not-friends',
    async run(page) {
      await ready(page);
      await app(page, "app.setFilter({ statuses: ['none', 'blocked', 'deleted', 'incoming', 'outgoing'] }); app.selectVisible('all'); app.setAfter({ default: 'block-close' });");
    },
  },
  {
    name: 'groups',
    async run(page) {
      await ready(page);
      await app(page, "app.setFilter({ statuses: ['group'] }); app.selectVisible('all'); app.setAfter({ default: 'close' });");
    },
  },
  {
    name: 'what-goes',
    async run(page) {
      await ready(page);
      await app(page, "app.applyPick('not-friends-block'); app.setStep('scope');");
    },
  },
  {
    name: 'after',
    async run(page) {
      await ready(page);
      await app(page, "app.applyPick('not-friends-block'); app.setStep('after');");
    },
  },
  {
    name: 'review',
    async run(page) {
      await ready(page);
      await app(page, "app.applyPick('not-friends-block'); app.setStep('review');");
      await waitFor(page, "app.state.dryRun.status === 'done' && Boolean(app.state.review)");
    },
  },
  {
    name: 'run-captcha',
    async run(page) {
      await ready(page);
      await app(page, "app.applyPick('not-friends-block'); app.setStep('review');");
      await waitFor(page, 'Boolean(app.state.review)');
      await app(page, "qa.fake.knobs.captchaEveryWrites = 8; app.startRun();");
      await waitFor(page, "app.state.run?.need === 'captcha' && app.state.run?.status === 'paused'");
    },
  },
  {
    name: 'confirm',
    async run(page) {
      await ready(page);
      await app(page, "app.applyPick('not-friends-block'); app.askToDelete();");
      await waitFor(page, "app.state.confirm?.tool === 'dm-cleaner'");
      await page.waitForTimeout(900);
    },
  },
  {
    name: 'summary',
    async run(page) {
      await ready(page);
      await app(page, "app.applyPick('not-friends-block'); app.askToDelete(); app.confirmRun();");
      await waitFor(page, "app.state.step === 'summary'", 60_000);
    },
  },
  {
    name: 'failures',
    async run(page) {
      await ready(page);
      await app(page, `
        const mine = qa.fake.myMessages(app.state.conversations.find((c) => c.status === 'blocked').id);
        qa.fake.knobs.forbidDeletes.add(mine[0].id);
        qa.fake.knobs.serverErrorDeletes.add(mine[1].id);
        app.applyPick('blocked-wipe'); app.setStep('review');`);
      await waitFor(page, 'Boolean(app.state.review)');
      await app(page, 'app.startRun();');
      await waitFor(page, "app.state.step === 'summary'", 60_000);
    },
  },
  { name: 'launcher', query: 'open=no', async run(page) { await ready(page); } },
  {
    name: 'launcher-paused',
    async run(page) {
      await ready(page);
      await app(page, "app.applyPick('not-friends-block'); app.setStep('review');");
      await waitFor(page, 'Boolean(app.state.review)');
      await app(page, "qa.fake.knobs.captchaEveryWrites = 8; app.startRun();");
      await waitFor(page, "app.state.run?.status === 'paused'");
      await app(page, 'qa.handle.shell.close();');
    },
  },
  {
    name: 'customize',
    async run(page) {
      await ready(page);
      await app(page, "qa.handle.shell.customize(true);");
    },
  },
  {
    name: 'floating-ocean-compact',
    async run(page) {
      await ready(page);
      const host = page.locator('#discord-toolbox-root');
      await host.locator('button[aria-label="Customize the panel"]').click();
      await host.locator('.swatch', { hasText: 'Ocean' }).click();
      await host.locator('[aria-label="Density"] button', { hasText: 'Compact' }).click();
      await host.locator('.pop-field button', { hasText: 'Compact' }).first().click();
      await host.locator('button[aria-label="Close customize"]').click();
      const handle = await host.locator('.handle').boundingBox();
      if (handle) {
        await page.mouse.move(handle.x + 20, handle.y + 20);
        await page.mouse.down();
        await page.mouse.move(handle.x - 260, handle.y + 120, { steps: 8 });
        await page.mouse.up();
      }
    },
  },
  {
    name: 'people',
    async run(page) {
      await ready(page);
      await app(page, "qa.handle.shell.selectTab('people');");
    },
  },
  {
    name: 'people-confirm',
    async run(page) {
      await ready(page);
      await app(page, "qa.handle.shell.selectTab('people');");
      const host = page.locator('#discord-toolbox-root');
      await host.locator('#dt-panel-people button.toggle', { hasText: 'Presets' }).click();
      await host.locator('button.pick-option', { hasText: 'Unfriend people I’ve never messaged' }).click();
      await host.locator('#dt-panel-people .footer-bar button.go').click();
      await waitFor(page, "app.state.confirm?.tool === 'people'");
      await page.waitForTimeout(900);
    },
  },
  {
    name: 'tidy',
    async run(page) {
      await ready(page);
      await app(page, "qa.handle.shell.selectTab('tidy');");
    },
  },
  {
    name: 'tidy-done',
    async run(page) {
      await ready(page);
      await app(page, "qa.handle.shell.selectTab('tidy');");
      const host = page.locator('#discord-toolbox-root');
      await host.locator('#dt-panel-tidy select').selectOption('read');
      await host.locator('#dt-panel-tidy .footer-bar button.go').click();
      await waitFor(page, "app.state.confirm?.tool === 'tidy'");
      // The confirm button waits a moment before it takes a click.
      await host.locator('.sheet-actions button:not([disabled])', { hasText: 'Mark' }).click();
      await waitFor(page, "app.state.actions.tidy.step === 'summary'", 60_000);
    },
  },
  {
    name: 'history-undo',
    async run(page) {
      await ready(page);
      await app(page, "app.applyPick('not-friends-block'); app.askToDelete(); app.confirmRun();");
      await waitFor(page, "app.state.step === 'summary'", 60_000);
      await app(page, "qa.handle.shell.selectTab('history');");
      const host = page.locator('#discord-toolbox-root');
      await host.locator('#dt-panel-history button', { hasText: 'Undo' }).first().click();
      await waitFor(page, "app.state.confirm?.tool === 'undo'");
      await page.waitForTimeout(900);
    },
  },
  {
    name: 'settings',
    async run(page) {
      await ready(page);
      await app(page, "qa.handle.shell.selectTab('settings');");
    },
  },
  {
    name: 'history',
    async run(page) {
      await ready(page);
      await app(page, "app.applyPick('blocked-wipe'); app.setStep('review');");
      await waitFor(page, 'Boolean(app.state.review)');
      await app(page, 'app.startRun();');
      await waitFor(page, "app.state.step === 'summary'", 60_000);
      await app(page, "qa.handle.shell.selectTab('history');");
      await waitFor(page, 'app.state.history.length >= 2');
    },
  },
];

// Every control is at least 44 px; nothing overflows the panel sideways;
// every button and input has an accessible name.
async function assertPanel(page, label) {
  const report = await page.evaluate(() => {
    const host = document.getElementById('discord-toolbox-root');
    const shadow = host?.shadowRoot;
    if (!shadow) return { error: 'no shadow root' };
    const panel = shadow.querySelector('.panel');
    const visible = (el) => {
      const rect = el.getBoundingClientRect();
      const style = getComputedStyle(el);
      return rect.width > 0 && rect.height > 0 && style.visibility !== 'hidden' && !el.closest('[hidden]');
    };
    const small = [];
    const unnamed = [];
    for (const el of shadow.querySelectorAll('button, a, select, input:not([type=checkbox]):not([type=radio]):not([type=file]), summary, label.check, label.radio, label.pick, label.select-all')) {
      if (!visible(el)) continue;
      const rect = el.getBoundingClientRect();
      if (rect.height < 43.5) small.push(`${el.tagName.toLowerCase()}.${el.className}: ${Math.round(rect.height)}px "${(el.textContent || el.getAttribute('aria-label') || '').trim().slice(0, 30)}"`);
    }
    for (const el of shadow.querySelectorAll('button, input, select, textarea')) {
      if (!visible(el) && el.type !== 'checkbox' && el.type !== 'radio') continue;
      const name = el.getAttribute('aria-label') || el.textContent?.trim() || el.closest('label')?.textContent?.trim() || el.getAttribute('placeholder') || el.title;
      if (!name) unnamed.push(`${el.tagName.toLowerCase()}.${el.className}`);
    }
    const scrollers = [...shadow.querySelectorAll('.scroll')].filter(visible);
    const overflow = scrollers.filter((el) => el.scrollWidth > el.clientWidth + 1).map((el) => `${el.id}: ${el.scrollWidth} > ${el.clientWidth}`);
    const rect = panel && !panel.hidden ? panel.getBoundingClientRect() : null;
    const outside = rect && (rect.left < -1 || rect.top < -1 || rect.right > innerWidth + 1 || rect.bottom > innerHeight + 1);
    const live = shadow.querySelectorAll('[role=status][aria-live]').length;
    return { small, unnamed, overflow, outside, live };
  });
  const problems = [];
  if (report.error) problems.push(report.error);
  if (report.small?.length) problems.push(`controls under 44px: ${report.small.join('; ')}`);
  if (report.unnamed?.length) problems.push(`controls without a name: ${report.unnamed.join('; ')}`);
  if (report.overflow?.length) problems.push(`horizontal overflow: ${report.overflow.join('; ')}`);
  if (report.outside) problems.push('panel outside the viewport');
  if (report.live !== 1) problems.push(`expected one live status region, found ${report.live}`);
  if (problems.length) throw new Error(`${label}: ${problems.join(' | ')}`);
}

// Minimal PNG decoder (8-bit RGBA or RGB, non-interlaced), for diffs.
function decodePng(buffer) {
  let offset = 8;
  let width = 0;
  let height = 0;
  let colorType = 6;
  const data = [];
  while (offset < buffer.length) {
    const length = buffer.readUInt32BE(offset);
    const type = buffer.toString('ascii', offset + 4, offset + 8);
    const chunk = buffer.subarray(offset + 8, offset + 8 + length);
    if (type === 'IHDR') {
      width = chunk.readUInt32BE(0);
      height = chunk.readUInt32BE(4);
      colorType = chunk[9];
    } else if (type === 'IDAT') data.push(chunk);
    offset += 12 + length;
  }
  const channels = colorType === 6 ? 4 : 3;
  const raw = inflateSync(Buffer.concat(data));
  const stride = width * channels;
  const out = Buffer.alloc(width * height * 4);
  const prev = Buffer.alloc(stride);
  const line = Buffer.alloc(stride);
  for (let y = 0; y < height; y += 1) {
    const filter = raw[y * (stride + 1)];
    const row = raw.subarray(y * (stride + 1) + 1, (y + 1) * (stride + 1));
    for (let x = 0; x < stride; x += 1) {
      const a = x >= channels ? line[x - channels] : 0;
      const b = prev[x];
      const c = x >= channels ? prev[x - channels] : 0;
      let value = row[x];
      if (filter === 1) value += a;
      else if (filter === 2) value += b;
      else if (filter === 3) value += (a + b) >> 1;
      else if (filter === 4) {
        const p = a + b - c;
        const pa = Math.abs(p - a);
        const pb = Math.abs(p - b);
        const pc = Math.abs(p - c);
        value += pa <= pb && pa <= pc ? a : pb <= pc ? b : c;
      }
      line[x] = value & 0xff;
    }
    for (let x = 0; x < width; x += 1) {
      out[(y * width + x) * 4] = line[x * channels];
      out[(y * width + x) * 4 + 1] = line[x * channels + 1];
      out[(y * width + x) * 4 + 2] = line[x * channels + 2];
      out[(y * width + x) * 4 + 3] = channels === 4 ? line[x * channels + 3] : 255;
    }
    line.copy(prev);
  }
  return { width, height, pixels: out };
}

function diff(a, b) {
  const left = decodePng(a);
  const right = decodePng(b);
  if (left.width !== right.width || left.height !== right.height) return { changed: Infinity, reason: 'size' };
  let changed = 0;
  for (let index = 0; index < left.pixels.length; index += 4) {
    let delta = 0;
    for (let channel = 0; channel < 3; channel += 1) delta = Math.max(delta, Math.abs(left.pixels[index + channel] - right.pixels[index + channel]));
    if (delta > TOLERANCE.channel) changed += 1;
  }
  return { changed };
}

const sha = (buffer) => createHash('sha256').update(buffer).digest('hex');

// Real clicks and keys: shortcut, tab arrows, shift-click ranges, starring.
async function checkInteractions(browser, port) {
  const context = await browser.newContext({ viewport: VIEWPORTS.desktop, colorScheme: 'dark' });
  const page = await context.newPage();
  const problems = [];
  try {
    await page.clock.setFixedTime(FIXED_TIME);
    await page.goto(`http://127.0.0.1:${port}/qa/panel.html?theme=dark&big=200`);
    await ready(page);
    const host = page.locator('#discord-toolbox-root');
    const panelHidden = () => host.evaluate((el) => el.shadowRoot.querySelector('.panel').hidden);
    await page.keyboard.press('Alt+Shift+KeyD');
    if (!(await panelHidden())) problems.push('Alt+Shift+D did not close the panel');
    await page.keyboard.press('Alt+Shift+KeyD');
    if (await panelHidden()) problems.push('Alt+Shift+D did not reopen the panel');
    const boxes = host.locator('li.chat input[type=checkbox]');
    await boxes.nth(0).click();
    await boxes.nth(2).click({ modifiers: ['Shift'] });
    const selected = await page.evaluate(() => window.__DT_QA__.handle.app.state.selection.size);
    if (selected !== 3) problems.push(`shift-click selected ${selected}, expected 3`);
    await host.locator('li.chat .star').nth(1).click();
    await page.waitForTimeout(100);
    if (!(await boxes.nth(1).isDisabled())) problems.push('a starred chat can still be selected');
    const afterStar = await page.evaluate(() => window.__DT_QA__.handle.app.state.selection.size);
    if (afterStar !== 2) problems.push(`starring did not deselect (size ${afterStar})`);
    await host.locator('[role=tab][aria-selected=true]').focus();
    await page.keyboard.press('ArrowRight');
    const focused = await host.evaluate((el) => el.shadowRoot.activeElement?.textContent);
    if (focused !== 'People') problems.push(`ArrowRight focused ${focused}`);
    await page.keyboard.press('Home');
    // Who to show, select all, the whole row, the Then choice and the dry run.
    await host.locator('.show-seg button', { hasText: 'Not friends' }).click();
    const shown = await page.evaluate(() => {
      const app = window.__DT_QA__.handle.app;
      return { statuses: app.state.filter.statuses, kinds: app.visibleConversations().map((c) => c.status) };
    });
    if (!shown.kinds.length || shown.kinds.some((status) => status === 'friend' || status === 'group')) problems.push(`the Not friends chip showed ${JSON.stringify(shown.kinds)}`);
    await host.locator('#dt-panel-cleaner .select-all').click();
    const all = await page.evaluate(() => {
      const app = window.__DT_QA__.handle.app;
      return { selected: app.selectedConversations().length, visible: app.visibleConversations().filter((c) => !app.isProtected(c)).length };
    });
    if (all.selected < all.visible || all.visible === 0) problems.push(`Select all picked ${all.selected} of ${all.visible}`);
    await host.locator('#dt-panel-cleaner .select-all').click();
    const cleared = await page.evaluate(() => window.__DT_QA__.handle.app.state.selection.size);
    if (cleared !== 0) problems.push(`the select-all box did not clear (${cleared} left)`);
    await host.locator('li.chat .name').first().click();
    const rowPick = await page.evaluate(() => window.__DT_QA__.handle.app.state.selection.size);
    if (rowPick !== 1) problems.push(`clicking a row's name selected ${rowPick}`);
    await host.locator('#dt-then-choice').selectOption('block-close');
    const then = await page.evaluate(() => window.__DT_QA__.handle.app.state.after.default);
    if (then !== 'block-close') problems.push(`the Then choice did not apply (${then})`);
    const hint = await host.locator('.action-hint').textContent();
    if (!/blocked and closed/.test(hint)) problems.push(`the action hint does not say what happens: ${hint}`);
    await host.locator('.show-seg button', { hasText: 'Groups' }).click();
    if (!(await host.locator('.inline-note').isVisible())) problems.push('the Groups chip does not point to Tidy up');
    // "Open Tidy up" lands on leaving groups, with nothing ticked.
    await host.locator('.inline-note button', { hasText: 'Open Tidy up' }).click();
    const tidy = await host.evaluate((el) => {
      const panel = el.shadowRoot.querySelector('#dt-panel-tidy');
      return { task: panel.querySelector('select').value, ticked: panel.querySelectorAll('li.chat input:checked').length, rows: panel.querySelectorAll('li.chat').length };
    });
    if (tidy.task !== 'groups' || tidy.ticked !== 0) problems.push(`Open Tidy up showed ${JSON.stringify(tidy)}`);
    await host.locator('[role=tab]', { hasText: 'DM Cleaner' }).click();
    await host.locator('.show-seg button', { hasText: 'All' }).first().click();
    // Delete asks once: the sheet opens with its button off for a moment,
    // Escape closes it, and nothing ran.
    await host.locator('.action-bar button.go').click();
    const sheet = await host.evaluate((el) => {
      const scrim = el.shadowRoot.querySelector('.scrim');
      const go = scrim?.querySelector('.sheet-actions .btn:last-child');
      return { open: Boolean(scrim && !scrim.hidden), armed: go ? !go.disabled : null, title: scrim?.querySelector('h2')?.textContent };
    });
    if (!sheet.open || sheet.title !== 'Delete your messages?') problems.push(`Delete did not open the confirm (${JSON.stringify(sheet)})`);
    if (sheet.armed !== false) problems.push('the confirm button was live the moment the sheet opened');
    await page.keyboard.press('Escape');
    const afterEscape = await page.evaluate(() => { const app = window.__DT_QA__.handle.app; return { confirm: app.state.confirm, run: app.state.run }; });
    if (afterEscape.confirm || afterEscape.run) problems.push('Escape did not cancel the confirm');
    await host.locator('.action-bar button', { hasText: 'Dry run' }).click();
    const step = await page.evaluate(() => window.__DT_QA__.handle.app.state.step);
    if (step !== 'review') problems.push(`the dry run button went to ${step}`);
    // The start button sits near where "Dry run" was: it stays off for a moment.
    await page.waitForFunction(() => window.__DT_QA__.handle.app.state.review !== null, null, { timeout: 15_000 });
    const armed = await host.evaluate((el) => el.shadowRoot.querySelector('#dt-panel-cleaner .footer-bar .btn.danger, #dt-panel-cleaner .footer-bar .btn.primary')?.disabled);
    if (armed !== true) problems.push('the start button was live the moment the review appeared');
    await page.evaluate(() => { const app = window.__DT_QA__.handle.app; app.setStep('chats'); app.selectVisible('none'); });
    await host.locator('#dt-panel-cleaner button.toggle', { hasText: 'Presets' }).click();
    await host.locator('button.pick-option', { hasText: 'Only my friends: wipe, then unfriend' }).click();
    const pick = await page.evaluate(() => {
      const app = window.__DT_QA__.handle.app;
      return { size: app.state.selection.size, after: app.state.after.default };
    });
    if (pick.after !== 'unfriend-close' || pick.size < 1) problems.push(`quick pick did not apply (${JSON.stringify(pick)})`);
    // Drag by the handle, then by the header; the panel stays inside the window.
    const box = () => host.evaluate((el) => { const r = el.shadowRoot.querySelector('.panel').getBoundingClientRect(); return { x: r.x, y: r.y, w: r.width, h: r.height, bottom: r.bottom, right: r.right }; });
    const start = await box();
    const handle = await host.locator('.handle').boundingBox();
    await page.mouse.move(handle.x + 20, handle.y + 20);
    await page.mouse.down();
    await page.mouse.move(handle.x - 300, handle.y + 500, { steps: 10 });
    await page.mouse.up();
    const moved = await box();
    if (Math.abs(moved.x - start.x) < 200) problems.push('dragging the move handle did not move the panel');
    if (moved.bottom > VIEWPORTS.desktop.height || moved.right > VIEWPORTS.desktop.width || moved.x < 0 || moved.y < 0) problems.push(`the panel left the window: ${JSON.stringify(moved)}`);
    const corner = await host.locator('.resize.start').boundingBox();
    await page.mouse.move(corner.x + 20, corner.y + 20);
    await page.mouse.down();
    await page.mouse.move(corner.x - 100, corner.y + 20, { steps: 6 });
    await page.mouse.up();
    const resized = await box();
    if (resized.w < moved.w + 60) problems.push('the left corner did not resize the panel');
    await host.locator('.handle').focus();
    await page.keyboard.press('ArrowUp');
    const nudged = await box();
    if (Math.round(nudged.y) !== Math.round(resized.y) - 12) problems.push('the arrow key did not move the panel 12 px');
    const header = await host.locator('.brand').boundingBox();
    await page.mouse.dblclick(header.x + 60, header.y + 10);
    const docked = await box();
    if (Math.round(docked.right) !== VIEWPORTS.desktop.width - 16) problems.push('double-clicking the header did not dock the panel');
    if (Math.round(docked.y) !== 48 || Math.round(docked.h) !== VIEWPORTS.desktop.height - 64) problems.push(`docking did not restore the full height (${JSON.stringify(docked)})`);
    await host.locator('button[aria-label="Customize the panel"]').click();
    const dockPressed = await host.locator('button.preset', { hasText: 'Dock to the right' }).getAttribute('aria-pressed');
    if (dockPressed !== 'true') problems.push('Customize does not show that the panel is docked');
    await host.locator('.swatch', { hasText: 'Rose' }).click();
    const accent = await host.evaluate((el) => el.dataset.accent);
    if (accent !== 'rose') problems.push(`the accent did not change (${accent})`);
    await page.keyboard.press('Escape');
    const popoverHidden = await host.evaluate((el) => el.shadowRoot.querySelector('.popover').hidden);
    if (!popoverHidden) problems.push('Escape did not close Customize');
  } finally {
    await context.close();
  }
  return problems;
}

async function main() {
  const server = await startServer(0);
  const port = server.address().port;
  const browser = await chromium.launch({
    channel: process.env.DT_QA_CHROME_PATH ? undefined : 'chrome',
    executablePath: process.env.DT_QA_CHROME_PATH || undefined,
    args: ['--force-device-scale-factor=1', '--disable-lcd-text', '--font-render-hinting=none'],
  });
  await rm(actualDir, { recursive: true, force: true });
  await mkdir(actualDir, { recursive: true });
  const manifest = {};
  const failures = [];
  let baseline = null;
  if (mode === '--check') {
    try {
      baseline = JSON.parse(await readFile(path.join(baselineDir, 'manifest.json'), 'utf8'));
    } catch {
      console.error(`No baselines for ${platform}. Run with --update first, or use --capture.`);
      process.exit(1);
    }
  }
  try {
    failures.push(...(await checkInteractions(browser, port)).map((problem) => `interactions: ${problem}`));
    for (const scenario of SCENARIOS) {
      for (const theme of THEMES) {
        for (const [size, viewport] of Object.entries(VIEWPORTS)) {
          const name = `${scenario.name}-${theme}-${size}`;
          const context = await browser.newContext({ viewport, colorScheme: theme, reducedMotion: 'reduce', deviceScaleFactor: 1 });
          const page = await context.newPage();
          const errors = [];
          page.on('pageerror', (error) => errors.push(String(error)));
          page.on('console', (message) => { if (message.type() === 'error') errors.push(message.text()); });
          await page.clock.setFixedTime(FIXED_TIME);
          const query = [`theme=${theme}`, 'big=200', scenario.query].filter(Boolean).join('&');
          await page.goto(`http://127.0.0.1:${port}/qa/panel.html?${query}`);
          try {
            await scenario.run(page);
            await page.waitForTimeout(150);
            await assertPanel(page, name);
            if (errors.length) throw new Error(`${name}: console errors: ${errors.join(' | ')}`);
            const shot = await page.screenshot({ animations: 'disabled', caret: 'hide' });
            await writeFile(path.join(actualDir, `${name}.png`), shot);
            manifest[name] = sha(shot);
            if (baseline) {
              if (!baseline[name]) failures.push(`${name}: no baseline`);
              else if (baseline[name] !== manifest[name]) {
                const expected = await readFile(path.join(baselineDir, `${name}.png`));
                const result = diff(expected, shot);
                if (result.changed > TOLERANCE.pixels) failures.push(`${name}: ${result.changed} pixels changed`);
              }
            }
            process.stdout.write('.');
          } catch (error) {
            failures.push(error.message.split('\n')[0]);
            process.stdout.write('F');
          } finally {
            await context.close();
          }
        }
      }
    }
  } finally {
    await browser.close();
    server.close();
  }
  process.stdout.write('\n');
  await writeFile(path.join(actualDir, 'manifest.json'), `${JSON.stringify(manifest, null, 2)}\n`);
  if (mode === '--update' && failures.length === 0) {
    await rm(baselineDir, { recursive: true, force: true });
    await mkdir(baselineDir, { recursive: true });
    for (const name of Object.keys(manifest)) {
      await writeFile(path.join(baselineDir, `${name}.png`), await readFile(path.join(actualDir, `${name}.png`)));
    }
    await writeFile(path.join(baselineDir, 'manifest.json'), `${JSON.stringify(manifest, null, 2)}\n`);
  }
  if (failures.length) {
    console.error(`Panel QA failed:\n${failures.join('\n')}`);
    process.exit(1);
  }
  console.log(`Panel QA passed: ${Object.keys(manifest).length} captures (${mode.slice(2)}, ${platform}).`);
}

await main();
