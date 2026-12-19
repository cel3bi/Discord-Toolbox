export function stableOrder(previous, next, { reset = false } = {}) {
  if (reset || previous.length === 0) return next.slice();
  const wanted = new Set(next);
  const kept = previous.filter((id) => wanted.has(id));
  const have = new Set(kept);
  return kept.concat(next.filter((id) => !have.has(id)));
}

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

const lastKeys = new WeakMap();
export function renderIfChanged(element, key, build) {
  if (lastKeys.get(element) === key) return false;
  lastKeys.set(element, key);
  build();
  return true;
}
