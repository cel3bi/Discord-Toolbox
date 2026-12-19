// Panel walk: clicks every control in every tab with real mouse and keyboard
// input on the fake API in real Chrome, checks that each one did what it says,
// and fails on any console error. Screenshots are for looks; this is for
// "does it actually work".
//
//   node scripts/panel-walk.mjs            desktop and narrow
//   node scripts/panel-walk.mjs --headed   watch it

import { chromium } from 'playwright-core';
import { startServer } from './serve-qa.mjs';

const headed = process.argv.includes('--headed');
const results = [];
const errors = [];

const state = (page, body) => page.evaluate(`(() => { const qa = window.__DT_QA__; const app = qa.handle.app; const fake = qa.fake; return (${body}); })()`);
const run = (page, body) => page.evaluate(`(async () => { const qa = window.__DT_QA__; const app = qa.handle.app; const fake = qa.fake; ${body} })()`);
const until = (page, body, timeout = 15_000) => page.waitForFunction(`(() => { const qa = window.__DT_QA__; const app = qa?.handle?.app; if (!app) return false; const fake = qa.fake; return Boolean(${body}); })()`, null, { timeout, polling: 50 });
const pause = (page, ms) => page.waitForTimeout(ms);

async function expectEvent(page, event, action) {
  const pending = page.waitForEvent(event, { timeout: 8000 }).catch(() => null);
  await action();
  expect(await pending, `no ${event}`);
}

function expect(condition, message) {
  if (!condition) throw new Error(message);
}

let currentPage = null;

async function step(name, fn) {
  try {
    await fn();
    results.push({ name, ok: true });
    console.log(`ok   ${name}`);
  } catch (error) {
    results.push({ name, ok: false, error: String(error?.message ?? error).split('\n')[0].slice(0, 300) });
    console.log(`FAIL ${name}: ${results.at(-1).error}`);
    // Put the panel back to a known place so one failure doesn't block the rest.
    await currentPage?.evaluate(() => {
      const app = window.__DT_QA__.handle.app;
      app.cancelConfirm();
      app.stop();
      window.__DT_QA__.timeScale = 0.02;
      window.__DT_QA__.fake.knobs.captchaEveryWrites = 0;
      window.__DT_QA__.fake.solveCaptcha();
    }).catch(() => {});
    await currentPage?.waitForFunction(() => !window.__DT_QA__.handle.app.isRunning(), null, { timeout: 15_000 }).catch(() => {});
    await currentPage?.evaluate(() => {
      const app = window.__DT_QA__.handle.app;
      for (const tool of ['people', 'tidy', 'undo']) app.closeActionFlow(tool);
      app.backToChats();
      app.setSearch('');
      app.setFilter({ statuses: [], quietMonths: 0, minMine: null, maxMine: null, onlyITalked: false });
      app.state.step = 'chats';
      app.setStep('chats');
    }).catch(() => {});
  }
}

async function open(browser, port, viewport, label) {
  const context = await browser.newContext({ viewport, colorScheme: 'dark', acceptDownloads: true });
  const page = await context.newPage();
  page.setDefaultTimeout(8000);
  page.on('pageerror', (error) => errors.push(`${label} pageerror: ${error.message}`));
  page.on('console', (message) => { if (message.type() === 'error') errors.push(`${label} console: ${message.text().slice(0, 200)}`); });
  await page.goto(`http://127.0.0.1:${port}/qa/panel.html?theme=dark&big=200`);
  await until(page, "app.state.phase === 'ready' && app.state.progress.counting === 'done' && app.state.progress.friends === 'done' && !app.state.conversations.some((c) => ['pending', 'counting'].includes(c.counts.state))", 30_000);
  const host = page.locator('#discord-toolbox-root');
  currentPage = page;
  return { context, page, host };
}

const row = (panel, name) => panel.locator('li.chat').filter({ has: panel.page().locator('.name', { hasText: new RegExp(`^${name}$`) }) });
const visibleIds = (page) => state(page, 'app.visibleConversations().map((c) => c.id)');
const selectedCount = (page) => state(page, 'app.state.selection.size');

async function backToChats(page) {
  await run(page, "app.backToChats(); app.setFilter({ statuses: [] }); app.setSearch('');");
  await until(page, "app.state.step === 'chats'");
}

async function confirmSheet(page, host, { expectTitle } = {}) {
  await until(page, 'Boolean(app.state.confirm)');
  const sheet = host.locator('.scrim .sheet');
  await sheet.waitFor({ state: 'visible' });
  const title = await sheet.locator('h2').textContent();
  if (expectTitle) expect(expectTitle.test(title), `sheet title was "${title}"`);
  const go = sheet.locator('.sheet-actions .btn').last();
  expect(await go.isDisabled(), 'the confirm button was live the moment the sheet opened');
  await go.click(); // waits until it is enabled
  return title;
}

// ---------------------------------------------------------------------------
async function walkCleaner(page, host) {
  const panel = host.locator('#dt-panel-cleaner');

  await step('panel opens with five tabs and the account', async () => {
    expect(await host.locator('[role=tab]').count() === 5, 'tab count');
    const account = await host.locator('.header .account').textContent();
    expect(account.includes('Test Me'), `account line: ${account}`);
    for (const tab of await host.locator('[role=tab]').all()) {
      const box = await tab.boundingBox();
      expect(box.height >= 43, `tab ${await tab.textContent()} is ${box.height}px tall`);
    }
  });

  await step('search filters rows and clears', async () => {
    const all = (await visibleIds(page)).length;
    await panel.locator('input[type=search]').fill('Ada');
    await until(page, "app.visibleConversations().some((c) => c.name === 'Ada') && app.visibleConversations().length < 4");
    const shown = (await visibleIds(page)).length;
    expect(await panel.locator('li.chat').count() === shown, 'the list does not match the search');
    await panel.locator('input[type=search]').fill('');
    await until(page, `app.visibleConversations().length === ${all}`);
  });

  await step('Show: all, friends, not friends, groups', async () => {
    for (const [label, check] of [
      ['Friends', "c.status === 'friend'"],
      ['Not friends', "['none', 'blocked', 'deleted', 'incoming', 'outgoing'].includes(c.status)"],
      ['Groups', "c.kind === 'group'"],
    ]) {
      await panel.locator('.show-seg button', { hasText: new RegExp(`^${label}`) }).click();
      const ok = await state(page, `app.visibleConversations().length > 0 && app.visibleConversations().every((c) => ${check})`);
      expect(ok, `${label} showed the wrong chats`);
      const rows = await panel.locator('li.chat').count();
      const visible = (await visibleIds(page)).length;
      expect(rows === visible, `${label}: ${rows} rows for ${visible} chats`);
    }
    expect(await panel.locator('.inline-note').isVisible(), 'Groups does not point to Tidy up');
    await panel.locator('.show-seg button', { hasText: 'All' }).first().click();
    expect(!(await panel.locator('.inline-note').isVisible()), 'the Tidy up note stays after leaving Groups');
  });

  await step('Filters: quiet months, at least / at most, only I talked', async () => {
    await panel.locator('button.toggle', { hasText: 'Filters' }).click();
    const body = panel.locator('#dt-chats-filters');
    expect(await body.isVisible(), 'the Filters panel did not open');
    const numbers = body.locator('input[type=number]');
    await numbers.nth(1).fill('10');
    await numbers.nth(1).dispatchEvent('change');
    await until(page, "app.state.filter.minMine === 10 && app.visibleConversations().every((c) => (c.counts.mine ?? 0) >= 10)");
    const badge = await panel.locator('button.toggle .toggle-count').first().textContent();
    expect(badge.trim() === '1', `filter badge shows "${badge}"`);
    await numbers.nth(1).fill('');
    await numbers.nth(1).dispatchEvent('change');
    await numbers.nth(2).fill('5');
    await numbers.nth(2).dispatchEvent('change');
    await until(page, "app.state.filter.maxMine === 5 && app.visibleConversations().every((c) => (c.counts.mine ?? 0) <= 5)");
    await numbers.nth(2).fill('');
    await numbers.nth(2).dispatchEvent('change');
    await numbers.nth(0).fill('6');
    await numbers.nth(0).dispatchEvent('change');
    await until(page, 'app.state.filter.quietMonths === 6');
    await numbers.nth(0).fill('');
    await numbers.nth(0).dispatchEvent('change');
    await body.locator('label.check').click();
    await until(page, 'app.state.filter.onlyITalked === true');
    await body.locator('label.check').click();
    await until(page, 'app.state.filter.onlyITalked === false && app.state.filter.minMine === null && !app.state.filter.quietMonths');
    await panel.locator('button.toggle', { hasText: 'Filters' }).click();
    expect(!(await body.isVisible()), 'the Filters panel did not close');
  });

  await step('Presets: every quick pick ticks chats and fills the choices', async () => {
    await panel.locator('button.toggle', { hasText: 'Presets' }).click();
    const picks = panel.locator('#dt-chats-picks button.pick-option');
    const count = await picks.count();
    expect(count >= 10, `only ${count} presets`);
    const empty = [];
    for (let index = 0; index < count; index += 1) {
      const label = (await picks.nth(index).locator('strong').textContent()).trim();
      await picks.nth(index).click();
      const picked = await state(page, '({ active: app.state.activePick, size: app.state.selection.size, note: app.state.pickNote?.text ?? null })');
      expect(picked.active, `"${label}" did not become the active pick`);
      if (picked.size === 0 && !picked.note) empty.push(label);
      expect(await picks.nth(index).getAttribute('aria-pressed') === 'true', `"${label}" is not shown as chosen`);
    }
    expect(!empty.length, `presets that ticked nothing and said nothing: ${empty.join(', ')}`);
    await panel.locator('button.toggle', { hasText: 'Presets' }).click();
    await run(page, "app.selectVisible('none'); app.setScope({ deleteMessages: true, range: { mode: 'all' }, kinds: {}, skipPinned: true, reactions: false, unpin: false, backup: false, thorough: false }); app.setAfter({ default: 'keep' });");
  });

  await step('Find older: search every chat and the data package picker', async () => {
    await panel.locator('button.toggle', { hasText: 'Find older' }).click();
    await panel.locator('button', { hasText: 'Find every chat I wrote in' }).click();
    await until(page, "app.state.progress.scan === 'done'", 30_000);
    const found = await state(page, "Boolean(app.state.conversations.find((c) => c.name === 'Gus'))");
    expect(found, 'the search did not find the chat only it can find');
    await expectEvent(page, 'filechooser', () => panel.locator('button', { hasText: 'Import data package' }).click());
    await panel.locator('button.toggle', { hasText: 'Find older' }).click();
  });

  await step('rows: click a row, its box, shift-click a range, star and unstar', async () => {
    await run(page, "app.selectVisible('none');");
    const rows = panel.locator('li.chat');
    await rows.nth(0).locator('.name').click();
    expect(await selectedCount(page) === 1, 'clicking a row did not tick it');
    await rows.nth(0).locator('.name').click();
    expect(await selectedCount(page) === 0, 'clicking it again did not untick it');
    await rows.nth(0).locator('input[type=checkbox]').click();
    expect(await rows.nth(0).locator('input[type=checkbox]').isChecked(), 'the box looks unticked after ticking it');
    expect(await selectedCount(page) === 1, 'ticking the box did not select the chat');
    await rows.nth(0).locator('input[type=checkbox]').click();
    expect(!(await rows.nth(0).locator('input[type=checkbox]').isChecked()) && await selectedCount(page) === 0, 'unticking the box did not clear it');
    await rows.nth(0).locator('input[type=checkbox]').click();
    await rows.nth(3).locator('input[type=checkbox]').click({ modifiers: ['Shift'] });
    expect(await selectedCount(page) === 4, `shift-click ticked ${await selectedCount(page)}`);
    for (let index = 0; index < 4; index += 1) expect(await rows.nth(index).locator('input[type=checkbox]').isChecked(), `row ${index + 1} of the range looks unticked`);
    await rows.nth(1).locator('.star').click();
    await until(page, 'app.state.whitelist.size === 1');
    expect(await rows.nth(1).locator('input[type=checkbox]').isDisabled(), 'a starred chat can still be ticked');
    expect(await selectedCount(page) === 3, 'starring did not untick the chat');
    await rows.nth(1).locator('.name').click();
    expect(await selectedCount(page) === 3, 'a click on a starred row ticked it');
    await rows.nth(1).locator('.star').click();
    await until(page, 'app.state.whitelist.size === 0');
    expect(!(await rows.nth(1).locator('input[type=checkbox]').isDisabled()), 'unstarring did not free the chat');
    expect(await selectedCount(page) === 3, 'unstarring ticked the chat');
  });

  await step('select-all box: all, clear, part-ticked then all', async () => {
    await run(page, "app.selectVisible('none');");
    const box = panel.locator('.select-all');
    await box.click();
    const all = await state(page, 'app.visibleConversations().filter((c) => !app.isProtected(c)).length');
    expect(await selectedCount(page) === all, 'the box did not tick every chat');
    await box.click();
    expect(await selectedCount(page) === 0, 'the box did not clear');
    await panel.locator('li.chat').nth(0).locator('.name').click();
    expect(await panel.locator('.select-all input').evaluate((el) => el.indeterminate), 'one tick does not show as part-ticked');
    await box.click();
    expect(await selectedCount(page) === all, 'part-ticked then click did not tick the rest');
    const label = await panel.locator('.select-bar .count').textContent();
    expect(label.includes(`${all} ticked`), `the count says "${label}"`);
    await box.click();
  });

  await step('Delete and Then choices, and the line under them', async () => {
    await panel.locator('li.chat').nth(0).locator('.name').click();
    const deleteSelect = panel.locator('#dt-delete-choice');
    for (const value of ['older-30', 'older-365', 'keep-50', 'all']) {
      await deleteSelect.selectOption(value);
      const mode = await state(page, 'app.state.scope.range.mode');
      expect({ 'older-30': 'older-than', 'older-365': 'older-than', 'keep-50': 'keep-last', all: 'all' }[value] === mode, `Delete ${value} set ${mode}`);
    }
    const thenSelect = panel.locator('#dt-then-choice');
    for (const value of ['close', 'unfriend-close', 'block-close', 'ignore-close', 'mute', 'leave-silent', 'keep']) {
      await thenSelect.selectOption(value);
      expect(await state(page, 'app.state.after.default') === value, `Then ${value} did not apply`);
      const hint = await panel.locator('.action-hint').textContent();
      expect(/After cleaning:/.test(hint), `the line under the choices says "${hint}"`);
    }
    const go = panel.locator('.action-bar button.go');
    expect((await go.textContent()).trim() === 'Delete in 1 chat', `the Delete button says "${await go.textContent()}"`);
    await deleteSelect.selectOption('custom');
    await until(page, "app.state.step === 'scope'");
    await run(page, "app.setStep('chats');");
  });

  await step('Options opens with nothing ticked', async () => {
    await run(page, "app.selectVisible('none');");
    await panel.locator('.action-bar button.options').click();
    await until(page, "app.state.step === 'scope'");
    await panel.locator('.footer-bar button', { hasText: 'Chats' }).click();
    await until(page, "app.state.step === 'chats'");
    await panel.locator('li.chat').nth(0).locator('.name').click();
  });

  await step('More options: every range, kinds, options, bad pattern, then the after page', async () => {
    await panel.locator('.action-bar button.options').click();
    await until(page, "app.state.step === 'scope'");
    const radios = panel.locator('fieldset').first().locator('label.radio');
    const modes = ['all', 'before', 'after', 'between', 'keep-last', 'older-than'];
    for (let index = 0; index < modes.length; index += 1) {
      await radios.nth(index).click();
      expect(await state(page, 'app.state.scope.range.mode') === modes[index], `range ${modes[index]} did not apply`);
    }
    await panel.locator('.range-extra[data-mode="older-than"] input').fill('30');
    await until(page, 'app.state.scope.range.olderThanDays === 30');
    await radios.nth(0).click();
    await panel.locator('details.disclosure summary', { hasText: 'Only some kinds' }).click();
    await panel.locator('input[aria-label="Messages containing this text"]').fill('hello');
    await until(page, "app.state.scope.kinds.text === 'hello'");
    for (const label of ['Anything with an attachment', 'Images', 'Files', 'Links', 'Voice messages']) {
      await panel.locator('label.check', { hasText: label }).click();
    }
    expect(await state(page, 'app.state.scope.kinds.images && app.state.scope.kinds.links && app.state.scope.kinds.voice'), 'kind boxes did not apply');
    await panel.locator('summary', { hasText: 'Advanced' }).click();
    const regex = panel.locator('input[aria-label="Messages matching this regular expression"]');
    await regex.fill('([');
    await until(page, 'Boolean(app.state.scopeError)');
    expect(await panel.locator('.footer-bar button.primary').isDisabled(), 'Next is live with a broken pattern');
    await regex.fill('');
    await until(page, '!app.state.scopeError');
    await panel.locator('input[aria-label="Messages containing this text"]').fill('');
    for (const label of ['Anything with an attachment', 'Images', 'Files', 'Links', 'Voice messages']) {
      await panel.locator('label.check', { hasText: label }).click();
    }
    for (const label of ['Remove my reactions on their messages', 'Unpin everything in the chat', 'Save a copy first', 'Thorough', 'Keep my messages', 'Skip pinned messages']) {
      const before = await state(page, 'JSON.stringify(app.state.scope)');
      await panel.locator('label.check', { hasText: label }).click();
      const after = await state(page, 'JSON.stringify(app.state.scope)');
      expect(before !== after, `"${label}" changed nothing`);
      await panel.locator('label.check', { hasText: label }).click();
    }
    expect(await state(page, "app.state.scope.deleteMessages !== false && app.state.scope.skipPinned === true && !app.state.scope.backup"), 'options did not go back');
    await panel.locator('.footer-bar button', { hasText: 'Next: after' }).click();
    await until(page, "app.state.step === 'after'");
    const afterRadios = panel.locator('fieldset').first().locator('label.radio');
    const count = await afterRadios.count();
    for (let index = 0; index < count; index += 1) await afterRadios.nth(index).click();
    expect(await state(page, "app.state.after.default === 'leave-silent'"), 'the last after-action did not apply');
    await afterRadios.nth(0).click();
    for (const label of ['Clear my private note on them', 'Remove the friend nickname I gave them', 'Run after-actions even if']) {
      await panel.locator('label.check', { hasText: label }).click();
      await panel.locator('label.check', { hasText: label }).click();
    }
    await panel.locator('summary', { hasText: 'Change it for one chat' }).click();
    const override = panel.locator('select[aria-label^="After-action for"]').first();
    await override.selectOption('close');
    expect(await state(page, "Object.values(app.state.after.overrides).includes('close')"), 'the one-chat override did not apply');
    await override.selectOption('default');
    await panel.locator('.footer-bar button', { hasText: 'What goes' }).click();
    await until(page, "app.state.step === 'scope'");
    await panel.locator('.footer-bar button', { hasText: 'Chats' }).click();
    await until(page, "app.state.step === 'chats'");
  });

  await step('Delete: Cancel and Escape change nothing', async () => {
    const go = panel.locator('.action-bar button.go');
    await go.click();
    await until(page, 'Boolean(app.state.confirm)');
    await host.locator('.sheet-actions button', { hasText: 'Cancel' }).click();
    await until(page, '!app.state.confirm && !app.state.run');
    await go.click();
    await until(page, 'Boolean(app.state.confirm)');
    await page.keyboard.press('Escape');
    await until(page, '!app.state.confirm && !app.state.run');
    await go.click();
    await until(page, 'Boolean(app.state.confirm)');
    await host.locator('.scrim').click({ position: { x: 5, y: 5 } });
    await until(page, '!app.state.confirm && !app.state.run');
    const focusStays = await host.evaluate(async (el) => {
      const root = el.shadowRoot;
      root.querySelector('.action-bar button.go').click();
      await new Promise((resolve) => setTimeout(resolve, 50));
      return root.activeElement?.textContent;
    });
    expect(focusStays === 'Cancel', `focus starts on "${focusStays}", not Cancel`);
    await page.keyboard.press('Tab');
    await page.keyboard.press('Tab');
    const back = await host.evaluate((el) => el.shadowRoot.activeElement?.closest?.('.sheet') !== null);
    expect(back, 'Tab left the sheet');
    await page.keyboard.press('Escape');
    await until(page, '!app.state.confirm');
  });

  await step('Delete: confirm runs it, verified, and the chats count again', async () => {
    await run(page, "app.selectVisible('none');");
    await panel.locator('.show-seg button', { hasText: 'Not friends' }).click();
    const target = await state(page, "app.visibleConversations().find((c) => c.name === 'Ivy').id");
    const before = await state(page, `fake.myMessages('${target}').filter((m) => !m.deleted && !m.pinned).length`);
    await row(panel, 'Ivy').locator('.name').click();
    await panel.locator('.action-bar button.go').click();
    const title = await confirmSheet(page, host, { expectTitle: /Delete your messages/ });
    expect(title, 'no title');
    await until(page, "app.state.step === 'summary'", 30_000);
    const after = await state(page, `fake.myMessages('${target}').filter((m) => !m.deleted && !m.pinned).length`);
    expect(before > 0 && after === 0, `Ivy had ${before} of my messages and now ${after}`);
    const result = await panel.locator('.notice').first().textContent();
    expect(/deleted and verified/.test(result), `summary says "${result}"`);
    await expectEvent(page, 'download', () => panel.locator('.footer-bar button', { hasText: 'Download report' }).click());
    await panel.locator('.footer-bar button', { hasText: 'Back to chats' }).click();
    await until(page, "app.state.step === 'chats' && app.state.selection.size === 0");
    await until(page, `app.state.conversations.find((c) => c.id === '${target}').counts.mine === 0`, 20_000);
    await panel.locator('.show-seg button', { hasText: 'All' }).first().click();
  });

  await step('a run: pause, resume, skip a chat, stop, watch it', async () => {
    await run(page, "qa.timeScale = 0.6; app.selectVisible('none');");
    await row(panel, 'Big Chat').locator('.name').click();
    await row(panel, 'Ada').locator('.name').click();
    await row(panel, 'Fay').locator('.name').click();
    await panel.locator('.action-bar button.go').click();
    await confirmSheet(page, host);
    await until(page, "app.state.run?.status === 'running'");
    await panel.locator('.footer-bar button', { hasText: 'Pause' }).click();
    await until(page, "app.state.run?.status === 'paused'");
    expect(await panel.locator('.run-head h2').textContent() === 'Paused', 'the title does not say Paused');
    await panel.locator('.footer-bar button', { hasText: 'Resume' }).click();
    await until(page, "app.state.run?.status === 'running'");
    await panel.locator('label.check', { hasText: 'Watch it' }).click();
    await until(page, 'app.state.settings.watch === true');
    await panel.locator('label.check', { hasText: 'Watch it' }).click();
    await until(page, 'app.state.settings.watch === false');
    await until(page, "app.state.run?.tasks?.some((task) => task.status === 'running')");
    await panel.locator('.footer-bar button', { hasText: 'Skip chat' }).click();
    await until(page, "app.state.run?.tasks?.some((task) => task.status === 'skipped')", 20_000);
    await panel.locator('.footer-bar button', { hasText: 'Stop' }).click();
    await until(page, "app.state.step === 'summary'", 20_000);
    const text = await panel.locator('.notice').first().textContent();
    expect(/stopped|not fully cleaned|skipped|partly/i.test(text), `stopped summary says "${text}"`);
    await run(page, 'qa.timeScale = 0.02;');
    await panel.locator('.footer-bar button', { hasText: 'Back to chats' }).click();
    await until(page, "app.state.step === 'chats'");
  });

  await step('dry run: review, armed start, and the run from there', async () => {
    await run(page, "app.selectVisible('none');");
    await row(panel, 'Quiet One').locator('.name').click();
    await panel.locator('.action-bar button', { hasText: 'Dry run' }).click();
    await until(page, "app.state.step === 'review' && Boolean(app.state.review)");
    const start = panel.locator('.footer-bar .btn.danger');
    expect(await start.isDisabled(), 'the review start was live at once');
    await start.click();
    await until(page, "app.state.step === 'summary'", 20_000);
    await panel.locator('.footer-bar button', { hasText: 'Back to chats' }).click();
    await until(page, "app.state.step === 'chats'");
  });

  await step('dry run: Delete now skips the wait', async () => {
    await run(page, "qa.timeScale = 2; app.selectVisible('none');");
    await row(panel, 'Big Chat').locator('.name').click();
    await row(panel, 'Ada').locator('.name').click();
    await panel.locator('.action-bar button', { hasText: 'Dry run' }).click();
    await until(page, "app.state.step === 'review'");
    const now = panel.locator('.footer-bar button', { hasText: 'Delete now' });
    await now.click();
    await run(page, 'qa.timeScale = 0.02;');
    await confirmSheet(page, host);
    await until(page, "app.state.step === 'summary'", 30_000);
    await panel.locator('.footer-bar button', { hasText: 'Back to chats' }).click();
    await until(page, "app.state.step === 'chats'");
  });

  await step('captcha: the run pauses, says what to do, and Resume carries on', async () => {
    await run(page, "app.selectVisible('none'); fake.knobs.captchaEveryWrites = 3;");
    await row(panel, 'Gus').locator('.name').click();
    await panel.locator('.action-bar button.go').click();
    await confirmSheet(page, host);
    await until(page, "app.state.run?.status === 'paused' && app.state.run?.need === 'captcha'", 20_000);
    const notice = await panel.locator('.run-head .notice').textContent();
    expect(/captcha/i.test(notice) && /never solves/.test(notice), `captcha notice: ${notice}`);
    expect(await host.locator('.launcher .badge').count() === 1, 'no launcher badge');
    await run(page, 'fake.knobs.captchaEveryWrites = 0; fake.solveCaptcha();');
    await panel.locator('.footer-bar button', { hasText: 'Resume' }).click();
    await until(page, "app.state.step === 'summary'", 30_000);
    const text = await panel.locator('.notice').first().textContent();
    expect(/deleted and verified/.test(text), `after the captcha the summary says "${text}"`);
    await panel.locator('.footer-bar button', { hasText: 'Back to chats' }).click();
    await until(page, "app.state.step === 'chats'");
  });

  await step('Save a copy first downloads the chat, then wipes it', async () => {
    await run(page, "app.selectVisible('none'); app.setScope({ backup: true });");
    await row(panel, 'Cleo').locator('.name').click();
    const files = [];
    const onDownload = (download) => files.push(download.suggestedFilename());
    page.on('download', onDownload);
    await panel.locator('.action-bar button.go').click();
    await confirmSheet(page, host);
    await until(page, "app.state.step === 'summary'", 30_000);
    await pause(page, 300);
    page.off('download', onDownload);
    expect(files.some((name) => name.endsWith('.json')) && files.some((name) => name.endsWith('.html')), `downloads: ${files.join(', ')}`);
    await run(page, 'app.setScope({ backup: false });');
    await panel.locator('.footer-bar button', { hasText: 'Back to chats' }).click();
    await until(page, "app.state.step === 'chats'");
  });

  await step('reactions and thorough: my reactions go and the chat is verified', async () => {
    await run(page, "app.selectVisible('none'); app.setScope({ reactions: true, thorough: true });");
    await row(panel, 'Ada').locator('.name').click();
    await panel.locator('.action-bar button.go').click();
    await confirmSheet(page, host);
    await until(page, "app.state.step === 'summary'", 30_000);
    const totals = await state(page, 'app.state.summary.totals');
    expect(totals.reactions >= 1, `reactions removed: ${totals.reactions}`);
    expect(await state(page, "app.state.summary.tasks[0].status") === 'verified', 'Ada was not verified');
    await run(page, 'app.setScope({ reactions: false, thorough: false });');
    await panel.locator('.footer-bar button', { hasText: 'Back to chats' }).click();
    await until(page, "app.state.step === 'chats'");
  });

  await step('groups: Open Tidy up lands on leaving groups with none ticked', async () => {
    await panel.locator('.show-seg button', { hasText: 'Groups' }).click();
    await panel.locator('.inline-note button', { hasText: 'Open Tidy up' }).click();
    const tidy = await host.evaluate((el) => {
      const view = el.shadowRoot.querySelector('#dt-panel-tidy');
      return { shown: !view.hidden, task: view.querySelector('select').value, ticked: view.querySelectorAll('li.chat input:checked').length };
    });
    expect(tidy.shown && tidy.task === 'groups' && tidy.ticked === 0, JSON.stringify(tidy));
    await host.locator('[role=tab]', { hasText: 'DM Cleaner' }).click();
    await panel.locator('.show-seg button', { hasText: 'All' }).first().click();
  });
}

// ---------------------------------------------------------------------------
async function walkPeople(page, host) {
  const panel = host.locator('#dt-panel-people');
  await host.locator('[role=tab]', { hasText: 'People' }).click();

  await step('People: every list shows its people', async () => {
    for (const label of ['Requests', 'Blocked', 'Ignored', 'Friends']) {
      const button = panel.locator('[role=radio]', { hasText: label });
      await button.click();
      const shown = Number((await button.locator('.seg-count').textContent()).replace(/\D/g, ''));
      const rows = await panel.locator('li.chat').count();
      expect(rows === shown, `${label}: the count says ${shown}, the list has ${rows}`);
    }
  });

  await step('People: search, never messaged, mutual servers', async () => {
    await panel.locator('input[type=search]').fill('ben');
    expect(await panel.locator('li.chat').count() === 1, 'search for ben');
    await panel.locator('input[type=search]').fill('');
    await panel.locator('label.check', { hasText: 'Never messaged' }).click();
    const names = await panel.locator('li.chat .name').allTextContents();
    expect(names.length >= 1 && names.every((name) => name !== 'Ada'), `never messaged shows ${names.join(', ')}`);
    await panel.locator('label.check', { hasText: 'Never messaged' }).click();
    await panel.locator('button.toggle', { hasText: 'Mutual servers' }).click();
    await page.waitForFunction(() => {
      const root = document.getElementById('discord-toolbox-root').shadowRoot;
      return [...root.querySelectorAll('#dt-panel-people li.chat .meta')].some((meta) => /mutual server/.test(meta.textContent));
    }, null, { timeout: 15_000 });
  });

  await step('People: tick, select all, star, and the button names the action', async () => {
    const rows = panel.locator('li.chat');
    await rows.nth(0).locator('input[type=checkbox]').click();
    expect(await rows.nth(0).locator('input[type=checkbox]').isChecked(), 'the box looks unticked after ticking it');
    await rows.nth(0).locator('input[type=checkbox]').click();
    expect(!(await rows.nth(0).locator('input[type=checkbox]').isChecked()), 'the box looks ticked after unticking it');
    await rows.nth(0).locator('.name').click();
    let label = (await panel.locator('.footer-bar button.go').textContent()).trim();
    expect(label === 'Unfriend 1', `button says "${label}"`);
    await panel.locator('.select-all').click();
    const all = await rows.count();
    label = (await panel.locator('.footer-bar button.go').textContent()).trim();
    expect(label === `Unfriend ${all}`, `button says "${label}" for ${all}`);
    await panel.locator('.select-all').click();
    await rows.nth(0).locator('.star').click();
    await until(page, 'app.state.whitelist.size === 1');
    expect(await rows.nth(0).locator('input[type=checkbox]').isDisabled(), 'a starred person can be ticked');
    await rows.nth(0).locator('.star').click();
    await until(page, 'app.state.whitelist.size === 0');
    expect((await panel.locator('.footer-bar button.go').textContent()).trim() === 'Unfriend', 'unstarring ticked the person');
    const select = panel.locator('select[aria-label="Action for the ticked people"]');
    await rows.nth(0).locator('.name').click();
    for (const [value, word] of [['block', 'Block 1'], ['ignore', 'Ignore 1'], ['clear-note', 'Clear note 1'], ['clear-nickname', 'Remove nickname 1'], ['unfriend', 'Unfriend 1']]) {
      await select.selectOption(value);
      label = (await panel.locator('.footer-bar button.go').textContent()).trim();
      const why = await host.evaluate((el) => { const v = el.shadowRoot.querySelector('#dt-panel-people'); return [...v.querySelectorAll('li.chat')].slice(0, 3).map((li) => `${li.querySelector('.name').textContent}:${li.querySelector('input').checked}:${li.dataset.selected}`).join(','); });
      expect(label === word, `${value}: button says "${label}" (${why})`);
    }
    await rows.nth(0).locator('.name').click();
  });

  await step('People: unfriend one person runs and saves the friend list', async () => {
    const who = await panel.locator('li.chat').filter({ hasText: 'Cleo' }).count();
    expect(who === 1, 'Cleo is not in the friends list');
    await row(panel, 'Cleo').locator('.name').click();
    await expectEvent(page, 'download', async () => {
      await panel.locator('.footer-bar button.go').click();
      await confirmSheet(page, host, { expectTitle: /^Unfriend 1 person\?$/ });
    });
    await until(page, "app.state.actions.people.step === 'summary'", 20_000);
    const gone = await state(page, "![...fake.state.relationships.values()].some((r) => r.user?.username === 'cleo.v' && r.type === 1)");
    expect(gone, 'Cleo is still a friend');
    await panel.locator('.footer-bar button', { hasText: 'Done' }).click();
    await until(page, "app.state.actions.people.step === 'pick'");
    expect(await panel.locator('li.chat').count() > 0, 'the list did not come back');
  });

  await step('People presets: never messaged, clean slate, exit plan', async () => {
    await panel.locator('button.toggle', { hasText: 'Presets' }).click();
    await panel.locator('button.pick-option', { hasText: 'Unfriend people I’ve never messaged' }).click();
    const label = (await panel.locator('.footer-bar button.go').textContent()).trim();
    expect(/^Unfriend \d+$/.test(label), `never messaged preset left "${label}"`);
    await panel.locator('.select-all').click();
    await panel.locator('label.check', { hasText: 'Never messaged' }).click();
    await row(panel, 'Ada').locator('.name').click();
    await panel.locator('button.pick-option', { hasText: 'Exit plan for one person' }).click();
    await until(page, "app.state.view === 'cleaner' && app.state.step === 'scope' && app.state.after.default === 'block-close'");
    await run(page, "app.backToChats();");
    await host.locator('[role=tab]', { hasText: 'People' }).click();
    await panel.locator('button.pick-option', { hasText: 'Clean slate' }).click();
    await until(page, "app.state.view === 'cleaner' && app.state.activePick === 'clean-slate' && app.state.selection.size > 0");
    await run(page, "app.backToChats(); app.state.activePick = null;");
  });
}

// ---------------------------------------------------------------------------
async function walkTidy(page, host) {
  const panel = host.locator('#dt-panel-tidy');
  await host.locator('[role=tab]', { hasText: 'Tidy up' }).click();

  await step('Tidy up: every task lists its items, with its own button', async () => {
    const select = panel.locator('select');
    const values = await select.locator('option').evaluateAll((options) => options.map((option) => option.value));
    expect(values.length === 9, `${values.length} tasks`);
    for (const value of values) {
      await select.selectOption(value);
      const rows = await panel.locator('li.chat').count();
      const label = await select.locator(`option[value="${value}"]`).textContent();
      const listed = Number(label.match(/\((\d+)\)\s*$/)?.[1] ?? -1);
      expect(rows === listed, `${value}: the option says ${listed}, the list has ${rows}`);
      if (rows) {
        if (value === 'groups') expect(await panel.locator('li.chat input:checked').count() === 0, 'groups start ticked');
        else await panel.locator('.select-all').click();
        if (value === 'groups' || !(await panel.locator('li.chat input:checked').count())) await panel.locator('.select-all').click();
        const go = (await panel.locator('.footer-bar button.go').textContent()).trim();
        expect(go !== 'Apply' && /\d/.test(go), `${value}: button says "${go}"`);
      }
    }
  });

  await step('Tidy up: settings for months, days and leaving silently', async () => {
    const select = panel.locator('select');
    await select.selectOption('quiet');
    await panel.locator('input[aria-label="Months"]').fill('1');
    await panel.locator('input[aria-label="Months"]').dispatchEvent('change');
    expect(/quiet for 1 months/.test(await select.locator('option[value="quiet"]').textContent()), 'months did not apply');
    await panel.locator('input[aria-label="Months"]').fill('12');
    await panel.locator('input[aria-label="Months"]').dispatchEvent('change');
    await select.selectOption('groups');
    await panel.locator('label.check', { hasText: 'Leave silently' }).click();
    const action = await panel.locator('li.chat .small.muted').first().textContent();
    expect(action === 'Leave the group', `silent off shows "${action}"`);
    await panel.locator('label.check', { hasText: 'Leave silently' }).click();
  });

  await step('Tidy up: mark read runs and finishes', async () => {
    await panel.locator('select').selectOption('read');
    if (!(await panel.locator('li.chat input:checked').count())) await panel.locator('.select-all').click();
    await panel.locator('.footer-bar button.go').click();
    await confirmSheet(page, host, { expectTitle: /^Mark \d+ chats? read\?$/ });
    await until(page, "app.state.actions.tidy.step === 'summary'", 20_000);
    expect(await state(page, 'fake.state.acked.length > 0'), 'nothing was marked read');
    await panel.locator('.footer-bar button', { hasText: 'Done' }).click();
    await until(page, "app.state.actions.tidy.step === 'pick'");
  });
}

// ---------------------------------------------------------------------------
async function walkHistory(page, host) {
  const panel = host.locator('#dt-panel-history');
  await host.locator('[role=tab]', { hasText: 'History' }).click();

  await step('History: runs listed, JSON and CSV download, friend list', async () => {
    expect(await panel.locator('.log li').count() >= 3, 'History has fewer than three runs');
    for (const label of ['JSON', 'CSV']) {
      await expectEvent(page, 'download', () => panel.locator('button', { hasText: label }).click());
    }
    await expectEvent(page, 'download', () => panel.locator('button', { hasText: 'Friend list saved' }).click());
  });

  await step('History: undo asks once and runs', async () => {
    const undo = panel.locator('button', { hasText: /^Undo/ }).first();
    await undo.click();
    await confirmSheet(page, host);
    await until(page, "app.state.actions.undo.step === 'summary'", 20_000);
    await panel.locator('.footer-bar button', { hasText: 'Done' }).click();
    await until(page, "app.state.actions.undo.step === 'pick'");
  });

  await step('History: Clear History needs a second press', async () => {
    const clear = panel.locator('button', { hasText: 'Clear History' });
    await clear.click();
    expect(await state(page, 'app.state.history.length') > 0, 'one press cleared History');
    await panel.locator('button', { hasText: 'Press again to clear' }).click();
    await until(page, 'app.state.history.length === 0');
  });
}

// ---------------------------------------------------------------------------
async function walkSettings(page, host) {
  const panel = host.locator('#dt-panel-settings');
  await host.locator('[role=tab]', { hasText: 'Settings' }).click();

  await step('Settings: speed, Then, skip pinned, theme, notifications', async () => {
    await panel.locator('[aria-label="Speed"] button', { hasText: 'Normal' }).click();
    await until(page, "app.state.settings.speed === 'normal'");
    await panel.locator('[aria-label="Speed"] button', { hasText: 'Careful' }).click();
    await until(page, "app.state.settings.speed === 'careful'");
    await panel.locator('#dt-default-then').selectOption('close');
    await until(page, "app.state.settings.defaultAfter === 'close' && app.state.after.default === 'close'");
    await panel.locator('#dt-default-then').selectOption('keep');
    await panel.locator('label.check', { hasText: 'Skip pinned messages by default' }).click();
    await until(page, 'app.state.settings.skipPinned === false');
    await panel.locator('label.check', { hasText: 'Skip pinned messages by default' }).click();
    await panel.locator('[aria-label="Theme"] button', { hasText: 'Light' }).click();
    expect(await host.getAttribute('data-theme') === 'light', 'Light did not apply');
    await panel.locator('[aria-label="Theme"] button', { hasText: 'Dark' }).click();
    expect(await host.getAttribute('data-theme') === 'dark', 'Dark did not apply');
    await panel.locator('[aria-label="Theme"] button', { hasText: 'Follow Discord' }).click();
    await panel.locator('label.check', { hasText: 'Notify me when a run ends' }).click();
    await until(page, 'app.state.settings.notifications === false');
    await panel.locator('label.check', { hasText: 'Notify me when a run ends' }).click();
  });

  await step('Settings: the shortcut can be turned off and on', async () => {
    await panel.locator('label.check', { hasText: 'Alt+Shift+D' }).click();
    await until(page, 'app.state.settings.shortcut === false');
    await page.keyboard.press('Alt+Shift+KeyD');
    expect(!(await host.evaluate((el) => el.shadowRoot.querySelector('.panel').hidden)), 'the shortcut worked while off');
    await panel.locator('label.check', { hasText: 'Alt+Shift+D' }).click();
    await page.keyboard.press('Alt+Shift+KeyD');
    expect(await host.evaluate((el) => el.shadowRoot.querySelector('.panel').hidden), 'the shortcut did not close the panel');
    await page.keyboard.press('Alt+Shift+KeyD');
  });

  await step('Settings: star pasted people, all friends, unstar', async () => {
    await panel.locator('textarea').fill('ada_lane\nnobody_here');
    await panel.locator('button', { hasText: 'Star these people' }).click();
    await until(page, 'app.state.whitelist.size === 1');
    const said = await panel.locator('p.small.muted[aria-live]').textContent();
    expect(/Starred 1\. Not found: nobody_here/.test(said), `star result says "${said}"`);
    await panel.locator('button', { hasText: 'Star all my current friends' }).click();
    await until(page, 'app.state.whitelist.size > 1');
    for (let guard = 0; guard < 20 && (await state(page, 'app.state.whitelist.size')) > 0; guard += 1) {
      await panel.locator('button[aria-label^="Unstar"]').first().click();
      await pause(page, 50);
    }
    expect(await state(page, 'app.state.whitelist.size') === 0, 'unstar left some');
  });

  await step('Settings: rolling auto-clean add, change days, check now, remove', async () => {
    await run(page, "app.selectVisible('none'); app.toggleSelect(app.visibleConversations().find((c) => c.name === 'Ben').id);");
    await panel.locator('input[aria-label="Days to keep"]').fill('7');
    await panel.locator('button', { hasText: 'Add the chats selected in DM Cleaner' }).click();
    await until(page, 'Object.keys(app.state.autoClean).length === 1');
    const days = panel.locator('input[aria-label^="Days kept in"]');
    await days.fill('9');
    await days.dispatchEvent('change');
    await until(page, 'Object.values(app.state.autoClean)[0].days === 9');
    await panel.locator('button', { hasText: 'Check now' }).click();
    await until(page, 'Object.values(app.state.autoClean)[0].lastRunAt > 0 && !app.isRunning()', 20_000);
    await panel.locator('button[aria-label^="Stop auto-clean in"]').click();
    await until(page, 'Object.keys(app.state.autoClean).length === 0');
    await run(page, "app.selectVisible('none');");
  });

  await step('Settings: Reset settings', async () => {
    await panel.locator('[aria-label="Speed"] button', { hasText: 'Normal' }).click();
    await panel.locator('button', { hasText: 'Reset settings' }).click();
    await until(page, "app.state.settings.speed === 'careful'");
  });
}

// ---------------------------------------------------------------------------
async function walkShell(page, host) {
  await step('Customize: theme, accent, density, opacity, blur, size, launcher, reset', async () => {
    await host.locator('button[aria-label="Customize the panel"]').click();
    const pop = host.locator('.popover');
    expect(await pop.isVisible(), 'Customize did not open');
    for (const accent of ['Ocean', 'Rose', 'Slate', 'Teal']) {
      await pop.locator('.swatch', { hasText: accent }).click();
      expect(await host.getAttribute('data-accent') === accent.toLowerCase(), `accent ${accent}`);
    }
    await pop.locator('[aria-label="Density"] button', { hasText: 'Compact' }).click();
    expect(await host.getAttribute('data-density') === 'compact', 'compact');
    await pop.locator('[aria-label="Density"] button', { hasText: 'Comfortable' }).click();
    await pop.locator('input[type=range]').evaluate((el) => { el.value = '80'; el.dispatchEvent(new Event('input')); el.dispatchEvent(new Event('change')); });
    expect((await host.evaluate((el) => el.style.getPropertyValue('--dt-alpha'))) === '80%', 'opacity');
    await pop.locator('[aria-label="Background blur"] button', { hasText: 'Strong' }).click();
    expect(await host.getAttribute('data-blur') === 'strong', 'blur');
    const width = async () => host.evaluate((el) => Math.round(el.shadowRoot.querySelector('.panel').getBoundingClientRect().width));
    await pop.locator('button.preset', { hasText: 'Wide' }).click();
    expect(await width() === 540, `wide is ${await width()}`);
    await pop.locator('button.preset', { hasText: 'Compact' }).click();
    expect(await width() === 360, `compact is ${await width()}`);
    await pop.locator('button.preset', { hasText: 'Standard' }).click();
    await pop.locator('button.preset', { hasText: 'Dock to the right' }).click();
    await pop.locator('[aria-label="Launcher size"] button', { hasText: 'Large' }).click();
    expect(await host.getAttribute('data-launcher-size') === 'large', 'launcher size');
    await pop.locator('button', { hasText: 'Reset look' }).click();
    expect(await host.getAttribute('data-accent') === 'teal' && await host.getAttribute('data-launcher-size') === 'standard', 'reset look');
    await host.locator('button[aria-label="Close customize"]').click();
    expect(!(await pop.isVisible()), 'Customize did not close');
  });

  await step('collapse to the launcher and open again', async () => {
    await host.locator('button[aria-label="Collapse Discord Toolbox"]').click();
    expect(await host.locator('.launcher').isVisible(), 'the launcher did not show');
    await host.locator('.launcher').click();
    expect(await host.locator('.panel').isVisible(), 'the launcher did not open the panel');
  });

  await step('tabs by keyboard', async () => {
    await host.locator('[role=tab]', { hasText: 'DM Cleaner' }).click();
    await page.keyboard.press('ArrowRight');
    await page.keyboard.press('ArrowRight');
    expect(await state(page, 'app.state.view') === 'tidy', 'arrows did not move tabs');
    await page.keyboard.press('End');
    expect(await state(page, 'app.state.view') === 'settings', 'End');
    await page.keyboard.press('Home');
    expect(await state(page, 'app.state.view') === 'cleaner', 'Home');
  });

  await step('every visible button sits inside the panel on every tab', async () => {
    for (const tab of ['DM Cleaner', 'People', 'Tidy up', 'History', 'Settings']) {
      await host.locator('[role=tab]', { hasText: tab }).click();
      const outside = await host.evaluate((el) => {
        const root = el.shadowRoot;
        const panel = root.querySelector('.panel').getBoundingClientRect();
        return [...root.querySelectorAll('button, select, input:not([type=checkbox]):not([type=radio]):not([type=file])')]
          .filter((node) => node.getClientRects().length && !node.closest('[hidden]'))
          .filter((node) => { const r = node.getBoundingClientRect(); return r.left < panel.left - 1 || r.right > panel.right + 1; })
          .map((node) => (node.textContent || node.getAttribute('aria-label') || node.tagName).trim().slice(0, 30));
      });
      expect(!outside.length, `${tab}: sticking out sideways: ${outside.join(', ')}`);
    }
  });
}

async function walkNarrow(browser, port) {
  const { context, page, host } = await open(browser, port, { width: 390, height: 844 }, 'narrow');
  try {
    await step('narrow: every tab opens and Delete asks once', async () => {
      for (const tab of ['People', 'Tidy up', 'History', 'Settings', 'DM Cleaner']) {
        await host.locator('[role=tab]', { hasText: tab }).click();
        const overflow = await host.evaluate((el) => [...el.shadowRoot.querySelectorAll('.scroll')].filter((s) => !s.hidden && s.scrollWidth > s.clientWidth + 1).length);
        expect(overflow === 0, `${tab} scrolls sideways`);
      }
      const panel = host.locator('#dt-panel-cleaner');
      await panel.locator('li.chat').nth(0).locator('.name').click();
      await panel.locator('.action-bar button.go').click();
      await until(page, 'Boolean(app.state.confirm)');
      const fits = await host.evaluate((el) => {
        const sheet = el.shadowRoot.querySelector('.sheet').getBoundingClientRect();
        return sheet.left >= 0 && sheet.right <= innerWidth && sheet.bottom <= innerHeight;
      });
      expect(fits, 'the sheet does not fit the screen');
      await page.keyboard.press('Escape');
      await until(page, '!app.state.confirm');
    });
  } finally {
    await context.close();
  }
}

async function main() {
  const server = await startServer(0);
  const port = server.address().port;
  const browser = await chromium.launch({
    channel: process.env.DT_QA_CHROME_PATH ? undefined : 'chrome',
    executablePath: process.env.DT_QA_CHROME_PATH || undefined,
    headless: !headed,
  });
  try {
    const { context, page, host } = await open(browser, port, { width: 1280, height: 860 }, 'desktop');
    try {
      await walkCleaner(page, host);
      await walkPeople(page, host);
      await walkTidy(page, host);
      await walkHistory(page, host);
      await walkSettings(page, host);
      await walkShell(page, host);
    } finally {
      await context.close();
    }
    await walkNarrow(browser, port);
  } finally {
    await browser.close();
    server.close();
  }
  const failed = results.filter((result) => !result.ok);
  console.log(`\n${results.length - failed.length} of ${results.length} steps passed.`);
  for (const result of failed) console.log(`FAIL ${result.name}: ${result.error}`);
  for (const error of errors) console.log(`ERROR ${error}`);
  process.exit(failed.length || errors.length ? 1 : 0);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
