// Keeps a list steady while background work updates it. Rows already on
// screen keep their place, new rows join at the end and rows that no longer
// match leave. A full re-sort happens only when the caller asks for one (a new
// filter, search or pick), so nothing jumps under the pointer while counting.

export function stableOrder(previous, next, { reset = false } = {}) {
  if (reset || previous.length === 0) return next.slice();
  const wanted = new Set(next);
  const kept = previous.filter((id) => wanted.has(id));
  const have = new Set(kept);
  return kept.concat(next.filter((id) => !have.has(id)));
}

// Puts a list's children in this order, moving only what has to move. With
// append-only changes nothing already on screen is touched, so the scroll
// position and any focus stay where they are.
export function syncChildren(list, nodes) {
  const wanted = new Set(nodes);
  for (const child of [...list.children]) if (!wanted.has(child)) child.remove();
  let cursor = list.firstElementChild;
  for (const node of nodes) {
    if (node === cursor) {
      cursor = cursor.nextElementSibling;
      continue;
    }
    list.insertBefore(node, cursor);
  }
}

// Runs build() only when key differs from the last key used for this element,
// so frequent updates do not replace nodes the pointer may be pressing.
const lastKeys = new WeakMap();
export function renderIfChanged(element, key, build) {
  if (lastKeys.get(element) === key) return false;
  lastKeys.set(element, key);
  build();
  return true;
}
