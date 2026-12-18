// Everything that touches the browser or Tampermonkey. The engine never does.

export const STORAGE_KEYS = Object.freeze({
  settings: 'discordToolbox.settings.v1',
  whitelist: 'discordToolbox.whitelist.v1',
  checkpoints: 'discordToolbox.checkpoints.v1',
  history: 'discordToolbox.history.v1',
  firstRun: 'discordToolbox.firstRun.v1',
  autoClean: 'discordToolbox.autoClean.v1',
  layout: 'discordToolbox.layout.v1',
});

function gm(global) {
  const api = global.GM;
  return {
    async get(key, fallback = null) {
      if (api?.getValue) return api.getValue(key, fallback);
      if (typeof global.GM_getValue === 'function') return global.GM_getValue(key, fallback);
      return fallback;
    },
    async set(key, value) {
      if (api?.setValue) return api.setValue(key, value);
      if (typeof global.GM_setValue === 'function') return global.GM_setValue(key, value);
      return undefined;
    },
    async remove(key) {
      if (api?.deleteValue) return api.deleteValue(key);
      if (typeof global.GM_deleteValue === 'function') return global.GM_deleteValue(key);
      return undefined;
    },
  };
}

// The signed-in session's authorization, read from Discord's own storage
// through a hidden same-origin frame (Discord removes window.localStorage).
// It stays in this closure: never stored, logged or sent anywhere but Discord.
export function createTokenReader(doc) {
  let cached = null;
  function read() {
    const frame = doc.createElement('iframe');
    frame.setAttribute('aria-hidden', 'true');
    frame.tabIndex = -1;
    frame.style.cssText = 'position:fixed;width:0;height:0;border:0;opacity:0;pointer-events:none';
    (doc.body ?? doc.documentElement).append(frame);
    try {
      const raw = frame.contentWindow?.localStorage?.getItem('token');
      if (!raw) return null;
      const value = JSON.parse(raw);
      return typeof value === 'string' && value.length > 20 ? value : null;
    } catch {
      return null;
    } finally {
      frame.remove();
    }
  }
  return {
    async get() {
      const fresh = read();
      if (fresh) cached = fresh;
      return fresh ?? cached;
    },
    forget() { cached = null; },
  };
}

export function discordTheme(doc) {
  const classes = doc.documentElement.classList;
  if (classes.contains('theme-light')) return 'light';
  if (classes.contains('theme-dark') || classes.contains('theme-darker') || classes.contains('theme-midnight')) return 'dark';
  return doc.defaultView?.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export function createPlatform({ global = globalThis, doc = global.document } = {}) {
  const store = gm(global);
  const storage = (key) => ({
    read: () => store.get(key, null),
    write: (value) => store.set(key, value),
  });
  const token = createTokenReader(doc);
  return {
    doc,
    fetch: (...args) => global.fetch(...args),
    getToken: () => token.get(),
    storage,
    get: store.get,
    set: store.set,
    remove: store.remove,
    theme: () => discordTheme(doc),
    watchTheme(callback) {
      const observer = new global.MutationObserver(() => callback(discordTheme(doc)));
      observer.observe(doc.documentElement, { attributes: true, attributeFilter: ['class'] });
      return () => observer.disconnect();
    },
    notify(title, text) {
      try {
        if (global.GM?.notification) global.GM.notification({ title, text, silent: false });
        else if (typeof global.GM_notification === 'function') global.GM_notification({ title, text });
      } catch {
        // A blocked notification is not an error worth showing.
      }
    },
    download(name, text, type = 'application/json') {
      const blob = new global.Blob([text], { type: `${type};charset=utf-8` });
      const url = global.URL.createObjectURL(blob);
      const link = doc.createElement('a');
      link.href = url;
      link.download = name;
      link.style.display = 'none';
      (doc.body ?? doc.documentElement).append(link);
      link.click();
      link.remove();
      global.setTimeout(() => global.URL.revokeObjectURL(url), 30_000);
    },
    // Progress in the tab title, restored afterwards. Discord rewrites the
    // title on navigation, so the prefix is re-applied when that happens.
    titleProgress() {
      let prefix = '';
      let observer = null;
      const strip = (title) => title.replace(/^\[DT [^\]]*\] /, '');
      const apply = () => {
        const base = strip(doc.title);
        const next = prefix ? `${prefix} ${base}` : base;
        if (doc.title !== next) doc.title = next;
      };
      return {
        set(text) {
          prefix = text ? `[DT ${text}]` : '';
          apply();
          if (!observer && prefix && doc.querySelector('title')) {
            observer = new global.MutationObserver(apply);
            observer.observe(doc.querySelector('title'), { childList: true, characterData: true, subtree: true });
          }
          if (!prefix && observer) {
            observer.disconnect();
            observer = null;
          }
        },
      };
    },
  };
}
