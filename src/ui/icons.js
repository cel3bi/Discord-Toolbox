// One authored icon set: 24 px grid, 1.75 px round strokes.

import { svg, svgNode } from './dom.js';

const PATHS = Object.freeze({
  close: ['M6 6l12 12', 'M18 6L6 18'],
  chevronDown: ['M6 9l6 6 6-6'],
  chevronLeft: ['M15 6l-6 6 6 6'],
  chevronRight: ['M9 6l6 6-6 6'],
  search: ['M10.5 4a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13z', 'M15.5 15.5L20 20'],
  filter: ['M4 6h16', 'M7 12h10', 'M10 18h4'],
  star: ['M12 3.8l2.5 5.1 5.6.8-4 3.9.9 5.6-5-2.6-5 2.6.9-5.6-4-3.9 5.6-.8z'],
  grip: ['M9 6h.01', 'M15 6h.01', 'M9 12h.01', 'M15 12h.01', 'M9 18h.01', 'M15 18h.01'],
  pause: ['M8 5v14', 'M16 5v14'],
  play: ['M7 5l12 7-12 7z'],
  skip: ['M6 5l9 7-9 7z', 'M18 5v14'],
  stop: ['M6.5 6.5h11v11h-11z'],
  download: ['M12 4v11', 'M7 10l5 5 5-5', 'M5 20h14'],
  upload: ['M12 20V9', 'M7 14l5-5 5 5', 'M5 4h14'],
  refresh: ['M19 8a8 8 0 1 0 1 6', 'M20 4v5h-5'],
  check: ['M5 12.5l4.5 4.5L19 7.5'],
  sliders: ['M4 7h10', 'M18 7h2', 'M16 5v4', 'M4 17h4', 'M12 17h8', 'M10 15v4'],
  users: ['M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z', 'M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6', 'M16 4.5a3.5 3.5 0 0 1 0 6.5', 'M18 14.5c1.8.8 3 2.6 3 5.5'],
  undo: ['M9 7L4 12l5 5', 'M4 12h10a6 6 0 0 1 0 12h-2'],
  alert: ['M12 4l9 16H3z', 'M12 10v4', 'M12 17h.01'],
  info: ['M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z', 'M12 11v6', 'M12 7.5h.01'],
  resize: ['M20 14l-6 6', 'M20 8L8 20'],
  move: ['M12 3v18', 'M3 12h18', 'M12 3l-3 3', 'M12 3l3 3', 'M12 21l-3-3', 'M12 21l3-3', 'M3 12l3-3', 'M3 12l3 3', 'M21 12l-3-3', 'M21 12l-3 3'],
});

export const ICON_NAMES = Object.freeze(Object.keys(PATHS));

export function icon(doc, name, { size = 20, filled = false } = {}) {
  const paths = PATHS[name];
  if (!paths) throw new Error(`Unknown icon: ${name}`);
  const element = svg(doc, {
    viewBox: '0 0 24 24', width: size, height: size, fill: 'none', stroke: 'currentColor',
    'stroke-width': '1.75', 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'aria-hidden': 'true', focusable: 'false',
    class: `icon icon-${name}`,
  }, ...paths.map((d) => svgNode(doc, 'path', { d, ...(filled ? { fill: 'currentColor' } : {}) })));
  return element;
}

// The pixel-block "DT" mark: a 7 x 5 grid per letter, one gap column.
const D = ['111100', '100010', '100001', '100001', '100001', '100010', '111100'];
const T = ['11111', '00100', '00100', '00100', '00100', '00100', '00100'];

export function markCells() {
  const cells = [];
  D.forEach((row, y) => [...row].forEach((on, x) => { if (on === '1') cells.push({ x, y, part: 'd' }); }));
  T.forEach((row, y) => [...row].forEach((on, x) => { if (on === '1') cells.push({ x: x + 7, y, part: 't' }); }));
  return cells;
}

// cell: CSS pixels per block (whole numbers keep the blocks crisp).
export function logoMark(doc, { cell = 2 } = {}) {
  const element = svg(doc, {
    viewBox: '0 0 12 7', width: 12 * cell, height: 7 * cell, 'aria-hidden': 'true', focusable: 'false',
    class: 'mark', 'shape-rendering': 'crispEdges',
  });
  for (const block of markCells()) {
    element.append(svgNode(doc, 'rect', { x: block.x, y: block.y, width: 1, height: 1, class: `mark-${block.part}` }));
  }
  return element;
}

// The same mark as a data URI for the userscript @icon.
export function markDataUri(background = '#17191c', d = '#52c2cb', t = '#eceef0') {
  const rects = markCells().map((cell) => `<rect x="${cell.x + 2}" y="${cell.y + 5}" width="1" height="1" fill="${cell.part === 'd' ? d : t}"/>`).join('');
  const body = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" shape-rendering="crispEdges"><rect width="16" height="16" rx="3" fill="${background}"/>${rects}</svg>`;
  return `data:image/svg+xml,${encodeURIComponent(body)}`;
}
