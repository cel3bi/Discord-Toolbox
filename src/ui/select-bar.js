// The bar above a list: one box that ticks or clears every row shown, lined
// up with the rows' own boxes, and the count on the right. Part-ticked shows
// as a dash; pressing it then ticks the rest.

import { h, setText } from './dom.js';

export function createSelectBar(doc, { onChange }) {
  const box = h(doc, 'input', { type: 'checkbox' });
  const text = h(doc, 'span', { class: 'select-text', text: 'Select all' });
  const count = h(doc, 'span', { class: 'count num', 'aria-live': 'polite' });
  box.addEventListener('change', () => onChange(box.checked));
  const element = h(doc, 'div', { class: 'select-bar', role: 'group', 'aria-label': 'Selection' },
    h(doc, 'label', { class: 'select-all' }, h(doc, 'span', { class: 'pick' }, box), text), count);
  return {
    element,
    box,
    update({ selected, selectable, label, countText }) {
      const all = selectable > 0 && selected >= selectable;
      box.checked = all;
      box.indeterminate = selected > 0 && !all;
      box.disabled = selectable === 0;
      setText(text, label);
      setText(count, countText);
    },
  };
}
