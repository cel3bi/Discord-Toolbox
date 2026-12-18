// Entry point: mounts the toolbox once per tab.

import { createPlatform, STORAGE_KEYS } from './platform/tampermonkey.js';
import { createApp } from './ui/app.js';
import { ROOT_ID, createShell } from './ui/shell.js';
import { createDmCleanerView } from './ui/views/dm-cleaner.js';
import { createFirstRunView, createGateView, createHistoryView, createPendingView, createSettingsView } from './ui/views/basic.js';

export async function main(global = globalThis) {
  const doc = global.document;
  if (!doc || doc.getElementById(ROOT_ID)) return null;
  if (global.top !== global.self) return null;
  const platform = createPlatform({ global, doc });
  const page = global.unsafeWindow ?? null;
  platform.openChannel = (channelId) => {
    if (!page?.history) return;
    page.history.pushState({}, '', `/channels/@me/${channelId}`);
    page.dispatchEvent(new page.PopStateEvent('popstate'));
  };
  // The panel QA page (never Discord) may speed pacing up for screenshots.
  const qa = global.__DT_QA__ && global.location?.hostname === '127.0.0.1' ? global.__DT_QA__ : null;
  const sleep = qa?.timeScale ? (ms, signal) => new Promise((resolve, reject) => {
    const timer = global.setTimeout(resolve, Math.max(0, ms * qa.timeScale));
    signal?.addEventListener?.('abort', () => { global.clearTimeout(timer); reject(Object.assign(new Error('aborted'), { name: 'AbortedError' })); }, { once: true });
  }) : undefined;
  const app = createApp({ platform, ...(sleep ? { sleep } : {}) });
  const context = { doc, app, platform };
  const views = {
    firstRun: createFirstRunView(context),
    gate: createGateView(context),
    cleaner: createDmCleanerView(context),
    people: createPendingView({ doc, title: 'People', text: 'Friends, requests, blocked and ignored people, with bulk actions. Coming in the next build.' }),
    tidy: createPendingView({ doc, title: 'Tidy up', text: 'Close empty and quiet DMs, leave groups and clear requests. Coming in the next build.' }),
    history: createHistoryView(context),
    settings: createSettingsView(context),
  };
  const layout = (await platform.get(STORAGE_KEYS.layout, null)) ?? {};
  const shell = createShell({
    doc, app, platform, views, layout,
    saveLayout: (value) => { platform.set(STORAGE_KEYS.layout, value); },
  });
  doc.documentElement.append(shell.host);
  shell.render();
  app.start().catch((error) => {
    app.state.phase = 'error';
    app.state.error = String(error?.message ?? error).slice(0, 200);
    shell.render();
  });
  if (qa) qa.handle = { app, shell };
  return { app, shell };
}
