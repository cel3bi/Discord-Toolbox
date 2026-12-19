export const INSET = 8;
const SNAP = 18;
export const WIDTH = Object.freeze({ min: 360, max: 680 });
export const HEIGHT = Object.freeze({ min: 360, max: 1200 });
export const DOCK = Object.freeze({ right: 16, top: 48, bottom: 16 });

export const LOOK_OPTIONS = Object.freeze({
  density: ['comfortable', 'compact'],
  accent: ['blurple', 'green', 'fuchsia', 'grey'],
  blur: ['none', 'soft', 'strong'],
  launcherSize: ['standard', 'large'],
});

const SIZE_PRESETS = Object.freeze({
  compact: { width: 380, height: 600 },
  standard: { width: 460, height: null },
  wide: { width: 560, height: null },
});

export const DEFAULT_LOOK = Object.freeze({ density: 'comfortable', accent: 'blurple', blur: 'soft', launcherSize: 'standard', opacity: 1 });

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
const point = (value) => (value && Number.isFinite(Number(value.x)) && Number.isFinite(Number(value.y))
  ? { x: Math.round(Number(value.x)), y: Math.round(Number(value.y)) } : null);

const OLD_STANDARD_WIDTH = 420;

function savedWidth(source) {
  const width = Number(source.width);
  if (!width) return SIZE_PRESETS.standard.width;
  return source.version !== 3 && width === OLD_STANDARD_WIDTH ? SIZE_PRESETS.standard.width : width;
}

export function normalizeLayout(saved = {}) {
  const source = saved && typeof saved === 'object' ? saved : {};
  const look = { ...DEFAULT_LOOK };
  for (const [key, options] of Object.entries(LOOK_OPTIONS)) {
    if (options.includes(source.look?.[key])) look[key] = source.look[key];
  }
  const opacity = Number(source.look?.opacity);
  look.opacity = Number.isFinite(opacity) ? Math.round(clamp(opacity, 0.7, 1) * 100) / 100 : 1;
  const keepHeight = source.userHeight === true || (source.version >= 2 && source.userHeight !== false);
  const rawHeight = source.height === null || source.height === undefined ? NaN : Number(source.height);
  const height = keepHeight && Number.isFinite(rawHeight) ? rawHeight : null;
  return {
    version: 3,
    open: source.open === true,
    width: Math.round(clamp(savedWidth(source), WIDTH.min, WIDTH.max)),
    height: height === null ? null : Math.round(clamp(Number(height), HEIGHT.min, HEIGHT.max)),
    panel: point(source.panel),
    launcher: point(source.launcher),
    look,
  };
}

function panelWidth(layout, viewport) {
  return Math.round(Math.min(layout.width, viewport.width - INSET * 2));
}

export function panelHeight(layout, viewport, top = null) {
  const fit = viewport.height - DOCK.top - DOCK.bottom;
  let height = layout.height === null ? fit : Math.min(layout.height, viewport.height - INSET * 2);
  if (top !== null) height = Math.min(height, viewport.height - top - INSET);
  return Math.round(Math.max(Math.min(HEIGHT.min, viewport.height - INSET * 2), height));
}

export function constrain(position, size, viewport) {
  return {
    x: Math.round(clamp(position.x, INSET, Math.max(INSET, viewport.width - size.width - INSET))),
    y: Math.round(clamp(position.y, INSET, Math.max(INSET, viewport.height - Math.min(size.height, HEIGHT.min) - INSET))),
  };
}

export function snap(position, size, viewport) {
  let { x, y } = position;
  if (Math.abs(x - INSET) <= SNAP) x = INSET;
  if (Math.abs(viewport.width - INSET - (x + size.width)) <= SNAP) x = viewport.width - INSET - size.width;
  if (Math.abs(y - INSET) <= SNAP) y = INSET;
  if (Math.abs(y - DOCK.top) <= SNAP) y = DOCK.top;
  return { x: Math.round(x), y: Math.round(y) };
}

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

export function currentPreset(layout) {
  for (const [name, preset] of Object.entries(SIZE_PRESETS)) {
    if (layout.width === preset.width && layout.height === preset.height) return name;
  }
  return null;
}

export function dock(layout) {
  return { ...layout, panel: null, height: null };
}
