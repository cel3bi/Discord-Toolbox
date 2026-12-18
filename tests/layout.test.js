import test from 'node:test';
import assert from 'node:assert/strict';
import { applyPreset, constrain, normalizeLayout, panelBox, panelHeight, snap, INSET, DOCK } from '../src/ui/layout.js';

const viewport = { width: 1280, height: 860 };

test('layouts normalise safely and keep only known look choices', () => {
  const layout = normalizeLayout({ width: 9999, look: { accent: 'neon', density: 'compact', opacity: 0.2 }, panel: { x: 'a' } });
  assert.equal(layout.width, 680);
  assert.equal(layout.look.accent, 'teal');
  assert.equal(layout.look.density, 'compact');
  assert.equal(layout.look.opacity, 0.7);
  assert.equal(layout.panel, null);
  assert.equal(layout.height, null, 'fit the window unless the user resized');
  assert.equal(normalizeLayout({ height: 500, userHeight: true }).height, 500);
  assert.equal(normalizeLayout({ height: 700 }).height, null, 'an old layout’s automatic height is dropped');
});

test('a resized height survives a save and a reload', () => {
  const saved = JSON.parse(JSON.stringify(normalizeLayout({ height: 520, userHeight: true, panel: { x: 40, y: 60 } })));
  const reloaded = normalizeLayout(saved);
  assert.equal(reloaded.height, 520);
  assert.deepEqual(reloaded.panel, { x: 40, y: 60 });
  assert.equal(normalizeLayout({ ...saved, height: null }).height, null, 'docking clears it');
  assert.equal(normalizeLayout({ ...saved, userHeight: false }).height, null);
});

test('docked, the panel fills the height under Discord’s title bar', () => {
  const box = panelBox(normalizeLayout({}), viewport);
  assert.equal(box.docked, true);
  assert.equal(box.y, DOCK.top);
  assert.equal(box.height, viewport.height - DOCK.top - DOCK.bottom);
  assert.equal(box.x + box.width, viewport.width - DOCK.right);
});

test('floating, the panel never runs off the bottom or the sides', () => {
  const box = panelBox(normalizeLayout({ panel: { x: 2000, y: 700 } }), viewport);
  assert.ok(box.x + box.width <= viewport.width - INSET);
  assert.ok(box.y + box.height <= viewport.height - INSET + 1);
  assert.ok(box.height >= 136, 'it keeps a usable minimum near the bottom');
  const moved = panelBox(normalizeLayout({ panel: { x: 300, y: 140 } }), viewport);
  assert.equal(moved.y + moved.height, viewport.height - INSET);
});

test('constrain and snap keep boxes inside and pull them to edges', () => {
  assert.deepEqual(constrain({ x: -50, y: -50 }, { width: 400, height: 600 }, viewport), { x: INSET, y: INSET });
  assert.deepEqual(snap({ x: 20, y: 60 }, { width: 400, height: 600 }, viewport), { x: INSET, y: DOCK.top });
  assert.deepEqual(snap({ x: 300, y: 300 }, { width: 400, height: 600 }, viewport), { x: 300, y: 300 });
  assert.equal(snap({ x: 1280 - 400 - 20, y: 300 }, { width: 400, height: 600 }, viewport).x, 1280 - 400 - INSET);
});

test('size presets and a user height', () => {
  const compact = applyPreset(normalizeLayout({}), 'compact');
  assert.equal(compact.width, 360);
  assert.equal(panelHeight(compact, viewport), 560);
  assert.equal(applyPreset(compact, 'wide').height, null);
});
