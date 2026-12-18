// Panel and launcher layout: where they sit, how big the panel is, and the
// look choices. Pure functions so they can be tested without a browser.

export const INSET = 8;
export const SNAP = 18;
export const WIDTH = Object.freeze({ min: 340, max: 680 });
export const HEIGHT = Object.freeze({ min: 360, max: 1200 });
export const DOCK = Object.freeze({ right: 16, top: 48, bottom: 16 });

export const LOOK_OPTIONS = Object.freeze({
  density: ['comfortable', 'compact'],
  accent: ['teal', 'ocean', 'rose', 'slate'],
  blur: ['none', 'soft', 'strong'],
  launcherSize: ['standard', 'large'],
});

export const SIZE_PRESETS = Object.freeze({
  compact: { width: 360, height: 560 },
  standard: { width: 420, height: null },
  wide: { width: 540, height: null },
});

export const DEFAULT_LOOK = Object.freeze({ density: 'comfortable', accent: 'teal', blur: 'soft', launcherSize: 'standard', opacity: 1 });

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
const point = (value) => (value && Number.isFinite(Number(value.x)) && Number.isFinite(Number(value.y))
  ? { x: Math.round(Number(value.x)), y: Math.round(Number(value.y)) } : null);

export function normalizeLayout(saved = {}) {
  const source = saved && typeof saved === 'object' ? saved : {};
  const look = { ...DEFAULT_LOOK };
  for (const [key, options] of Object.entries(LOOK_OPTIONS)) {
    if (options.includes(source.look?.[key])) look[key] = source.look[key];
  }
  const opacity = Number(source.look?.opacity);
  look.opacity = Number.isFinite(opacity) ? Math.round(clamp(opacity, 0.7, 1) * 100) / 100 : 1;
  // Version 2 stores a height only when the user resized. Older layouts always
  // stored one, so theirs counts only when they say the user set it.
  const keepHeight = source.userHeight === true || (source.version === 2 && source.userHeight !== false);
  const rawHeight = source.height === null || source.height === undefined ? NaN : Number(source.height);
  const height = keepHeight && Number.isFinite(rawHeight) ? rawHeight : null;
  return {
    version: 2,
    open: source.open === true,
    width: Math.round(clamp(Number(source.width) || 420, WIDTH.min, WIDTH.max)),
    height: height === null ? null : Math.round(clamp(Number(height), HEIGHT.min, HEIGHT.max)),
    panel: point(source.panel),
    launcher: point(source.launcher),
    look,
  };
}

// The panel's width for this viewport.
export function panelWidth(layout, viewport) {
  return Math.round(Math.min(layout.width, viewport.width - INSET * 2));
}

// Docked: the full height under Discord's title bar, or the user's height.
// Floating: the same, but never past the bottom of the window.
export function panelHeight(layout, viewport, top = null) {
  const fit = viewport.height - DOCK.top - DOCK.bottom;
  let height = layout.height === null ? fit : Math.min(layout.height, viewport.height - INSET * 2);
  if (top !== null) height = Math.min(height, viewport.height - top - INSET);
  return Math.round(Math.max(Math.min(HEIGHT.min, viewport.height - INSET * 2), height));
}

// Keeps a box inside the viewport.
export function constrain(position, size, viewport) {
  return {
    x: Math.round(clamp(position.x, INSET, Math.max(INSET, viewport.width - size.width - INSET))),
    y: Math.round(clamp(position.y, INSET, Math.max(INSET, viewport.height - Math.min(size.height, HEIGHT.min) - INSET))),
  };
}

// Pulls a box onto the nearest viewport edge when it ends close to one.
export function snap(position, size, viewport) {
  let { x, y } = position;
  if (Math.abs(x - INSET) <= SNAP) x = INSET;
  if (Math.abs(viewport.width - INSET - (x + size.width)) <= SNAP) x = viewport.width - INSET - size.width;
  if (Math.abs(y - INSET) <= SNAP) y = INSET;
  if (Math.abs(y - DOCK.top) <= SNAP) y = DOCK.top;
  return { x: Math.round(x), y: Math.round(y) };
}

// The panel's box for this layout and viewport (docked when panel is null).
export function panelBox(layout, viewport) {
  const width = panelWidth(layout, viewport);
  if (!layout.panel) {
    const height = panelHeight(layout, viewport);
    return { x: viewport.width - DOCK.right - width, y: DOCK.top, width, height, docked: true };
  }
  const provisional = { width, height: panelHeight(layout, viewport) };
  const position = constrain(layout.panel, provisional, viewport);
  return { ...position, width, height: panelHeight(layout, viewport, position.y), docked: false };
}

export function applyPreset(layout, name) {
  const preset = SIZE_PRESETS[name];
  if (!preset) return layout;
  return { ...layout, width: preset.width, height: preset.height };
}

// The preset the layout's size matches, or null after a free resize.
export function currentPreset(layout) {
  for (const [name, preset] of Object.entries(SIZE_PRESETS)) {
    if (layout.width === preset.width && layout.height === preset.height) return name;
  }
  return null;
}

// Back on the right at full height. The width the user chose is kept.
export function dock(layout) {
  return { ...layout, panel: null, height: null };
}
